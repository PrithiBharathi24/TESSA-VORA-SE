import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FaBookOpen, FaPlay, FaClock, FaCheckCircle } from 'react-icons/fa';

const LearnPage = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setLoading(true);
    api.get('/lessons')
      .then((res) => {
        if (res.data.success) {
          setLessons(res.data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { id: 'all', name: 'All Categories', icon: '🌟' },
    { id: 1, name: 'English Alphabet', icon: '🔤' },
    { id: 2, name: 'Numbers & Math', icon: '🔢' },
    { id: 3, name: 'Colors & Shapes', icon: '🎨' },
    { id: 4, name: 'Animals & Birds', icon: '🦁' },
    { id: 6, name: 'Basic Tamil Words', icon: '🌺' },
    { id: 7, name: 'Good Habits', icon: '🧼' },
    { id: 8, name: 'Nature & Science', icon: '🌱' },
  ];

  const filteredLessons = selectedCategory === 'all'
    ? lessons
    : lessons.filter((l) => l.category_id === parseInt(selectedCategory, 10));

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
          Interactive Learning Lessons 📚
        </h2>
        <p className="text-muted mb-0">Select a lesson to begin your visual & audio interactive journey!</p>
      </div>

      {/* Category Pills */}
      <div className="d-flex gap-2 overflow-auto pb-3 mb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`btn rounded-pill px-3.5 py-2 text-nowrap fw-bold ${
              selectedCategory === cat.id ? 'btn-purple glow-purple' : 'btn-outline-purple'
            }`}
          >
            <span className="me-2">{cat.icon}</span> {cat.name}
          </button>
        ))}
      </div>

      {/* Lessons Grid */}
      {loading ? (
        <div className="text-center py-5 text-muted">Loading interactive lessons...</div>
      ) : (
        <div className="row g-4">
          {filteredLessons.map((lesson) => (
            <div key={lesson.id} className="col-12 col-md-6 col-lg-4">
              <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="display-6">{lesson.icon || '📚'}</span>
                    <span className="badge bg-purple">{lesson.level}</span>
                  </div>
                  <h4 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka' }}>
                    {lesson.title}
                  </h4>
                  <p className="text-muted small mb-3">{lesson.description}</p>
                </div>

                <div>
                  <div className="d-flex justify-content-between align-items-center text-muted small mb-3">
                    <span><FaClock /> {lesson.duration_minutes || 5} min</span>
                    <span className="text-uppercase">{lesson.language}</span>
                  </div>
                  <Link to={`/learn/${lesson.id}`} className="btn btn-purple w-100">
                    <FaPlay /> Start Lesson
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LearnPage;
