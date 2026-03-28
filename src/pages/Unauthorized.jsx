import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="auth-container">
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <h1 style={{ color: 'var(--danger-color)', fontSize: '3rem', marginBottom: '1rem' }}>403</h1>
        <h2>Access Denied</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem' }}>
          You don't have permission to access this page based on your current role.
        </p>
        <Link to="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
