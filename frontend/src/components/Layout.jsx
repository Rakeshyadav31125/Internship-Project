import { NavLink } from 'react-router-dom';

export default function Layout({ children, manager, onLogout }) {
  // Extract initials for the avatar if name is available
  const getInitials = (name) => {
    if (!name) return 'M';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header-wrapper">
          <div className="sidebar-logo">
            <div className="logo-icon">🧠</div>
            <div>
              <h1>Smart Onboard</h1>
              <span>AI Resource System</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                <span className="nav-icon">📊</span> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/employees" className={({ isActive }) => (isActive ? 'active' : '')}>
                <span className="nav-icon">🧑‍💻</span> Employees
              </NavLink>
            </li>
            <li>
              <NavLink to="/employees/new" className={({ isActive }) => (isActive ? 'active' : '')}>
                <span className="nav-icon">➕</span> Add Employee
              </NavLink>
            </li>
            <li>
              <NavLink to="/resources" className={({ isActive }) => (isActive ? 'active' : '')}>
                <span className="nav-icon">📦</span> Resources
              </NavLink>
            </li>
            {/* Aesthetic placeholders matching the reference image */}

          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>
            <span className="logout-icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      <div className="main-container">
        <header className="app-header">
          <div className="header-left">
            <span className="system-status-pill">● System Active</span>
          </div>
          <div className="header-right">
            <div className="notification-bell">
              🔔
              <span className="bell-badge">3</span>
            </div>
            <div className="user-profile">
              <div className="user-avatar">{getInitials(manager?.name)}</div>
              <span className="user-name">{manager?.name || 'Manager'}</span>
            </div>
          </div>
        </header>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
