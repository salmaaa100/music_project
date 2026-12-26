import { useState } from 'react'

/**
 * Displays a verified real photograph of the instrument from Wikimedia Commons,
 * with a clean monogram/note badge fallback if the image fails to load offline.
 */
export default function InstrumentPhoto({ id, name, photo, accent = '#4c42d9' }) {
  const [failed, setFailed] = useState(false)

  if (photo && !failed) {
    return (
      <div
        className="instrument-photo real-photo"
        style={{ borderColor: `${accent}44` }}
      >
        <img
          src={photo}
          alt={name}
          className="instrument-photo-img"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  return (
    <div
      className="instrument-photo"
      style={{
        background: `linear-gradient(135deg, ${accent}, #18181b)`,
        color: '#ffffff',
        fontWeight: 800,
        fontSize: '1.35rem',
      }}
      role="img"
      aria-label={`${name} (${id})`}
    >
      ♪
    </div>
  )
}
