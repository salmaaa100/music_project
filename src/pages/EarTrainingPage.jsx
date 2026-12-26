import Quiz from '../components/Quiz'
import WaveformPlayer from '../components/WaveformPlayer'
import earTrainingData from '../data/earTraining.json'
import { playInstrumentSample } from '../lib/audio'

export default function EarTrainingPage({ onComplete }) {
  return (
    <div>
      <div className="lesson-tip">
        <strong>Listen first:</strong> Press <strong>Play</strong> to hear a
        short phrase, then pick the instrument. Each answer gives a plain clue
        to train your ear.
      </div>

      <Quiz
        questions={earTrainingData}
        title="Which instrument do you hear?"
        subtitleLabel="Level 1: one instrument alone"
        columns={2}
        onComplete={onComplete}
        renderPrompt={(q) => (
          <WaveformPlayer
            key={q.id}
            onPlay={() => playInstrumentSample(q.instrument)}
          />
        )}
      />
    </div>
  )
}
