import { useState } from 'react'
import Mascot from '../components/Mascot'
import {
  ACCESSORY_OPTIONS,
  DAILY_GOALS,
  THEME_OPTIONS,
  calculateXP,
  getLevelFromXP,
} from '../lib/profile'

export default function ProfilePage({
  user,
  profile,
  progress,
  onUpdateProfile,
  onNavigate,
}) {
  const [savedNotice, setSavedNotice] = useState(false)

  const xp = calculateXP(progress)
  const { level, current, next } = getLevelFromXP(xp)

  function updateField(patch) {
    onUpdateProfile({ ...profile, ...patch })
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 1400)
  }

  return (
    <div>
      <div className="profile-header card">
        <div className="profile-hero">
          <Mascot
            mood="celebrate"
            size={96}
            accessory={profile.accessory}
          />
          <div className="profile-hero-text">
            <h1 className="page-title" style={{ marginBottom: 4 }}>
              {profile.displayName || user?.username || 'Music Lover'}
            </h1>
            <p className="page-subtitle" style={{ margin: '0 0 10px' }}>
              {profile.bio}
            </p>
            <div className="badge-row">
              <span className="stat-pill">Level {level}</span>
              <span className="stat-pill">{xp} XP</span>
              <span className="stat-pill">
                Goal: {profile.dailyGoalMinutes} min/day
              </span>
              {user ? (
                <span className="stat-pill synced">Synced · @{user.username}</span>
              ) : (
                <button
                  type="button"
                  className="stat-pill link-pill"
                  onClick={() => onNavigate('auth')}
                >
                  Sign in to sync →
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="xp-bar-block">
          <div className="xp-bar-label">
            <span>Progress to Level {level + 1}</span>
            <span>
              {current} / {next} XP
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(100, current)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-num">
            {progress.read.bestScore}/{progress.read.total}
          </span>
          <span className="stat-label">Best treble clef</span>
        </div>
        <div className="card stat-card">
          <span className="stat-num">
            {progress.ear.bestScore}/{progress.ear.total}
          </span>
          <span className="stat-label">Best ear score</span>
        </div>
        <div className="card stat-card">
          <span className="stat-num">
            {progress.genres.visited.length}/{progress.genres.total}
          </span>
          <span className="stat-label">Genres explored</span>
        </div>
        <div className="card stat-card">
          <span className="stat-num">
            {progress.rhythm.tappedTempo ? '✓' : '—'}
          </span>
          <span className="stat-label">Tap tempo done</span>
        </div>
      </div>

      <div className="card">
        <div className="section-head">
          <h2 className="info-card-title" style={{ margin: 0 }}>
            Customize your profile & Pip
          </h2>
          {savedNotice && <span className="saved-badge">Saved ✓</span>}
        </div>

        <div className="customize-grid">
          <label className="field">
            <span className="field-label">Display name</span>
            <input
              type="text"
              className="field-input"
              maxLength={40}
              value={profile.displayName}
              onChange={(e) => updateField({ displayName: e.target.value })}
              placeholder="Your name"
            />
          </label>

          <label className="field">
            <span className="field-label">Daily goal</span>
            <select
              className="field-input"
              value={profile.dailyGoalMinutes}
              onChange={(e) =>
                updateField({ dailyGoalMinutes: Number(e.target.value) })
              }
            >
              {DAILY_GOALS.map((g) => (
                <option key={g.minutes} value={g.minutes}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="field" style={{ marginTop: 14 }}>
          <span className="field-label">Short bio / musical goal</span>
          <textarea
            className="field-input"
            rows={2}
            maxLength={180}
            value={profile.bio}
            onChange={(e) => updateField({ bio: e.target.value })}
            placeholder="What music do you want to understand better?"
          />
        </label>

        <div style={{ marginTop: 20 }}>
          <span className="field-label" style={{ display: 'block', marginBottom: 10 }}>
            App theme color
          </span>
          <div className="theme-grid">
            {THEME_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-chip ${profile.theme === t.id ? 'active' : ''}`}
                onClick={() => updateField({ theme: t.id })}
              >
                <span
                  className="theme-swatch"
                  style={{ background: t.accent }}
                  aria-hidden="true"
                />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <span className="field-label" style={{ display: 'block', marginBottom: 10 }}>
            Pip&apos;s accessory
          </span>
          <div className="pill-tabs" style={{ marginBottom: 0 }}>
            {ACCESSORY_OPTIONS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                className={`pill-tab ${profile.accessory === acc.id ? 'active' : ''}`}
                onClick={() => updateField({ accessory: acc.id })}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
