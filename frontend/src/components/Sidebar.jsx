
function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">A</div>
        <span>appointly<span className="brand-dot">.</span></span>
      </div>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        <button
          className={activePage === 'dashboard' ? 'nav-item selected' : 'nav-item'}
          onClick={() => setActivePage('dashboard')}
        >
          <span className="nav-icon">▦</span>
          Dashboard
        </button>

        <button
          className={activePage === 'appointments' ? 'nav-item selected' : 'nav-item'}
          onClick={() => setActivePage('appointments')}
        >
          <span className="nav-icon">▣</span>
          Appointments
        </button>

        <button
          className={activePage === 'book' ? 'nav-item selected' : 'nav-item'}
          onClick={() => setActivePage('book')}
        >
          <span className="nav-icon">＋</span>
          New Booking
        </button>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <div className="help-icon">?</div>
          <div>
            <strong>Need help?</strong>
            <p>We're here to help you.</p>
          </div>
        </div>

        <div className="sidebar-version">APPOINTLY · VERSION 1.0</div>
      </div>
    </aside>
  )
}

export default Sidebar
