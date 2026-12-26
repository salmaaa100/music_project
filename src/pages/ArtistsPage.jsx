import { useEffect, useMemo, useRef, useState } from 'react'
import ArtistPhoto from '../components/ArtistPhoto'
import Mascot from '../components/Mascot'
import artistsData from '../data/artists.json'
import { fetchSongPreview } from '../lib/musicPreview'

const GENRE_FILTERS = [
  'All',
  ...Array.from(new Set(artistsData.map((artist) => artist.genre))),
]

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function ArtistsPage({ profile, initialGenre = 'All' }) {
  const [selectedGenre, setSelectedGenre] = useState(initialGenre)
  const [query, setQuery] = useState('')

  const [activeTrack, setActiveTrack] = useState(null)
  const [loadingKey, setLoadingKey] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')

  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio()
    audioRef.current = audio

    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onMeta = () => setDuration(audio.duration || 0)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnd = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnd)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return artistsData.filter((artist) => {
      const matchesGenre =
        selectedGenre === 'All' || artist.genre === selectedGenre
      if (!matchesGenre) return false
      if (!q) return true
      return (
        artist.name.toLowerCase().includes(q) ||
        artist.genre.toLowerCase().includes(q) ||
        artist.songs.some((s) => s.title.toLowerCase().includes(q))
      )
    })
  }, [selectedGenre, query])

  async function handlePlaySong(artist, song) {
    const trackKey = `${artist.id}::${song.title}`
    const audio = audioRef.current
    if (!audio) return

    setErrorMsg('')

    // Toggle play/pause if clicking the currently active track
    if (activeTrack?.key === trackKey) {
      if (isPlaying) {
        audio.pause()
      } else {
        audio.play().catch(() => setErrorMsg('Tap play again to start audio.'))
      }
      return
    }

    setLoadingKey(trackKey)
    try {
      const preview = await fetchSongPreview(artist.name, song.title)
      audio.pause()
      audio.src = preview.previewUrl
      audio.currentTime = 0
      setActiveTrack({
        key: trackKey,
        title: song.title,
        artist: artist.name,
        genre: artist.genre,
        artwork: preview.artwork,
        accent: artist.accent,
      })
      await audio.play()
    } catch (err) {
      setErrorMsg(
        err.message ||
          `Couldn't play "${song.title}" right now. Check your internet connection.`,
      )
    } finally {
      setLoadingKey(null)
    }
  }

  function handleToggleMiniPlayer() {
    const audio = audioRef.current
    if (!audio || !activeTrack) return
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
  }

  function handleSeek(e) {
    const audio = audioRef.current
    if (!audio || !duration) return
    const next = Number(e.target.value)
    audio.currentTime = next
    setCurrentTime(next)
  }

  function handleClosePlayer() {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.src = ''
    }
    setActiveTrack(null)
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
  }

  return (
    <div style={{ paddingBottom: activeTrack ? 96 : 0 }}>
      <div className="coach-header">
        <Mascot
          mood={isPlaying ? 'celebrate' : 'listening'}
          size={68}
          accessory={profile.accessory}
        />
        <div>
          <h1 className="page-title" style={{ marginBottom: 2 }}>
            Singers, Songs &amp; Genres
          </h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            {artistsData.length} iconic artists across {GENRE_FILTERS.length - 1} genres — click any song
            to play a preview right here!
          </p>
        </div>
      </div>

      <div className="artists-toolbar">
        <input
          type="search"
          className="field-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search singer, song, or genre..."
          aria-label="Search singers, songs, or genres"
        />
      </div>

      <div className="pill-tabs" role="tablist" aria-label="Filter by genre">
        {GENRE_FILTERS.map((genre) => (
          <button
            key={genre}
            type="button"
            role="tab"
            aria-selected={selectedGenre === genre}
            className={`pill-tab ${selectedGenre === genre ? 'active' : ''}`}
            onClick={() => setSelectedGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      {errorMsg && (
        <p className="auth-error" role="alert" style={{ marginBottom: 14 }}>
          {errorMsg}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <Mascot mood="thinking" size={64} accessory={profile.accessory} />
          <p
            className="page-subtitle"
            style={{ marginTop: 12, marginBottom: 0 }}
          >
            No artists matched &ldquo;{query}&rdquo;. Try another song or genre!
          </p>
        </div>
      ) : (
        <div className="artists-grid">
          {filtered.map((artist) => (
            <article key={artist.id} className="card artist-card">
              <div className="artist-card-head">
                <div className="artist-identity">
                  <ArtistPhoto artist={artist} />
                  <div>
                    <h2 className="artist-name">{artist.name}</h2>
                    <p className="artist-origin">{artist.origin}</p>
                  </div>
                </div>
                <span className="stat-pill">{artist.genre}</span>
              </div>

              <p className="artist-listen-for">
                <strong>Listen for:</strong> {artist.listenFor}
              </p>

              <ul className="song-list">
                {artist.songs.map((song) => {
                  const key = `${artist.id}::${song.title}`
                  const isCurrent = activeTrack?.key === key
                  const isLoading = loadingKey === key
                  const isTrackPlaying = isCurrent && isPlaying

                  return (
                    <li
                      key={song.title}
                      className={`song-item ${isCurrent ? 'active' : ''}`}
                    >
                      <button
                        type="button"
                        className="song-row-btn"
                        onClick={() => handlePlaySong(artist, song)}
                        aria-label={`${isTrackPlaying ? 'Pause' : 'Play'} ${song.title} by ${artist.name}`}
                      >
                        <span className="song-meta">
                          <span className="song-title">{song.title}</span>
                          <span className="song-year">{song.year}</span>
                        </span>
                        <span
                          className={`listen-link ${isTrackPlaying ? 'playing' : ''}`}
                        >
                          {isLoading
                            ? 'Loading...'
                            : isTrackPlaying
                              ? '❚❚ Pause'
                              : '▶ Play'}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      )}

      {activeTrack && (
        <div className="mini-player" role="region" aria-label="Song player">
          <div className="mini-player-inner">
            <div className="mini-player-left">
              <div
                className="mini-art"
                style={{
                  background: `linear-gradient(135deg, ${activeTrack.accent || 'var(--accent)'}, #18181b)`,
                }}
              >
                {activeTrack.artwork ? (
                  <img
                    src={activeTrack.artwork}
                    alt={activeTrack.title}
                    className="artist-photo-img"
                  />
                ) : (
                  <span aria-hidden="true">♪</span>
                )}
              </div>
              <div className="mini-info">
                <span className="mini-title">{activeTrack.title}</span>
                <span className="mini-artist">
                  {activeTrack.artist} · {activeTrack.genre}
                </span>
              </div>
            </div>

            <div className="mini-player-center">
              <button
                type="button"
                className="btn-primary btn-sm mini-play-btn"
                onClick={handleToggleMiniPlayer}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
              <span className="mini-time">{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 30}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                className="mini-seek"
                aria-label="Seek preview"
              />
              <span className="mini-time">{formatTime(duration || 30)}</span>
            </div>

            <div className="mini-player-right">
              {isPlaying && (
                <span className="eq-logo mini-eq" aria-hidden="true">
                  <span className="eq-bar b1" />
                  <span className="eq-bar b2" />
                  <span className="eq-bar b3" />
                </span>
              )}
              <button
                type="button"
                className="btn-outline btn-sm"
                onClick={handleClosePlayer}
                aria-label="Close player"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
