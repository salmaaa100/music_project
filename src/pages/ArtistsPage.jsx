import { useMemo, useState } from 'react'
import artistsData from '../data/artists.json'
import Mascot from '../components/Mascot'

const GENRE_FILTERS = [
  'All',
  'Reggae',
  'Jazz',
  'House',
  'Blues',
  'Funk',
  'Rock',
  'Hip-hop',
  'Classical',
]

export default function ArtistsPage({ profile, initialGenre = 'All' }) {
  const [selectedGenre, setSelectedGenre] = useState(initialGenre)
  const [query, setQuery] = useState('')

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

  function getListenUrl(artistName, songTitle) {
    const q = encodeURIComponent(`${artistName} ${songTitle}`)
    return `https://www.youtube.com/results?search_query=${q}`
  }

  return (
    <div>
      <div className="coach-header">
        <Mascot mood="listening" size={68} accessory={profile.accessory} />
        <div>
          <h1 className="page-title" style={{ marginBottom: 2 }}>
            Singers, Songs &amp; Genres
          </h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Real artists to listen to so every lesson clicks in your ears.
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

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <Mascot mood="thinking" size={64} accessory={profile.accessory} />
          <p className="page-subtitle" style={{ marginTop: 12, marginBottom: 0 }}>
            No artists matched &ldquo;{query}&rdquo;. Try another song or genre!
          </p>
        </div>
      ) : (
        <div className="artists-grid">
          {filtered.map((artist) => (
            <article key={artist.id} className="card artist-card">
              <div className="artist-card-head">
                <div>
                  <h2 className="artist-name">{artist.name}</h2>
                  <p className="artist-origin">{artist.origin}</p>
                </div>
                <span className="stat-pill">{artist.genre}</span>
              </div>

              <p className="artist-listen-for">
                <strong>Listen for:</strong> {artist.listenFor}
              </p>

              <ul className="song-list">
                {artist.songs.map((song) => (
                  <li key={song.title} className="song-item">
                    <span className="song-meta">
                      <span className="song-title">{song.title}</span>
                      <span className="song-year">{song.year}</span>
                    </span>
                    <a
                      href={getListenUrl(artist.name, song.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="listen-link"
                    >
                      Listen ↗
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
