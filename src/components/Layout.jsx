const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'read', label: 'Read', icon: '𝄞' },
  { id: 'ear', label: 'Ear', icon: '♪' },
  { id: 'instruments', label: 'Instruments', icon: '♫' },
  { id: 'genres', label: 'Genres', icon: '◉' },
  { id: 'artists', label: 'Artists', icon: '★' },
  { id: 'coach', label: 'Coach', icon: '✦' },
  { id: 'profile', label: 'Profile', icon: '☺' },
]

const FLOATING_NOTES = [
  { symbol: '♪', left: '6%', size: '1.6rem', delay: '0s', duration: '18s' },
  { symbol: '♫', left: '16%', size: '2rem', delay: '3s', duration: '22s' },
  { symbol: '♩', left: '28%', size: '1.4rem', delay: '7s', duration: '19s' },
  { symbol: '𝄞', left: '42%', size: '2.2rem', delay: '2s', duration: '25s' },
  { symbol: '♪', left: '58%', size: '1.5rem', delay: '5s', duration: '20s' },
  { symbol: '♫', left: '72%', size: '2.1rem', delay: '1s', duration: '24s' },
  { symbol: '♩', left: '84%', size: '1.4rem', delay: '6s', duration: '17s' },
  { symbol: '♪', left: '93%', size: '1.8rem', delay: '4s', duration: '21s' },
]

export default function Layout({
  page,
  user,
  onNavigate,
  onLogout,
  children,
}) {
  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true">
        <div className="glow-orb orb-1" />
        <div className="glow-orb orb-2" />
        <div className="glow-orb orb-3" />
        <div className="sound-ring ring-1" />
        <div className="sound-ring ring-2" />
        <div className="music-grid-pattern" />
        <svg
          className="soundwave-ribbon wave-1"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C240,40 420,200 720,115 C1020,30 1200,190 1440,105"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
          />
          <path
            d="M0,145 C260,70 460,210 740,135 C1040,55 1220,205 1440,125"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </svg>
        <div className="ambient-sparkles">
          <span className="sparkle s1">✦</span>
          <span className="sparkle s2">✧</span>
          <span className="sparkle s3">✦</span>
          <span className="sparkle s4">✧</span>
          <span className="sparkle s5">✦</span>
        </div>
        {FLOATING_NOTES.map((note, idx) => (
          <span
            key={idx}
            className="floating-note"
            style={{
              left: note.left,
              fontSize: note.size,
              animationDelay: note.delay,
              animationDuration: note.duration,
            }}
          >
            {note.symbol}
          </span>
        ))}
      </div>

      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => onNavigate('home')}
            aria-label="VibeMode home"
          >
            <span className="brand-badge" aria-hidden="true">
              <span className="eq-logo">
                <span className="eq-bar b1" />
                <span className="eq-bar b2" />
                <span className="eq-bar b3" />
                <span className="eq-bar b4" />
                <span className="eq-bar b5" />
              </span>
            </span>
            <span className="brand-text">
              Vibe<span className="brand-text-accent">Mode</span>
            </span>
          </button>

          <nav className="nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${page === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}

            {user ? (
              <div className="auth-nav">
                <button
                  type="button"
                  className="user-pill"
                  onClick={() => onNavigate('profile')}
                >
                  {user.username}
                </button>
                <button
                  type="button"
                  className="btn-outline btn-sm"
                  onClick={onLogout}
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={`btn-soft btn-sm ${page === 'auth' ? 'active' : ''}`}
                onClick={() => onNavigate('auth')}
              >
                Sign in
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
