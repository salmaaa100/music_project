const STORAGE_KEY = 'soundbase_progress_v1'

const DEFAULT_PROGRESS = {
  read: { completed: 0, total: 10, bestScore: 0 },
  ear: { completed: 0, total: 10, bestScore: 0 },
  genres: { visited: [], total: 10 },
  rhythm: { tappedTempo: false, markedParts: [], total: 2 },
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw)
    return {
      read: { ...DEFAULT_PROGRESS.read, ...parsed.read },
      ear: { ...DEFAULT_PROGRESS.ear, ...parsed.ear },
      genres: {
        visited: Array.isArray(parsed.genres?.visited) ? parsed.genres.visited : [],
        total: DEFAULT_PROGRESS.genres.total,
      },
      rhythm: {
        tappedTempo: Boolean(parsed.rhythm?.tappedTempo),
        markedParts: Array.isArray(parsed.rhythm?.markedParts)
          ? parsed.rhythm.markedParts
          : [],
        total: DEFAULT_PROGRESS.rhythm.total,
      },
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function getPercent(done, total) {
  if (!total) return 0
  return Math.min(100, Math.round((done / total) * 100))
}

export function getNextStep(progress) {
  if (progress.read.completed < progress.read.total) {
    return { page: 'read', label: 'Continue: The treble clef' }
  }
  if (progress.ear.completed < progress.ear.total) {
    return { page: 'ear', label: 'Continue: Train your ear' }
  }
  if (progress.genres.visited.length < progress.genres.total) {
    return { page: 'genres', label: 'Continue: Explore genres' }
  }
  if (!progress.rhythm.tappedTempo || progress.rhythm.markedParts.length === 0) {
    return { page: 'rhythm', label: 'Continue: Feel the rhythm' }
  }
  return { page: 'read', label: 'Practice again: The treble clef' }
}
