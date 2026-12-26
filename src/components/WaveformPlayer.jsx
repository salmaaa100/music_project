import { useEffect, useRef, useState } from 'react'

const BAR_HEIGHTS = [
  18, 32, 24, 52, 40, 22, 60, 46, 30, 56, 38, 20, 48, 66, 36, 26,
  54, 44, 28, 62, 50, 34, 42, 64, 30, 20, 48, 36, 54, 28, 44, 60,
  24, 38, 52, 34, 22, 46, 58, 30, 40, 26, 48, 32, 20, 36, 28, 18,
]

export default function WaveformPlayer({ onPlay }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current)
      }
    }
  }, [])

  async function handlePlay() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
    }
    setIsPlaying(true)
    setProgress(0.05)

    let durationMs = 1900
    try {
      const result = await onPlay()
      if (typeof result === 'number') durationMs = result
    } catch {
      setIsPlaying(false)
      return
    }

    const start = performance.now()
    timerRef.current = window.setInterval(() => {
      const elapsed = performance.now() - start
      const next = Math.min(1, elapsed / durationMs)
      setProgress(next)
      if (next >= 1) {
        window.clearInterval(timerRef.current)
        timerRef.current = null
        setIsPlaying(false)
      }
    }, 60)
  }

  const activeCount = Math.round(BAR_HEIGHTS.length * progress)

  return (
    <div className="ear-player">
      <button
        type="button"
        className="btn-primary"
        onClick={handlePlay}
        style={{ minWidth: 104 }}
      >
        <span aria-hidden="true">{isPlaying ? '■' : '▶'}</span>
        {isPlaying ? 'Playing' : 'Play'}
      </button>

      <div
        className={`waveform ${isPlaying ? 'playing' : ''}`}
        aria-hidden="true"
      >
        {BAR_HEIGHTS.map((height, i) => (
          <span
            key={i}
            className={`wave-bar ${i < activeCount || (isPlaying && i === activeCount) ? 'active' : ''}`}
            style={{
              height: `${height}%`,
              animationDelay: `${(i % 6) * 0.08}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
