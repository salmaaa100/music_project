const PROFILE_STORAGE_KEY = 'soundbase_profile_v1'

export const THEME_OPTIONS = [
  {
    id: 'indigo',
    name: 'Studio Indigo',
    accent: '#4c42d9',
    accentHover: '#3f35c4',
    accentSoft: '#eef0ff',
    accentBorder: '#d9ddff',
    tipText: '#2f2a80',
  },
  {
    id: 'teal',
    name: 'Synth Teal',
    accent: '#0f766e',
    accentHover: '#0d5f59',
    accentSoft: '#e6f7f5',
    accentBorder: '#b2e4de',
    tipText: '#115e59',
  },
  {
    id: 'coral',
    name: 'Vinyl Coral',
    accent: '#e11d48',
    accentHover: '#be123c',
    accentSoft: '#fff1f2',
    accentBorder: '#fecdd3',
    tipText: '#9f1239',
  },
  {
    id: 'amber',
    name: 'Brass Amber',
    accent: '#d97706',
    accentHover: '#b45309',
    accentSoft: '#fef3c7',
    accentBorder: '#fde68a',
    tipText: '#92400e',
  },
]

export const ACCESSORY_OPTIONS = [
  { id: 'headphones', label: 'Headphones' },
  { id: 'crown', label: 'Crown' },
  { id: 'cap', label: 'Studio Cap' },
]

export const DAILY_GOALS = [
  { minutes: 5, label: 'Casual · 5 min/day' },
  { minutes: 10, label: 'Steady · 10 min/day' },
  { minutes: 15, label: 'Serious · 15 min/day' },
]

export const DEFAULT_PROFILE = {
  displayName: 'Music Lover',
  bio: 'Learning to read notes, spot instruments, and feel every groove.',
  theme: 'indigo',
  accessory: 'headphones',
  dailyGoalMinutes: 5,
  mascotMood: 'happy',
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
    }
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Ignore storage errors
  }
}

export function applyTheme(themeId) {
  const theme =
    THEME_OPTIONS.find((item) => item.id === themeId) || THEME_OPTIONS[0]
  const root = document.documentElement
  root.style.setProperty('--accent', theme.accent)
  root.style.setProperty('--accent-hover', theme.accentHover)
  root.style.setProperty('--accent-soft', theme.accentSoft)
  root.style.setProperty('--accent-border', theme.accentBorder)
  root.style.setProperty('--tip-text', theme.tipText)
}

export function calculateXP(progress) {
  const readXP = (progress.read?.bestScore || 0) * 15
  const earXP = (progress.ear?.bestScore || 0) * 15
  const genreXP = (progress.genres?.visited?.length || 0) * 25
  const rhythmXP =
    (progress.rhythm?.tappedTempo ? 20 : 0) +
    (progress.rhythm?.markedParts?.length || 0) * 10
  return readXP + earXP + genreXP + rhythmXP
}

export function getLevelFromXP(xp) {
  const level = Math.floor(xp / 100) + 1
  const current = xp % 100
  return { level, current, next: 100 }
}
