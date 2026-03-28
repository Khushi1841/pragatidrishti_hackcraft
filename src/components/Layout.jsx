import { useAuth } from '../context/AuthContext';
import { NavLink } from 'react-router-dom';

export default function Layout({ children, links }) {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo-text">Pragati <span>2.0</span></h1>
        </div>
        
        <nav className="nav-links">
          {links.map((link) => (
            <NavLink 
              key={link.path}
              to={link.path}
              end={link.exact}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span style={{ marginRight: '10px' }}>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontWeight: 600 }}>{user?.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {user?.role.replace('_', ' ')}
            </div>
            {user?.city_name && (
              <div style={{ fontSize: '0.75rem', fontWeight: 500, marginTop: '4px', color: 'var(--primary-color)' }}>
                📍 {user.city_name}
              </div>
            )}
          </div>
          <button onClick={logout} className="btn-outline" style={{ width: '100%', borderColor: 'transparent', color: 'var(--danger-color)', backgroundColor: '#fef2f2' }}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 500 }}>Dashboard Overview</h2>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}
