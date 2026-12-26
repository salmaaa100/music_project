import { useMemo, useState } from 'react'
import InstrumentPhoto from '../components/InstrumentPhoto'
import Mascot from '../components/Mascot'
import instrumentsData from '../data/instruments.json'
import { playInstrumentSample } from '../lib/audio'

const FAMILIES = ['All', 'Keys', 'Strings', 'Woodwind', 'Brass']

const MATCHER_QUESTIONS = [
  {
    key: 'vibe',
    label: '1. Which vibe excites you most?',
    options: [
      { id: 'songs', label: 'Pop, R&B & songwriting' },
      { id: 'energy', label: 'Rock, blues & guitar riffs' },
      { id: 'soul', label: 'Jazz, funk & soloing' },
      { id: 'classical', label: 'Classical, films & melodies' },
    ],
  },
  {
    key: 'volume',
    label: '2. How much noise is okay at home?',
    options: [
      { id: 'quiet', label: 'Quiet / headphones' },
      { id: 'medium', label: 'Medium volume' },
      { id: 'loud', label: 'Let it ring loud!' },
    ],
  },
  {
    key: 'role',
    label: '3. What sounds more fun to play?',
    options: [
      { id: 'chords', label: 'Full chords & accompaniment' },
      { id: 'melody', label: 'Single singing melodies' },
    ],
  },
]

function pickBestInstrument({ vibe, volume, role }) {
  if (vibe === 'songs') {
    return role === 'chords'
      ? volume === 'quiet'
        ? 'electric-piano'
        : 'piano'
      : 'saxophone'
  }
  if (vibe === 'energy') {
    return volume === 'quiet' ? 'electric-guitar' : 'acoustic-guitar'
  }
  if (vibe === 'soul') {
    if (role === 'chords') return 'electric-piano'
    return volume === 'loud' ? 'trumpet' : 'saxophone'
  }
  // classical
  if (role === 'chords') return 'piano'
  return volume === 'quiet' ? 'flute' : 'cello'
}

export default function InstrumentsPage({ profile }) {
  const [family, setFamily] = useState('All')
  const [playingId, setPlayingId] = useState(null)
  const [answers, setAnswers] = useState({
    vibe: null,
    volume: null,
    role: null,
  })

  const filtered = useMemo(() => {
    if (family === 'All') return instrumentsData
    return instrumentsData.filter((item) => item.family === family)
  }, [family])

  const allAnswered = Boolean(answers.vibe && answers.volume && answers.role)
  const recommended = allAnswered
    ? instrumentsData.find((i) => i.id === pickBestInstrument(answers)) ||
      instrumentsData[0]
    : null

  async function handlePlay(id) {
    setPlayingId(id)
    try {
      const ms = await playInstrumentSample(id)
      window.setTimeout(() => {
        setPlayingId((cur) => (cur === id ? null : cur))
      }, ms || 1900)
    } catch {
      setPlayingId(null)
    }
  }

  return (
    <div>
      <div className="coach-header">
        <Mascot
          mood={recommended ? 'celebrate' : 'happy'}
          size={68}
          accessory={profile.accessory}
        />
        <div>
          <h1 className="page-title" style={{ marginBottom: 2 }}>
            Instruments &amp; Beginner Guide
          </h1>
          <p className="page-subtitle" style={{ margin: 0 }}>
            Hear {instrumentsData.length} instruments up close and find the best
            first one for you.
          </p>
        </div>
      </div>

      {/* How to choose your first instrument */}
      <section className="card guide-card" aria-label="Beginner instrument guide">
        <h2 className="info-card-title" style={{ marginBottom: 6 }}>
          How to choose your first instrument
        </h2>
        <p className="path-card-desc" style={{ marginBottom: 14 }}>
          Start with an instrument whose sound you already love — then check
          noise, budget, and whether you prefer chords or melodies. Answer 3
          quick questions for Pip&apos;s pick:
        </p>

        <div className="matcher-grid">
          {MATCHER_QUESTIONS.map((q) => (
            <div key={q.key} className="matcher-group">
              <span className="field-label">{q.label}</span>
              <div className="matcher-options">
                {q.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`pill-tab matcher-pill ${answers[q.key] === opt.id ? 'active' : ''}`}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.key]: opt.id }))
                    }
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {recommended && (
          <div className="recommend-box" role="status">
            <InstrumentPhoto
              id={recommended.id}
              name={recommended.name}
              photo={recommended.photo}
              accent={recommended.accent}
            />
            <div className="recommend-text">
              <span className="chat-quiz-tag" style={{ marginBottom: 4 }}>
                Pip&apos;s pick for you
              </span>
              <h3 className="artist-name" style={{ marginBottom: 4 }}>
                {recommended.name}
              </h3>
              <p className="artist-listen-for" style={{ marginBottom: 8 }}>
                {recommended.whyChoose} ({recommended.budget})
              </p>
              <button
                type="button"
                className="btn-primary btn-sm"
                onClick={() => handlePlay(recommended.id)}
              >
                {playingId === recommended.id ? '■ Playing...' : '▶ Hear it'}
              </button>
            </div>
          </div>
        )}

        <div className="beginner-tips-row">
          <span className="solfege-chip">
            <strong>Tip 1:</strong> Rent before buying pricey brass or strings.
          </span>
          <span className="solfege-chip">
            <strong>Tip 2:</strong> Headphone-friendly gear helps you practice
            daily.
          </span>
          <span className="solfege-chip">
            <strong>Tip 3:</strong> Pick the sound that gives you goosebumps.
          </span>
        </div>
      </section>

      <div className="pill-tabs" role="tablist" aria-label="Filter by family">
        {FAMILIES.map((fam) => (
          <button
            key={fam}
            type="button"
            role="tab"
            aria-selected={family === fam}
            className={`pill-tab ${family === fam ? 'active' : ''}`}
            onClick={() => setFamily(fam)}
          >
            {fam}
          </button>
        ))}
      </div>

      <div className="artists-grid">
        {filtered.map((inst) => (
          <article key={inst.id} className="card artist-card">
            <div className="artist-card-head">
              <div className="artist-identity">
                <InstrumentPhoto
                  id={inst.id}
                  name={inst.name}
                  photo={inst.photo}
                  accent={inst.accent}
                />
                <div>
                  <h2 className="artist-name">{inst.name}</h2>
                  <p className="artist-origin">
                    {inst.family} · {inst.beginnerLevel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className={`listen-link ${playingId === inst.id ? 'playing' : ''}`}
                onClick={() => handlePlay(inst.id)}
                style={{ cursor: 'pointer' }}
              >
                {playingId === inst.id ? '■ Playing' : '▶ Hear it'}
              </button>
            </div>

            <p className="artist-listen-for">
              <strong>Sound:</strong> {inst.sound}
            </p>
            <p className="artist-listen-for">
              <strong>Why start here:</strong> {inst.whyChoose}
            </p>
            {inst.firstSong && (
              <p className="artist-listen-for">
                <strong>First song to try:</strong> {inst.firstSong}
              </p>
            )}

            <div className="badge-row">
              <span className="stat-pill">
                {'★'.repeat(inst.difficulty || 1)}
                {'☆'.repeat(3 - (inst.difficulty || 1))}
              </span>
              <span className="solfege-chip">{inst.budget}</span>
              <span className="solfege-chip">{inst.volume}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
