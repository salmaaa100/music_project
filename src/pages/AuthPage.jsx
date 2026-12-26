import { useState } from 'react'
import { loginAccount, registerAccount } from '../lib/api'

export default function AuthPage({
  guestProgress,
  guestProfile,
  onAuthenticated,
  onCancel,
}) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const isRegister = mode === 'register'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const data = isRegister
        ? await registerAccount({
            username: username.trim(),
            email: email.trim(),
            password,
            progress: guestProgress,
            profile: guestProfile,
          })
        : await loginAccount({
            username: username.trim(),
            password,
          })
      onAuthenticated(data.user, data.progress, data.profile)
    } catch (err) {
      setError(err.message || 'Could not reach the server. Is Django running?')
    } finally {
      setSubmitting(false)
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setError('')
  }

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h1 className="page-title" style={{ marginBottom: 4 }}>
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="page-subtitle" style={{ marginBottom: 20 }}>
          {isRegister
            ? 'Save your quiz scores and keep your progress synced.'
            : 'Sign in to pick up where you left off.'}
        </p>

        <div className="pill-tabs" style={{ marginBottom: 18 }}>
          <button
            type="button"
            className={`pill-tab ${!isRegister ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`pill-tab ${isRegister ? 'active' : ''}`}
            onClick={() => switchMode('register')}
          >
            Create account
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Username</span>
            <input
              type="text"
              className="field-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              minLength={isRegister ? 3 : 1}
              placeholder="e.g. rayen"
            />
          </label>

          {isRegister && (
            <label className="field">
              <span className="field-label">Email (optional)</span>
              <input
                type="email"
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
          )}

          <label className="field">
            <span className="field-label">Password</span>
            <input
              type="password"
              className="field-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              required
              minLength={isRegister ? 8 : 1}
              placeholder={isRegister ? 'At least 8 characters' : 'Your password'}
            />
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <div className="auth-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              style={{ flex: 1 }}
            >
              {submitting
                ? 'Please wait...'
                : isRegister
                  ? 'Create account'
                  : 'Sign in'}
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={onCancel}
            >
              Continue as guest
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
