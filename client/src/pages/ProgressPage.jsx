import React, { useContext, useEffect, useState } from 'react';
import { ChildContext } from '../context/ChildContext';
import api from '../services/api';
import { FaStar, FaTrophy, FaCheckCircle, FaFire, FaBookOpen } from 'react-icons/fa';

const ProgressPage = () => {
  const { activeChild } = useContext(ChildContext);
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeChild) {
      setLoading(true);
      api.get(`/progress/${activeChild.id}`)
        .then((res) => {
          if (res.data.success) {
            setProgressData(res.data.data);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [activeChild]);

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
          Learning Progress & Achievements ⭐
        </h2>
        <p className="text-muted mb-0">Detailed view of completed lessons, quiz scores, and streak achievements.</p>
      </div>

      {/* Top XP and Achievements Header */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 text-center glow-purple">
            <div className="display-4 text-warning mb-2"><FaStar /></div>
            <h3 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>
              {activeChild?.total_xp || 100} XP
            </h3>
            <span className="text-muted">Total Learning Points</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 text-center glow-purple">
            <div className="display-4 text-danger mb-2"><FaFire /></div>
            <h3 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>
              {activeChild?.streak_days || 7} Days
            </h3>
            <span className="text-muted">Current Streak</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="glass-card p-4 text-center glow-purple">
            <div className="display-4 text-info mb-2"><FaTrophy /></div>
            <h3 className="text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>
              Level 3 Explorer
            </h3>
            <span className="text-muted">Learning Rank</span>
          </div>
        </div>
      </div>

      {/* Quiz Attempts Table */}
      <div className="glass-card p-4 mb-4">
        <h4 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
          Quiz History Logs
        </h4>
        {!progressData || progressData.quizAttempts?.length === 0 ? (
          <div className="text-muted py-3">No quiz attempts logged yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Quiz ID</th>
                  <th>Score</th>
                  <th>Correct</th>
                  <th>Wrong</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {progressData.quizAttempts.map((attempt) => (
                  <tr key={attempt.id}>
                    <td>{new Date(attempt.createdAt).toLocaleDateString()}</td>
                    <td>Quiz #{attempt.quiz_id}</td>
                    <td className="fw-bold text-warning">{attempt.score}%</td>
                    <td className="text-success">{attempt.correct_answers}</td>
                    <td className="text-danger">{attempt.wrong_answers}</td>
                    <td>
                      <span className={`badge ${attempt.score >= 70 ? 'bg-success' : 'bg-warning'}`}>
                        {attempt.score >= 70 ? 'Passed' : 'Needs Practice'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressPage;
