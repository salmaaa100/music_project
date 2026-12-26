import { useCallback, useEffect, useRef, useState } from 'react'
import * as Tone from 'tone'
import { createDrumKit, startAudioContext } from '../lib/audio'

const SONG_PARTS = ['Intro', 'Verse', 'Chorus', 'Bridge', 'Outro']
const TARGET_BPM = 90

export default function RhythmPage({ onTapTempo, onMarkPart }) {
  const [bpm, setBpm] = useState(null)
  const [taps, setTaps] = useState([])
  const [isPressed, setIsPressed] = useState(false)
  const [selectedPart, setSelectedPart] = useState(null)
  const [isBeatPlaying, setIsBeatPlaying] = useState(false)

  const kitRef = useRef(null)
  const seqRef = useRef(null)

  const stopBeat = useCallback(() => {
    if (seqRef.current) {
      seqRef.current.stop()
      seqRef.current.dispose()
      seqRef.current = null
    }
    Tone.getTransport().stop()
    setIsBeatPlaying(false)
  }, [])

  useEffect(() => {
    return () => {
      stopBeat()
      if (kitRef.current) {
        kitRef.current.dispose()
        kitRef.current = null
      }
    }
  }, [stopBeat])

  async function toggleBeat() {
    if (isBeatPlaying) {
      stopBeat()
      return
    }
    await startAudioContext()
    if (!kitRef.current) {
      kitRef.current = createDrumKit()
    }
    const transport = Tone.getTransport()
    transport.bpm.value = TARGET_BPM
    transport.swing = 0

    const seq = new Tone.Sequence(
      (time, step) => {
        // Simple 4/4 groove so the user has a beat to tap along to
        if (step === 0 || step === 4) kitRef.current?.trigger('kick', time)
        if (step === 2 || step === 6) kitRef.current?.trigger('snare', time)
        kitRef.current?.trigger('hihat', time)
      },
      [0, 1, 2, 3, 4, 5, 6, 7],
      '8n',
    )
    seq.start(0)
    seqRef.current = seq
    transport.start()
    setIsBeatPlaying(true)
  }

  const handleTap = useCallback(() => {
    const now = performance.now()
    setIsPressed(true)
    window.setTimeout(() => setIsPressed(false), 90)

    setTaps((prev) => {
      // Reset if pause is longer than 2.5 seconds
      const fresh = prev.length > 0 && now - prev[prev.length - 1] > 2500 ? [] : prev
      const next = [...fresh, now].slice(-8)

      if (next.length >= 2) {
        const intervals = []
        for (let i = 1; i < next.length; i += 1) {
          intervals.push(next[i] - next[i - 1])
        }
        const avgMs = intervals.reduce((sum, v) => sum + v, 0) / intervals.length
        const calculated = Math.round(60000 / avgMs)
        setBpm(calculated)
        if (next.length >= 3) {
          onTapTempo()
        }
      }
      return next
    })
  }, [onTapTempo])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault()
        handleTap()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleTap])

  function handleReset() {
    setTaps([])
    setBpm(null)
  }

  function handleSelectPart(part) {
    setSelectedPart(part)
    onMarkPart(part)
  }

  return (
    <div>
      <h1 className="page-title">Tap the beat</h1>
      <p className="page-subtitle">
        Press the space bar in time with the song, or click TAP.
      </p>

      <div className="card tap-card">
        <div className="bpm-display">{bpm ?? '—'}</div>
        <p className="bpm-caption">
          {bpm
            ? `your BPM${isBeatPlaying ? ` · the groove is ${TARGET_BPM}` : ''}`
            : `Tap at least twice to measure tempo (${TARGET_BPM} BPM groove available)`}
        </p>

        <button
          type="button"
          className={`tap-btn ${isPressed ? 'pressed' : ''}`}
          onClick={handleTap}
        >
          TAP
        </button>

        <div className="sequencer-actions" style={{ marginTop: 14 }}>
          <button type="button" className="btn-soft" onClick={toggleBeat}>
            <span aria-hidden="true">{isBeatPlaying ? '■' : '▶'}</span>
            {isBeatPlaying ? 'Stop groove' : `Play ${TARGET_BPM} BPM groove`}
          </button>
          {taps.length > 0 && (
            <button type="button" className="btn-outline" onClick={handleReset}>
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="path-card-desc" style={{ marginBottom: 10 }}>
        Mark the song part you hear:
      </p>
      <div className="parts-row">
        {SONG_PARTS.map((part) => (
          <button
            key={part}
            type="button"
            className={`part-btn ${selectedPart === part ? 'active' : ''}`}
            onClick={() => handleSelectPart(part)}
          >
            {part}
          </button>
        ))}
      </div>
    </div>
  )
}
