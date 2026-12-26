import { useState } from 'react'

/**
 * Reusable quiz component driven by JSON questions.
 * Renders any media/audio slot via `renderPrompt(question)` so Read Notes
 * and Ear Training share the exact same quiz flow and scoring logic.
 */
export default function Quiz({
  questions,
  title,
  subtitleLabel,
  columns = 4,
  renderPrompt,
  onComplete,
}) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = questions.length
  const current = questions[index]
  const isAnswered = selected !== null
  const isCorrect = isAnswered && selected === current.answer

  function handleSelect(option) {
    if (isAnswered) return
    setSelected(option)
    if (option === current.answer) {
      setScore((s) => s + 1)
    }
  }

  function handleNext() {
    if (index + 1 >= total) {
      setFinished(true)
      if (onComplete) {
        onComplete(score, total)
      }
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  function handleRestart() {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / total) * 100)
    return (
      <div className="card score-card">
        <p className="page-subtitle" style={{ marginBottom: 4 }}>
          Quiz complete
        </p>
        <div className="score-big">
          {score} / {total}
        </div>
        <p className="page-subtitle" style={{ marginBottom: 24 }}>
          {pct >= 80
            ? 'Great ear and sharp eyes. Your progress is saved.'
            : 'Nice warm-up. Replay to lock in the ones you missed.'}
        </p>
        <button type="button" className="btn-primary" onClick={handleRestart}>
          Try again
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="page-title">{current.question || title}</h1>
      <p className="page-subtitle">
        {subtitleLabel || current.lesson || current.level} · question {index + 1} of{' '}
        {total}
      </p>

      <div className="card quiz-stage">{renderPrompt(current)}</div>

      <div className={`options-grid cols-${columns}`}>
        {current.options.map((option) => {
          let stateClass = ''
          let suffix = ''
          if (isAnswered) {
            if (option === current.answer) {
              stateClass = 'correct'
              suffix = ' ✓'
            } else if (option === selected) {
              stateClass = 'wrong'
              suffix = ' ✕'
            }
          }

          return (
            <button
              key={option}
              type="button"
              className={`option-btn ${stateClass}`}
              onClick={() => handleSelect(option)}
              disabled={isAnswered}
            >
              {option}
              {suffix}
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div className="feedback-box" role="status">
          <p className="feedback-text">
            <span className={`feedback-lead ${isCorrect ? 'correct' : 'wrong'}`}>
              {isCorrect ? 'Correct. ' : `Not quite — it's ${current.answer}. `}
            </span>
            {current.clue}
          </p>
          <button type="button" className="btn-primary" onClick={handleNext}>
            {index + 1 >= total ? 'See score →' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  )
}
