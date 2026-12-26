import { useCallback, useEffect, useRef, useState } from 'react'
import Layout from './components/Layout'
import AuthPage from './pages/AuthPage'
import EarTrainingPage from './pages/EarTrainingPage'
import GenresPage from './pages/GenresPage'
import HomePage from './pages/HomePage'
import ReadNotesPage from './pages/ReadNotesPage'
import RhythmPage from './pages/RhythmPage'
import {
  fetchCurrentUser,
  logoutAccount,
  syncProgressToServer,
} from './lib/api'
import { loadProgress, saveProgress } from './lib/progress'

export default function App() {
  const [page, setPage] = useState('home')
  const [user, setUser] = useState(null)
  const [progress, setProgress] = useState(() => loadProgress())
  const skipNextSyncRef = useRef(true)

  useEffect(() => {
    let active = true
    fetchCurrentUser()
      .then((data) => {
        if (!active) return
        skipNextSyncRef.current = true
        setUser(data.user)
        if (data.progress) {
          setProgress(data.progress)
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

  const handleAuthenticated = useCallback((nextUser, serverProgress) => {
    skipNextSyncRef.current = true
    setUser(nextUser)
    if (serverProgress) {
      setProgress(serverProgress)
    }
    setPage('home')
  }, [])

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

  return (
    <Layout
      page={page}
      user={user}
      onNavigate={setPage}
      onLogout={handleLogout}
    >
      {page === 'home' && (
        <HomePage progress={progress} onNavigate={setPage} />
      )}
      {page === 'auth' && (
        <AuthPage
          guestProgress={progress}
          onAuthenticated={handleAuthenticated}
          onCancel={() => setPage('home')}
        />
      )}
      {page === 'read' && <ReadNotesPage onComplete={handleReadComplete} />}
      {page === 'ear' && <EarTrainingPage onComplete={handleEarComplete} />}
      {page === 'genres' && <GenresPage onVisitGenre={handleVisitGenre} />}
      {page === 'rhythm' && (
        <RhythmPage
          onTapTempo={handleTapTempo}
          onMarkPart={handleMarkPart}
        />
      )}
    </Layout>
  )
}
