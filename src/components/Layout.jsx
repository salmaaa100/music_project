const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'read', label: 'Read' },
  { id: 'ear', label: 'Ear' },
  { id: 'genres', label: 'Genres' },
  { id: 'rhythm', label: 'Rhythm' },
  { id: 'coach', label: 'Coach' },
  { id: 'profile', label: 'Profile' },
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
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => onNavigate('home')}
          >
            <span aria-hidden="true">♫</span>
            <span>SoundBase</span>
          </button>

          <nav className="nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${page === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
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
