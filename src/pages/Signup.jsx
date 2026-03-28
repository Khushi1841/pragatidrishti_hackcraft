import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const getRoleNote = (email) => {
    if (email.endsWith('@pragati.gov.in')) return 'Admin/Main Govt Account';
    if (email.endsWith('@gov.pragati.in')) return 'Govt Employee Account';
    if (email.endsWith('@congov.mail.in')) return 'Contractor Account (Requires Approval)';
    return 'Citizen Account (Requires Approval)';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await signup(formData);
      setSuccess(`${res.message} Role detected: ${res.role}`);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.message || 'Failed to signup');
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="logo-text">Pragati <span>2.0</span></h1>
          <p>Create your account</p>
        </div>
        
        {error && <div className="alert-error">{error}</div>}
        {success && <div className="alert-success">{success} Redirecting...</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input name="name" type="text" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="User @ domain for roles" required />
            {formData.email && <small className="hint-text">{getRoleNote(formData.email)}</small>}
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input name="phone" type="text" value={formData.phone} onChange={handleChange} />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={formData.password} onChange={handleChange} required />
          </div>
          
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
        
        <div className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
