import React from 'react';
import { Link } from 'react-router-dom';
import { FaRobot, FaMicrophone, FaBookOpen, FaMusic, FaChartLine, FaStar } from 'react-icons/fa';

const LandingPage = () => {
  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="row align-items-center g-5 mb-5">
        <div className="col-12 col-lg-7">
          <span className="badge bg-purple px-3 py-2 rounded-pill mb-3 text-uppercase tracking-wider glow-purple">
            ✨ AI-Powered Preschool Education
          </span>
          <h1 className="display-3 fw-bold text-white mb-3" style={{ fontFamily: 'Fredoka' }}>
            Meet <span style={{ color: '#A55EEA' }}>Tessa Vora</span> 👋
          </h1>
          <p className="lead text-muted mb-4" style={{ fontSize: '1.25rem', color: '#B8B0DA' }}>
            An intelligent, interactive learning companion designed to inspire preschool children through voice commands, AI tutoring, bilingual lessons, nursery rhymes, and moral stories.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/child/dashboard" className="btn btn-purple btn-lg px-4 py-3">
              🚀 Start Learning
            </Link>
            <Link to="/ai-tutor" className="btn btn-outline-purple btn-lg px-4 py-3">
              🤖 Try AI Tutor
            </Link>
            <Link to="/voice-assistant" className="btn btn-outline-purple btn-lg px-4 py-3">
              🎤 Voice Assistant
            </Link>
          </div>
        </div>
        <div className="col-12 col-lg-5 text-center">
          <div className="glass-card p-4 position-relative glow-purple" style={{ borderRadius: '30px' }}>
            <div
              className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{
                width: '180px',
                height: '180px',
                background: 'linear-gradient(135deg, #7C5CFC 0%, #FD79A8 100%)',
                fontSize: '5rem',
              }}
            >
              🤖
            </div>
            <h3 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>Hi, I'm Tessa!</h3>
            <p className="text-muted small">Your friendly voice-guided tutor</p>
            <div className="d-flex justify-content-center gap-2">
              <span className="badge bg-dark border border-purple px-3 py-2">🇬🇧 English</span>
              <span className="badge bg-dark border border-purple px-3 py-2">🇮🇳 தமிழ்</span>
              <span className="badge bg-dark border border-purple px-3 py-2">💬 Tanglish</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <h2 className="text-center text-white fw-bold mb-4" style={{ fontFamily: 'Fredoka' }}>
        What makes Tessa Vora special?
      </h2>
      <div className="row g-4 mb-5">
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">🤖</div>
            <h4 className="text-white fw-bold">Tessa AI Tutor</h4>
            <p className="text-muted">
              Interactive preschool chatbot answering questions about animals, colors, letters, and nature in simple words.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">🎤</div>
            <h4 className="text-white fw-bold">Voice Command Engine</h4>
            <p className="text-muted">
              Kids can say "Play rhymes" or "Start quiz" to navigate the application effortlessly without typing.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">🎵</div>
            <h4 className="text-white fw-bold">YouTube Nursery Rhymes</h4>
            <p className="text-muted">
              Curated, safe educational nursery rhymes from YouTube with instant voice filtering.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">📖</div>
            <h4 className="text-white fw-bold">Bilingual Stories</h4>
            <p className="text-muted">
              Moral stories with Text-to-Speech read aloud support in English and Tamil.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">🧩</div>
            <h4 className="text-white fw-bold">Interactive Quizzes</h4>
            <p className="text-muted">
              Image choice and matching quizzes rewarding kids with XP stars and streaks.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 h-100 text-center">
            <div className="text-purple display-5 mb-3">📊</div>
            <h4 className="text-white fw-bold">Parent Analytics</h4>
            <p className="text-muted">
              Comprehensive parent dashboard tracking study time, quiz scores, and subject mastery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
