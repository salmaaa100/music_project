const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'read', label: 'Read' },
  { id: 'ear', label: 'Ear' },
  { id: 'genres', label: 'Genres' },
  { id: 'rhythm', label: 'Rhythm' },
]

export default function Layout({ page, onNavigate, children }) {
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
          </nav>
        </div>
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
