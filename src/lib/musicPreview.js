const previewCache = new Map()
const artworkCache = new Map()

function upgradeArtwork(url) {
  if (!url) return null
  return url.replace('100x100bb', '300x300bb')
}

/**
 * Fetches an official 30-second song preview & album artwork from the iTunes Search API.
 * Results are cached in memory so repeat plays are instant.
 */
export async function fetchSongPreview(artistName, songTitle) {
  const key = `${artistName}::${songTitle}`.toLowerCase()
  if (previewCache.has(key)) {
    return previewCache.get(key)
  }

  const term = encodeURIComponent(`${artistName} ${songTitle}`)
  const url = `https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=5`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('Could not load song preview right now.')
  }

  const data = await res.json()
  const results = Array.isArray(data.results) ? data.results : []
  const artistLower = artistName.toLowerCase()

  // Prefer a result that matches the artist name and has a preview URL
  const best =
    results.find(
      (r) =>
        r.previewUrl &&
        String(r.artistName || '').toLowerCase().includes(artistLower.split(' ')[0]),
    ) || results.find((r) => r.previewUrl)

  if (!best) {
    throw new Error('No preview available for this track.')
  }

  const payload = {
    previewUrl: best.previewUrl,
    artwork: upgradeArtwork(best.artworkUrl100),
    trackName: best.trackName || songTitle,
    artistName: best.artistName || artistName,
    collectionName: best.collectionName || '',
  }

  previewCache.set(key, payload)
  return payload
}

/**
 * Fetches a representative photo / album artwork for an artist card.
 */
export async function fetchArtistArtwork(artistName, fallbackSongTitle) {
  const key = artistName.toLowerCase()
  if (artworkCache.has(key)) {
    return artworkCache.get(key)
  }

  try {
    const info = await fetchSongPreview(artistName, fallbackSongTitle || '')
    artworkCache.set(key, info.artwork)
    return info.artwork
  } catch {
    artworkCache.set(key, null)
    return null
  }
}
