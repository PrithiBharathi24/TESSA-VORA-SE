import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { FaSearch, FaPlay, FaMusic, FaTimes } from 'react-icons/fa';

const RhymesPage = () => {
  const [searchParams] = useSearchParams();
  const [rhymes, setRhymes] = useState([]);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [activeVideo, setActiveVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRhymes = () => {
    setLoading(true);
    const categoryParam = selectedCategory !== 'all' ? selectedCategory : '';
    api.get(`/rhymes?query=${encodeURIComponent(query)}&category=${encodeURIComponent(categoryParam)}`)
      .then((res) => {
        if (res.data.success) {
          setRhymes(res.data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRhymes();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchRhymes();
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <div className="row align-items-center">
          <div className="col-12 col-md-7">
            <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
              Nursery Rhymes & Songs 🎵
            </h2>
            <p className="text-muted mb-0">Watch and learn with safe educational YouTube rhymes!</p>
          </div>
          <div className="col-12 col-md-5 mt-3 mt-md-0">
            <form onSubmit={handleSearchSubmit} className="input-group">
              <input
                type="text"
                className="form-control bg-dark border-purple text-white"
                placeholder="Search rhymes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-purple">
                <FaSearch />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Categories Filter Pills */}
      <div className="d-flex gap-2 overflow-auto pb-3 mb-4">
        {['all', 'Nursery Rhymes', 'Tamil Rhymes', 'Alphabet Rhymes', 'Number Rhymes', 'Animal Songs'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`btn rounded-pill px-3.5 py-2 text-nowrap fw-bold ${
              selectedCategory === cat ? 'btn-purple glow-purple' : 'btn-outline-purple'
            }`}
          >
            {cat === 'all' ? '🌟 All Rhymes' : cat}
          </button>
        ))}
      </div>

      {/* Rhymes Cards Grid */}
      {loading ? (
        <div className="text-center py-5 text-muted">Loading YouTube rhymes...</div>
      ) : (
        <div className="row g-4">
          {rhymes.map((rhyme) => (
            <div key={rhyme.id} className="col-12 col-md-6 col-lg-3">
              <div className="glass-card h-100 overflow-hidden d-flex flex-column justify-content-between">
                <div>
                  <div className="position-relative">
                    <img
                      src={rhyme.thumbnail || `https://img.youtube.com/vi/${rhyme.youtube_video_id}/hqdefault.jpg`}
                      alt={rhyme.title}
                      className="w-100"
                      style={{ height: '160px', objectFit: 'cover' }}
                    />
                    <button
                      onClick={() => setActiveVideo(rhyme)}
                      className="btn btn-purple rounded-circle position-absolute top-50 start-50 translate-middle p-3 glow-purple"
                      style={{ width: '55px', height: '55px' }}
                    >
                      <FaPlay size={20} />
                    </button>
                  </div>
                  <div className="p-3">
                    <span className="badge bg-purple small mb-2">{rhyme.category}</span>
                    <h5 className="text-white fw-bold mb-0" style={{ fontFamily: 'Fredoka' }}>
                      {rhyme.title}
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* YouTube Modal Player */}
      {activeVideo && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.85)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content glass-card p-0 overflow-hidden border border-purple">
              <div className="modal-header border-secondary p-3 d-flex justify-content-between align-items-center">
                <h5 className="modal-title text-white fw-bold" style={{ fontFamily: 'Fredoka' }}>
                  🎵 {activeVideo.title}
                </h5>
                <button className="btn btn-outline-purple btn-sm" onClick={() => setActiveVideo(null)}>
                  <FaTimes />
                </button>
              </div>
              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo.youtube_video_id}?autoplay=1`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RhymesPage;
