import { useCallback, useEffect, useRef, useState } from 'react'
import Layout from './components/Layout'
import ArtistsPage from './pages/ArtistsPage'
import AuthPage from './pages/AuthPage'
import CoachPage from './pages/CoachPage'
import EarTrainingPage from './pages/EarTrainingPage'
import GenresPage from './pages/GenresPage'
import HomePage from './pages/HomePage'
import InstrumentsPage from './pages/InstrumentsPage'
import ProfilePage from './pages/ProfilePage'
import ReadNotesPage from './pages/ReadNotesPage'
import RhythmPage from './pages/RhythmPage'
import {
  fetchCurrentUser,
  logoutAccount,
  syncProfileToServer,
  syncProgressToServer,
} from './lib/api'
import { applyTheme, loadProfile, saveProfile } from './lib/profile'
import { loadProgress, saveProgress } from './lib/progress'

export default function App() {
  const [page, setPage] = useState('home')
  const [artistGenre, setArtistGenre] = useState('All')
  const [user, setUser] = useState(null)
  const [progress, setProgress] = useState(() => loadProgress())
  const [profile, setProfile] = useState(() => loadProfile())
  const skipNextSyncRef = useRef(true)
  const skipNextProfileSyncRef = useRef(true)

  useEffect(() => {
    applyTheme(profile.theme)
  }, [profile.theme])

  useEffect(() => {
    let active = true
    fetchCurrentUser()
      .then((data) => {
        if (!active) return
        skipNextSyncRef.current = true
        skipNextProfileSyncRef.current = true
        setUser(data.user)
        if (data.progress) {
          setProgress(data.progress)
        }
        if (data.profile) {
          setProfile(data.profile)
        }
      })
      .catch(() => {
        // Guest mode or backend offline — fall back to localStorage
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    saveProgress(progress)

    if (!user) return
    if (skipNextSyncRef.current) {
      skipNextSyncRef.current = false
      return
    }
    syncProgressToServer(progress).catch(() => {
      // Keep local progress if a transient network error occurs
    })
  }, [progress, user])

  useEffect(() => {
    saveProfile(profile)

    if (!user) return
    if (skipNextProfileSyncRef.current) {
      skipNextProfileSyncRef.current = false
      return
    }
    syncProfileToServer(profile).catch(() => {
      // Keep local profile if a transient network error occurs
    })
  }, [profile, user])

  const handleAuthenticated = useCallback(
    (nextUser, serverProgress, serverProfile) => {
      skipNextSyncRef.current = true
      skipNextProfileSyncRef.current = true
      setUser(nextUser)
      if (serverProgress) {
        setProgress(serverProgress)
      }
      if (serverProfile) {
        setProfile(serverProfile)
      }
      setPage('home')
    },
    [],
  )

  const handleLogout = useCallback(async () => {
    try {
      await logoutAccount()
    } catch {
      // Still clear client session state
    }
    setUser(null)
    setPage('home')
  }, [])

  const handleReadComplete = useCallback((score, total) => {
    setProgress((prev) => ({
      ...prev,
      read: {
        completed: total,
        total,
        bestScore: Math.max(prev.read.bestScore, score),
      },
    }))
  }, [])

  const handleEarComplete = useCallback((score, total) => {
    setProgress((prev) => ({
      ...prev,
      ear: {
        completed: total,
        total,
        bestScore: Math.max(prev.ear.bestScore, score),
      },
    }))
  }, [])

  const handleVisitGenre = useCallback((genreId) => {
    setProgress((prev) => {
      if (prev.genres.visited.includes(genreId)) return prev
      return {
        ...prev,
        genres: {
          ...prev.genres,
          visited: [...prev.genres.visited, genreId],
        },
      }
    })
  }, [])

  const handleTapTempo = useCallback(() => {
    setProgress((prev) => {
      if (prev.rhythm.tappedTempo) return prev
      return {
        ...prev,
        rhythm: { ...prev.rhythm, tappedTempo: true },
      }
    })
  }, [])

  const handleMarkPart = useCallback((part) => {
    setProgress((prev) => {
      if (prev.rhythm.markedParts.includes(part)) return prev
      return {
        ...prev,
        rhythm: {
          ...prev.rhythm,
          markedParts: [...prev.rhythm.markedParts, part],
        },
      }
    })
  }, [])

  const handleExploreArtists = useCallback((genreName) => {
    setArtistGenre(genreName || 'All')
    setPage('artists')
  }, [])

  return (
    <Layout
      page={page}
      user={user}
      onNavigate={(nextPage) => {
        if (nextPage === 'artists') setArtistGenre('All')
        setPage(nextPage)
      }}
      onLogout={handleLogout}
    >
      {page === 'home' && (
        <HomePage
          progress={progress}
          profile={profile}
          onNavigate={setPage}
        />
      )}
      {page === 'auth' && (
        <AuthPage
          guestProgress={progress}
          guestProfile={profile}
          onAuthenticated={handleAuthenticated}
          onCancel={() => setPage('home')}
        />
      )}
      {page === 'profile' && (
        <ProfilePage
          user={user}
          profile={profile}
          progress={progress}
          onUpdateProfile={setProfile}
          onNavigate={setPage}
        />
      )}
      {page === 'artists' && (
        <ArtistsPage
          key={artistGenre}
          profile={profile}
          initialGenre={artistGenre}
        />
      )}
      {page === 'coach' && <CoachPage profile={profile} />}
      {page === 'read' && <ReadNotesPage onComplete={handleReadComplete} />}
      {page === 'ear' && <EarTrainingPage onComplete={handleEarComplete} />}
      {page === 'instruments' && <InstrumentsPage profile={profile} />}
      {page === 'genres' && (
        <GenresPage
          onVisitGenre={handleVisitGenre}
          onExploreArtists={handleExploreArtists}
        />
      )}
      {page === 'rhythm' && (
        <RhythmPage
          onTapTempo={handleTapTempo}
          onMarkPart={handleMarkPart}
        />
      )}
    </Layout>
  )
}
