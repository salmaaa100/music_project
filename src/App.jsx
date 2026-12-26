import { useCallback, useEffect, useState } from 'react'
import Layout from './components/Layout'
import EarTrainingPage from './pages/EarTrainingPage'
import GenresPage from './pages/GenresPage'
import HomePage from './pages/HomePage'
import ReadNotesPage from './pages/ReadNotesPage'
import RhythmPage from './pages/RhythmPage'
import { loadProgress, saveProgress } from './lib/progress'

export default function App() {
  const [page, setPage] = useState('home')
  const [progress, setProgress] = useState(() => loadProgress())

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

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
    <Layout page={page} onNavigate={setPage}>
      {page === 'home' && (
        <HomePage progress={progress} onNavigate={setPage} />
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
