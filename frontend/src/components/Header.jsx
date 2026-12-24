
function Header({ activePage }) {
  const titles = {
    dashboard: 'Dashboard',
    appointments: 'Appointments',
    book: 'New Booking'
  }

  return (
    <header className="top-header">
      <div>
        <p className="header-breadcrumb">WORKSPACE / {titles[activePage].toUpperCase()}</p>
        <h2>{titles[activePage]}</h2>
      </div>

      <div className="header-profile">
        <div className="notification-icon">♧</div>
        <div className="profile-avatar">U</div>
        <div className="profile-info">
          <strong>Administrator</strong>
          <span>Workspace account</span>
        </div>
      </div>
    </header>
  )
}

export default Header
