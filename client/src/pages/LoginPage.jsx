import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';

const LoginPage = () => {
  const [email, setEmail] = useState('demo@tessavora.com');
  const [password, setPassword] = useState('Demo@12345');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/child/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '75vh' }}>
      <div className="glass-card p-5 w-100" style={{ maxWidth: '450px' }}>
        <div className="text-center mb-4">
          <div
            className="rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center text-white glow-purple"
            style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #7C5CFC 0%, #A55EEA 100%)',
              fontSize: '2rem',
            }}
          >
            🔑
          </div>
          <h2 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>Parent Login</h2>
          <p className="text-muted small">Sign in to access Tessa Vora dashboards</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light small fw-bold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="form-control bg-dark border-secondary text-white"
                placeholder="demo@tessavora.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-light small fw-bold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control bg-dark border-secondary text-white"
                placeholder="Demo@12345"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-purple w-100 py-2.5 mb-3" disabled={loading}>
            {loading ? 'Signing In...' : <><FaSignInAlt /> Sign In</>}
          </button>
        </form>

        <div className="alert alert-info py-2 small bg-dark border-purple text-muted mb-3">
          <strong>Demo Credentials:</strong><br />
          Email: <code>demo@tessavora.com</code><br />
          Password: <code>Demo@12345</code>
        </div>

        <div className="text-center text-muted small">
          Don't have an account?{' '}
          <Link to="/register" className="text-purple fw-bold text-decoration-none">
            Register Parent Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
