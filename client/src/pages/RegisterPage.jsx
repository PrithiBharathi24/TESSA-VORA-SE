import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/child/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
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
              background: 'linear-gradient(135deg, #7C5CFC 0%, #FD79A8 100%)',
              fontSize: '2rem',
            }}
          >
            🌟
          </div>
          <h2 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>Create Account</h2>
          <p className="text-muted small">Register Parent Account on Tessa Vora</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light small fw-bold">Parent Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaUser />
              </span>
              <input
                type="text"
                className="form-control bg-dark border-secondary text-white"
                placeholder="Parent Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-light small fw-bold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="form-control bg-dark border-secondary text-white"
                placeholder="parent@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-light small fw-bold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control bg-dark border-secondary text-white"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-light small fw-bold">Confirm Password</label>
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-muted">
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control bg-dark border-secondary text-white"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-purple w-100 py-2.5 mb-3" disabled={loading}>
            {loading ? 'Creating...' : <><FaUserPlus /> Create Account</>}
          </button>
        </form>

        <div className="text-center text-muted small">
          Already registered?{' '}
          <Link to="/login" className="text-purple fw-bold text-decoration-none">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
