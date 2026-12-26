import PipBubble from '../components/PipBubble'
import { calculateXP, getLevelFromXP } from '../lib/profile'
import { getNextStep, getPercent } from '../lib/progress'

export default function HomePage({ progress, profile, onNavigate }) {
  const xp = calculateXP(progress)
  const { level } = getLevelFromXP(xp)

  const paths = [
    {
      id: 'read',
      title: 'Read notes',
      desc: 'Staff, clefs, note lengths',
      percent: getPercent(progress.read.completed, progress.read.total),
      meta:
        progress.read.completed > 0
          ? `Best score: ${progress.read.bestScore}/${progress.read.total}`
          : '10 treble clef questions',
    },
    {
      id: 'ear',
      title: 'Train your ear',
      desc: 'Name the instrument you hear',
      percent: getPercent(progress.ear.completed, progress.ear.total),
      meta:
        progress.ear.completed > 0
          ? `Best score: ${progress.ear.bestScore}/${progress.ear.total}`
          : '4 instruments to spot',
    },
    {
      id: 'genres',
      title: 'Explore genres',
      desc: 'History and what makes each one',
      percent: getPercent(progress.genres.visited.length, progress.genres.total),
      meta: `${progress.genres.visited.length} of ${progress.genres.total} explored`,
    },
    {
      id: 'rhythm',
      title: 'Feel the rhythm',
      desc: 'Beat, tempo, song parts',
      percent: getPercent(
        (progress.rhythm.tappedTempo ? 1 : 0) +
          (progress.rhythm.markedParts.length > 0 ? 1 : 0),
        progress.rhythm.total,
      ),
      meta: progress.rhythm.tappedTempo
        ? 'Tap tempo practiced'
        : 'Tap along with the beat',
    },
  ]

  const nextStep = getNextStep(progress)

  return (
    <div>
      <div className="home-hero">
        <div className="home-hero-text">
          <h1 className="page-title">Understand the music you love</h1>
          <p className="page-subtitle" style={{ marginBottom: 12 }}>
            Pick a path, {profile.displayName || 'friend'}. Each lesson takes about 5 minutes.
          </p>
          <div className="badge-row">
            <span className="stat-pill">Level {level}</span>
            <span className="stat-pill">{xp} XP</span>
            <span className="stat-pill">Goal: {profile.dailyGoalMinutes} min/day</span>
          </div>
        </div>
        <PipBubble
          accessory={profile.accessory}
          size={84}
          ctaLabel="Ask Pip for a quiz"
          onCtaClick={() => onNavigate('coach')}
        />
      </div>

      <div className="path-grid">
        {paths.map((path) => (
          <button
            key={path.id}
            type="button"
            className="path-card"
            onClick={() => onNavigate(path.id)}
          >
            <div>
              <h2 className="path-card-title">{path.title}</h2>
              <p className="path-card-desc">{path.desc}</p>
            </div>
            <div className="progress-track" aria-label={`${path.percent}% complete`}>
              <div
                className="progress-fill"
                style={{ width: `${path.percent}%` }}
              />
            </div>
            <span className="path-card-meta">{path.meta}</span>
          </button>
        ))}
      </div>

      <div className="home-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => onNavigate(nextStep.page)}
        >
          {nextStep.label} →
        </button>
        <button
          type="button"
          className="btn-soft"
          onClick={() => onNavigate('coach')}
        >
          Open Quiz Coach
        </button>
        <button
          type="button"
          className="btn-outline"
          onClick={() => onNavigate('artists')}
        >
          Singers &amp; Songs →
        </button>
      </div>
    </div>
  )
}
