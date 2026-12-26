import { useEffect, useRef, useState } from 'react'
import * as Tone from 'tone'
import genresData from '../data/genres.json'
import { createDrumKit, startAudioContext } from '../lib/audio'

export default function GenresPage({ onVisitGenre, onExploreArtists }) {
  const [selectedId, setSelectedId] = useState(genresData[0].id)
  const genre = genresData.find((g) => g.id === selectedId) || genresData[0]

  const [tracks, setTracks] = useState(genre.tracks)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)

  const kitRef = useRef(null)
  const seqRef = useRef(null)
  const tracksRef = useRef(tracks)

  useEffect(() => {
    tracksRef.current = tracks
  }, [tracks])

  useEffect(() => {
    onVisitGenre(genre.id)
  }, [genre.id, onVisitGenre])

  useEffect(() => {
    return () => {
      stopPlayback()
      if (kitRef.current) {
        kitRef.current.dispose()
        kitRef.current = null
      }
    }
  }, [])

  function handleSelectGenre(nextId) {
    const nextGenre = genresData.find((g) => g.id === nextId) || genresData[0]
    stopPlayback()
    setSelectedId(nextGenre.id)
    setTracks(nextGenre.tracks.map((t) => ({ ...t, steps: [...t.steps] })))
  }

  function stopPlayback() {
    if (seqRef.current) {
      seqRef.current.stop()
      seqRef.current.dispose()
      seqRef.current = null
    }
    Tone.getTransport().stop()
    Tone.getTransport().swing = 0
    setIsPlaying(false)
    setCurrentStep(-1)
  }

  async function togglePlayback() {
    if (isPlaying) {
      stopPlayback()
      return
    }

    await startAudioContext()
    if (!kitRef.current) {
      kitRef.current = createDrumKit()
    }

    const transport = Tone.getTransport()
    transport.bpm.value = genre.bpm
    transport.swing = genre.swing || 0
    transport.swingSubdivision = '8n'

    const seq = new Tone.Sequence(
      (time, step) => {
        tracksRef.current.forEach((track) => {
          if (track.steps[step]) {
            kitRef.current?.trigger(track.id, time)
          }
        })
        Tone.getDraw().schedule(() => {
          setCurrentStep(step)
        }, time)
      },
      [0, 1, 2, 3, 4, 5, 6, 7],
      '8n',
    )

    seq.start(0)
    seqRef.current = seq
    transport.start()
    setIsPlaying(true)
  }

  function toggleStep(trackId, stepIndex) {
    setTracks((prev) =>
      prev.map((track) => {
        if (track.id !== trackId) return track
        const nextSteps = [...track.steps]
        nextSteps[stepIndex] = nextSteps[stepIndex] ? 0 : 1
        return { ...track, steps: nextSteps }
      }),
    )
  }

  return (
    <div>
      <div className="pill-tabs" role="tablist" aria-label="Choose a genre">
        {genresData.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === genre.id}
            className={`pill-tab ${item.id === genre.id ? 'active' : ''}`}
            onClick={() => handleSelectGenre(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <h1 className="page-title">{genre.name}</h1>
      <p className="page-subtitle">{genre.subtitle}</p>

      <div className="info-grid">
        <div className="card">
          <h2 className="info-card-title">What makes or breaks it</h2>
          <p className="info-card-body">{genre.whatMakesIt}</p>
        </div>
        <div className="card">
          <h2 className="info-card-title">Listen for</h2>
          <p className="info-card-body">{genre.listenFor}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="info-card-title" style={{ marginBottom: 14 }}>
          {genre.patternName}
        </h2>

        {tracks.map((track) => (
          <div key={track.id} className="sequencer-row">
            <span className="sequencer-label">{track.label}</span>
            {track.steps.map((active, i) => (
              <button
                key={i}
                type="button"
                className={`seq-step ${active ? 'on' : ''} ${currentStep === i ? 'current' : ''}`}
                onClick={() => toggleStep(track.id, i)}
                aria-label={`${track.label} step ${i + 1} ${active ? 'on' : 'off'}`}
                aria-pressed={Boolean(active)}
              />
            ))}
          </div>
        ))}

        <div className="sequencer-actions">
          <button type="button" className="btn-primary" onClick={togglePlayback}>
            <span aria-hidden="true">{isPlaying ? '■' : '▶'}</span>
            {isPlaying ? 'Stop pattern' : 'Play pattern'}
          </button>
          {onExploreArtists && (
            <button
              type="button"
              className="btn-soft"
              onClick={() => onExploreArtists(genre.name)}
            >
              See {genre.name} singers &amp; songs →
            </button>
          )}
          <span className="bpm-note">
            {genre.bpm} BPM · tap any block to experiment
          </span>
        </div>

        <p className="genre-history">{genre.history}</p>
      </div>
    </div>
  )
}
