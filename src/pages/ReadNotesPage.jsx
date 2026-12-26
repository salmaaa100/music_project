import Quiz from '../components/Quiz'
import StaffDisplay from '../components/StaffDisplay'
import readNotesData from '../data/readNotes.json'
import { playNote } from '../lib/audio'

export default function ReadNotesPage({ onComplete }) {
  return (
    <div>
      <div className="lesson-tip">
        <strong>Quick tip:</strong> Higher on the staff means a higher sound. On
        the treble clef, lines from bottom to top are{' '}
        <strong>E G B D F</strong> and spaces are <strong>F A C E</strong>. Tap{' '}
        <strong>Hear it</strong> first!
      </div>

      <Quiz
        questions={readNotesData}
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
