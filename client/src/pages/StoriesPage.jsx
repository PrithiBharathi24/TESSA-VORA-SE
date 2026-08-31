import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { VoiceContext } from '../context/VoiceContext';
import { FaBookReader, FaVolumeUp, FaStop, FaHeart, FaStar } from 'react-icons/fa';

const StoriesPage = () => {
  const [stories, setStories] = useState([]);
  const [activeStory, setActiveStory] = useState(null);
  const [loading, setLoading] = useState(true);

  const { speakText, stopSpeaking, isSpeaking } = useContext(VoiceContext);

  useEffect(() => {
    setLoading(true);
    api.get('/stories')
      .then((res) => {
        if (res.data.success) {
          setStories(res.data.data);
          if (res.data.data.length > 0) {
            setActiveStory(res.data.data[0]);
          }
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleReadAloud = (story) => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(`${story.title}. ${story.content}. Moral of the story: ${story.moral}`, story.language);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
          Interactive Story Book 📖
        </h2>
        <p className="text-muted mb-0">Moral and animal stories with voice read-aloud support!</p>
      </div>

      <div className="row g-4">
        {/* Story Selector List */}
        <div className="col-12 col-md-4">
          <div className="glass-card p-3">
            <h5 className="text-white fw-bold mb-3 px-2" style={{ fontFamily: 'Fredoka' }}>
              Story Library
            </h5>
            <div className="d-flex flex-column gap-2">
              {stories.map((story) => (
                <button
                  key={story.id}
                  onClick={() => {
                    stopSpeaking();
                    setActiveStory(story);
                  }}
                  className={`btn text-start p-3 rounded-3 transition-all ${
                    activeStory?.id === story.id
                      ? 'btn-purple glow-purple text-white'
                      : 'btn-outline-purple text-white opacity-75'
                  }`}
                >
                  <div className="fw-bold">{story.title}</div>
                  <div className="small opacity-75">{story.category}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Story Content Reader Panel */}
        <div className="col-12 col-md-8">
          {activeStory ? (
            <div className="glass-card p-4 glow-purple">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge bg-purple">{activeStory.category}</span>
                <button
                  onClick={() => handleReadAloud(activeStory)}
                  className={`btn rounded-pill px-3 py-2 fw-bold d-flex align-items-center gap-2 ${
                    isSpeaking ? 'btn-danger glow-mic-listening' : 'btn-purple'
                  }`}
                >
                  {isSpeaking ? <><FaStop /> Stop Reading</> : <><FaVolumeUp /> Read Aloud</>}
                </button>
              </div>

              <h2 className="text-white fw-bold mb-3" style={{ fontFamily: 'Fredoka' }}>
                {activeStory.title}
              </h2>

              {activeStory.cover_image && (
                <div className="mb-4 text-center">
                  <img
                    src={activeStory.cover_image}
                    alt={activeStory.title}
                    className="img-fluid rounded-3 border border-purple shadow"
                    style={{ maxHeight: '250px', objectFit: 'cover' }}
                  />
                </div>
              )}

              <p className="lead text-light mb-4" style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
                {activeStory.content}
              </p>

              {activeStory.moral && (
                <div className="p-3 bg-dark rounded-3 border border-warning text-warning fw-bold">
                  🌟 <strong>Moral:</strong> {activeStory.moral}
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card p-5 text-center text-muted">Select a story to read</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoriesPage;
