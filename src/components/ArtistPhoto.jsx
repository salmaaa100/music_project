import { useEffect, useState } from 'react'
import { fetchArtistArtwork } from '../lib/musicPreview'

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function ArtistPhoto({ artist }) {
  const [imgUrl, setImgUrl] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    const firstSong = artist.songs?.[0]?.title || ''
    fetchArtistArtwork(artist.name, firstSong).then((url) => {
      if (active && url) {
        setImgUrl(url)
      }
    })
    return () => {
      active = false
    }
  }, [artist.name, artist.songs])

  const showImage = Boolean(imgUrl) && !failed

  return (
    <div
      className="artist-photo"
      style={{
        background: `linear-gradient(135deg, ${artist.accent || 'var(--accent)'}, #18181b)`,
      }}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={imgUrl}
          alt={artist.name}
          className="artist-photo-img"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="artist-initials">{getInitials(artist.name)}</span>
      )}
    </div>
  )
}
