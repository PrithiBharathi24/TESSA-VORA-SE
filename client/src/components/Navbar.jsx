import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ChildContext } from '../context/ChildContext';
import { LanguageContext } from '../context/LanguageContext';
import { VoiceContext } from '../context/VoiceContext';
import { FaMicrophone, FaGlobe, FaUserCircle, FaSignOutAlt, FaStar, FaFire } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { activeChild, childrenList, selectActiveChild } = useContext(ChildContext);
  const { lang, setLang } = useContext(LanguageContext);
  const { startListening, isListening } = useContext(VoiceContext);
  const navigate = useNavigate();

  const handleVoiceSearch = () => {
    startListening((spokenText) => {
      if (spokenText) {
        navigate(`/voice-assistant?q=${encodeURIComponent(spokenText)}`);
      }
    });
  };

  return (
    <nav className="navbar navbar-expand-lg px-4 py-3 glass-card mb-4" style={{ borderRadius: '0 0 20px 20px' }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Brand Logo */}
        <Link to={user ? "/child/dashboard" : "/"} className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center text-white font-weight-bold glow-purple"
            style={{
              width: '45px',
              height: '45px',
              background: 'linear-gradient(135deg, #7C5CFC 0%, #A55EEA 100%)',
              fontSize: '1.4rem',
            }}
          >
            🤖
          </div>
          <div>
            <span className="h4 fw-bold mb-0 text-white tracking-wide" style={{ fontFamily: 'Fredoka' }}>
              TESSA VORA
            </span>
            <span className="d-block text-muted small" style={{ fontSize: '0.72rem', color: '#B8B0DA' }}>
              AI Preschool Companion
            </span>
          </div>
        </Link>

        {/* Center / Stats (Child Active Profile Stats) */}
        {activeChild && (
          <div className="d-none d-md-flex align-items-center gap-4 bg-dark px-3 py-2 rounded-pill" style={{ border: '1px solid rgba(140, 100, 255, 0.2)' }}>
            <div className="d-flex align-items-center gap-2 text-warning fw-bold">
              <FaStar className="text-warning" />
              <span>{activeChild.total_xp || 100} XP</span>
            </div>
            <div className="d-flex align-items-center gap-2 text-danger fw-bold">
              <FaFire />
              <span>{activeChild.streak_days || 1} Day Streak</span>
            </div>
          </div>
        )}

        {/* Right Action Icons */}
        <div className="d-flex align-items-center gap-3">
          {/* Voice Command Button */}
          <button
            onClick={handleVoiceSearch}
            className={`btn rounded-circle p-2 d-flex align-items-center justify-content-center ${
              isListening ? 'btn-danger glow-mic-listening' : 'btn-purple'
            }`}
            title="Voice Commands"
            style={{ width: '42px', height: '42px' }}
          >
            <FaMicrophone size={18} />
          </button>

          {/* Language Selector */}
          <div className="dropdown">
            <button
              className="btn btn-outline-purple btn-sm dropdown-toggle d-flex align-items-center gap-2"
              type="button"
              data-bs-toggle="dropdown"
            >
              <FaGlobe />
              <span className="text-uppercase">{lang}</span>
            </button>
            <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end glass-card shadow">
              <li>
                <button className="dropdown-menu-item dropdown-item" onClick={() => setLang('en')}>
                  🇬🇧 English
                </button>
              </li>
              <li>
                <button className="dropdown-menu-item dropdown-item" onClick={() => setLang('ta')}>
                  🇮🇳 தமிழ் (Tamil)
                </button>
              </li>
              <li>
                <button className="dropdown-menu-item dropdown-item" onClick={() => setLang('tanglish')}>
                  💬 Tanglish
                </button>
              </li>
            </ul>
          </div>

          {/* User / Child Selector */}
          {user ? (
            <div className="dropdown">
              <button
                className="btn btn-purple btn-sm dropdown-toggle d-flex align-items-center gap-2"
                type="button"
                data-bs-toggle="dropdown"
              >
                <FaUserCircle size={18} />
                <span>{activeChild ? activeChild.name : user.name}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end glass-card shadow p-2" style={{ minWidth: '220px' }}>
                <li className="px-3 py-2 border-bottom border-secondary mb-1">
                  <div className="fw-bold text-white">{user.name}</div>
                  <div className="small text-muted">{user.email}</div>
                </li>
                {childrenList.length > 0 && (
                  <>
                    <li className="px-3 py-1 text-muted small fw-bold text-uppercase">Switch Child</li>
                    {childrenList.map((c) => (
                      <li key={c.id}>
                        <button
                          className={`dropdown-item rounded my-1 ${activeChild?.id === c.id ? 'active bg-purple' : ''}`}
                          onClick={() => selectActiveChild(c)}
                        >
                          👧 {c.name} ({c.age} yrs)
                        </button>
                      </li>
                    ))}
                    <li className="dropdown-divider"></li>
                  </>
                )}
                <li>
                  <Link to="/parent/dashboard" className="dropdown-item rounded">
                    📊 Parent Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/parent/children" className="dropdown-item rounded">
                    ⚙️ Manage Children
                  </Link>
                </li>
                <li>
                  <button className="dropdown-item text-danger rounded d-flex align-items-center gap-2 mt-1" onClick={logout}>
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-outline-purple btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-purple btn-sm">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
