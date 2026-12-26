import { useState } from 'react'
import Mascot from './Mascot'

export const ENCOURAGING_QUOTES = [
  "You're finding your groove — keep going!",
  'Every great musician started with one single note.',
  'Trust your ears! They get sharper every time you listen.',
  "Missed one? That's just your brain tuning in.",
  '5 minutes today beats 0 minutes tomorrow!',
  "Look at you leveling up — I'm cheering from the headphones!",
  'Feel the beat first, then let the theory click.',
  'Curiosity is your superpower. Tap Play and explore!',
]

/**
 * Interactive, lively Pip mascot with a cheerful encouraging speech bubble.
 * Clicking Pip triggers a joyful bounce and shows a fresh encouraging message.
 */
export default function PipBubble({
  accessory = 'headphones',
  size = 82,
  ctaLabel,
  onCtaClick,
}) {
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [mood, setMood] = useState('happy')
  const [isPopped, setIsPopped] = useState(false)

  function handleCheer() {
    setQuoteIdx((prev) => (prev + 1) % ENCOURAGING_QUOTES.length)
    setMood('celebrate')
    setIsPopped(true)
    window.setTimeout(() => setIsPopped(false), 320)
    window.setTimeout(() => setMood('happy'), 1400)
  }

  return (
    <div className="pip-bubble-wrap">
      <div
        className={`pip-speech ${isPopped ? 'pop' : ''}`}
        role="status"
        aria-live="polite"
      >
        <p className="pip-speech-text">&ldquo;{ENCOURAGING_QUOTES[quoteIdx]}&rdquo;</p>
        {ctaLabel && onCtaClick && (
          <button
            type="button"
            className="pip-speech-link"
            onClick={onCtaClick}
          >
            {ctaLabel} →
          </button>
        )}
      </div>

      <button
        type="button"
        className={`pip-tap-btn ${isPopped ? 'pop' : ''}`}
        onClick={handleCheer}
        title="Tap Pip for encouragement!"
        aria-label="Tap Pip for an encouraging message"
      >
        <Mascot mood={mood} size={size} accessory={accessory} />
        <span className="pip-tap-hint">Tap Pip!</span>
      </button>
    </div>
  )
}
