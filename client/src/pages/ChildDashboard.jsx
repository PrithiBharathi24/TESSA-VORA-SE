import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChildContext } from '../context/ChildContext';
import { LanguageContext } from '../context/LanguageContext';
import api from '../services/api';
import { FaBookOpen, FaMusic, FaBookReader, FaPuzzlePiece, FaRobot, FaMicrophone, FaStar, FaFire, FaClock, FaTrophy, FaArrowRight } from 'react-icons/fa';

const ChildDashboard = () => {
  const { activeChild } = useContext(ChildContext);
  const { t } = useContext(LanguageContext);
  const [recommendation, setRecommendation] = useState(null);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    if (activeChild) {
      // Fetch recommendation
      api.get(`/recommendations/${activeChild.id}`)
        .then((res) => {
          if (res.data.success && res.data.data.length > 0) {
            setRecommendation(res.data.data[0]);
          }
        })
        .catch((err) => console.error(err));

      // Fetch summary analytics
      api.get(`/progress/${activeChild.id}/analytics`)
        .then((res) => {
          if (res.data.success) {
            setAnalytics(res.data.data);
          }
        })
        .catch((err) => console.error(err));
    }
  }, [activeChild]);

  const childName = activeChild ? activeChild.name : 'Little Star';

  const portalCards = [
    { title: t('learn'), icon: '📚', path: '/learn', color: 'linear-gradient(135deg, #7C5CFC 0%, #6C4BE8 100%)', badge: 'Interactive' },
    { title: t('rhymes'), icon: '🎵', path: '/rhymes', color: 'linear-gradient(135deg, #FF7675 0%, #FD79A8 100%)', badge: 'YouTube Videos' },
    { title: t('stories'), icon: '📖', path: '/stories', color: 'linear-gradient(135deg, #00CEC9 0%, #00B894 100%)', badge: 'Read Aloud' },
    { title: t('quiz'), icon: '🧩', path: '/quiz', color: 'linear-gradient(135deg, #FDCB6E 0%, #E17055 100%)', badge: 'XP Stars' },
    { title: t('aiTutor'), icon: '🤖', path: '/ai-tutor', color: 'linear-gradient(135deg, #A55EEA 0%, #7C5CFC 100%)', badge: 'Voice Chat' },
    { title: t('voiceAssistant'), icon: '🎤', path: '/voice-assistant', color: 'linear-gradient(135deg, #00CEC9 0%, #A55EEA 100%)', badge: 'Hands-Free' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header Banner */}
      <div className="glass-card p-4 mb-4 glow-purple position-relative overflow-hidden" style={{ borderRadius: '24px' }}>
        <div className="row align-items-center">
          <div className="col-12 col-md-8">
            <h1 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka', fontSize: '2.5rem' }}>
              Hi, {childName}! 👋
            </h1>
            <p className="lead text-muted mb-0" style={{ color: '#B8B0DA' }}>
              Welcome back to your learning adventure! What would you like to explore today?
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end mt-3 mt-md-0">
            <div className="d-inline-flex gap-3 bg-dark px-4 py-2.5 rounded-pill border border-purple">
              <div className="d-flex align-items-center gap-2 text-warning fw-bold fs-5">
                <FaStar /> {activeChild?.total_xp || 100} XP
              </div>
              <div className="d-flex align-items-center gap-2 text-danger fw-bold fs-5">
                <FaFire /> {activeChild?.streak_days || 7} Days
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Feature Portals Grid */}
      <h3 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
        Explore Activities 🚀
      </h3>
      <div className="row g-4 mb-4">
        {portalCards.map((card, idx) => (
          <div key={idx} className="col-6 col-md-4 col-lg-2">
            <Link to={card.path} className="text-decoration-none">
              <div
                className="glass-card p-3 text-center h-100 d-flex flex-column align-items-center justify-content-center position-relative"
                style={{
                  transition: 'all 0.3s ease',
                  borderRadius: '20px',
                }}
              >
                <div
                  className="rounded-circle mb-3 d-flex align-items-center justify-content-center text-white glow-purple"
                  style={{
                    width: '65px',
                    height: '65px',
                    background: card.color,
                    fontSize: '2.2rem',
                  }}
                >
                  {card.icon}
                </div>
                <h5 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
                  {card.title}
                </h5>
                <span className="badge bg-dark border border-purple small text-muted">
                  {card.badge}
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Stats Summary Bar */}
      <div className="row g-4 mb-4">
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-purple text-white fs-4">
              <FaBookOpen />
            </div>
            <div>
              <div className="text-muted small">Completed Lessons</div>
              <div className="h4 text-white fw-bold mb-0">
                {analytics ? analytics.completedCount : 12} Lessons
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-warning text-dark fs-4">
              <FaTrophy />
            </div>
            <div>
              <div className="text-muted small">Quiz Accuracy</div>
              <div className="h4 text-white fw-bold mb-0">
                {analytics ? `${analytics.avgQuizScore}%` : '85%'}
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-danger text-white fs-4">
              <FaFire />
            </div>
            <div>
              <div className="text-muted small">Current Streak</div>
              <div className="h4 text-white fw-bold mb-0">
                {activeChild?.streak_days || 7} Days
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="glass-card p-3 d-flex align-items-center gap-3">
            <div className="rounded-circle p-3 bg-info text-dark fs-4">
              <FaClock />
            </div>
            <div>
              <div className="text-muted small">Learning Time</div>
              <div className="h4 text-white fw-bold mb-0">
                {analytics ? `${analytics.learningTimeMinutes} min` : '45 min'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendation Banner */}
      {recommendation && (
        <div className="glass-card p-4 border border-purple glow-purple">
          <div className="row align-items-center">
            <div className="col-12 col-md-9">
              <span className="badge bg-purple mb-2">Recommended For You 💡</span>
              <h4 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
                {recommendation.title}
              </h4>
              <p className="text-muted mb-0">{recommendation.reason}</p>
            </div>
            <div className="col-12 col-md-3 text-md-end mt-3 mt-md-0">
              <Link to={`/learn`} className="btn btn-purple px-4 py-2">
                Continue <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildDashboard;
