import { useMemo, useState } from 'react'
import Quiz from '../components/Quiz'
import StaffDisplay from '../components/StaffDisplay'
import readNotesData from '../data/readNotes.json'
import { playNote } from '../lib/audio'

const LETTER_TO_SOLFEGE = {
  C: 'Do',
  D: 'Re',
  E: 'Mi',
  F: 'Fa',
  G: 'Sol',
  A: 'La',
  B: 'Si',
}

function formatNoteLabel(letter, mode) {
  const solfege = LETTER_TO_SOLFEGE[letter] || letter
  if (mode === 'solfege') return solfege
  if (mode === 'both') return `${letter} · ${solfege}`
  return letter
}

export default function ReadNotesPage({ onComplete }) {
  const [notationMode, setNotationMode] = useState('both')

  const questions = useMemo(() => {
    return readNotesData.map((q) => {
      const answerLabel = formatNoteLabel(q.answer, notationMode)
      return {
        ...q,
        options: q.options.map((opt) => formatNoteLabel(opt, notationMode)),
        answer: answerLabel,
        clue: `${q.clue} (${q.answer} = ${LETTER_TO_SOLFEGE[q.answer]})`,
      }
    })
  }, [notationMode])

  return (
    <div>
      <div className="lesson-tip">
        <strong>Quick tip:</strong> Higher on the staff means a higher sound. On
        the treble clef, lines from bottom to top are{' '}
        <strong>E G B D F</strong> (Mi Sol Si Re Fa) and spaces are{' '}
        <strong>F A C E</strong> (Fa La Do Mi). Tap <strong>Hear it</strong>{' '}
        first!
        <div className="solfege-strip" aria-label="Note name chart">
          {[
            ['C', 'Do'],
            ['D', 'Re'],
            ['E', 'Mi'],
            ['F', 'Fa'],
            ['G', 'Sol'],
            ['A', 'La'],
            ['B', 'Si'],
          ].map(([letter, solfege]) => (
            <span key={letter} className="solfege-chip">
              <strong>{letter}</strong> = {solfege}
            </span>
          ))}
        </div>
      </div>

      <div className="notation-toggle" role="group" aria-label="Note naming system">
        <button
          type="button"
          className={`pill-tab ${notationMode === 'both' ? 'active' : ''}`}
          onClick={() => setNotationMode('both')}
        >
          Both (E · Mi)
        </button>
        <button
          type="button"
          className={`pill-tab ${notationMode === 'solfege' ? 'active' : ''}`}
          onClick={() => setNotationMode('solfege')}
        >
          Do Re Mi
        </button>
        <button
          type="button"
          className={`pill-tab ${notationMode === 'letters' ? 'active' : ''}`}
          onClick={() => setNotationMode('letters')}
        >
          A B C
        </button>
      </div>

      <Quiz
        key={notationMode}
        questions={questions}
        title="Which note is this?"
        subtitleLabel="Treble clef"
        columns={4}
        onComplete={onComplete}
        renderPrompt={(q) => (
          <>
            <StaffDisplay vexKey={q.vexKey} clef="treble" />
            <button
              type="button"
              className="btn-soft"
              onClick={() => playNote(q.note)}
            >
              <span aria-hidden="true">▶</span>
              Hear it
            </button>
          </>
        )}
      />
    </div>
  )
}
