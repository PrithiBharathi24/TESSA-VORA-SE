import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { VoiceContext } from '../context/VoiceContext';
import { ChildContext } from '../context/ChildContext';
import { FaVolumeUp, FaArrowRight, FaArrowLeft, FaCheck, FaTimes, FaStar } from 'react-icons/fa';

const LessonViewerPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { speakText } = useContext(VoiceContext);
  const { activeChild } = useContext(ChildContext);

  const [lesson, setLesson] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/lessons/${lessonId}`)
      .then((res) => {
        if (res.data.success) {
          setLesson(res.data.data);
          if (res.data.data.LessonContents && res.data.data.LessonContents.length > 0) {
            speakText(res.data.data.LessonContents[0].text_content, res.data.data.language);
          }
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [lessonId]);

  if (loading || !lesson) {
    return <div className="text-center py-5 text-white">Loading lesson...</div>;
  }

  const steps = lesson.LessonContents || [];
  const currentStep = steps[currentStepIndex] || {
    title: lesson.title,
    text_content: lesson.description,
    interactive_question: 'Great job reviewing this lesson!',
    options: ['Complete Lesson 🎉'],
    correct_answer: 'Complete Lesson 🎉',
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    if (option === currentStep.correct_answer) {
      setFeedback({ type: 'success', text: '🎉 Great job! That is correct!' });
      speakText('Great job! That is correct!');
    } else {
      setFeedback({ type: 'error', text: 'Almost! Try again 😊' });
      speakText('Almost! Try again');
    }
  };

  const handleNextStep = () => {
    setSelectedOption(null);
    setFeedback(null);

    if (currentStepIndex < steps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      speakText(steps[nextIdx].text_content, lesson.language);
    } else {
      // Complete lesson
      setCompleted(true);
      if (activeChild) {
        api.post(`/lessons/${lessonId}/complete`, {
          childId: activeChild.id,
          timeSpentSeconds: 120,
          score: 100,
        }).catch((err) => console.error(err));
      }
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* Lesson Header */}
      <div className="glass-card p-3 mb-4 d-flex justify-content-between align-items-center">
        <div>
          <span className="badge bg-purple mb-1">Lesson {currentStepIndex + 1} of {steps.length || 1}</span>
          <h3 className="text-white fw-bold mb-0" style={{ fontFamily: 'Fredoka' }}>{lesson.title}</h3>
        </div>
        <button className="btn btn-outline-purple btn-sm" onClick={() => navigate('/learn')}>
          <FaArrowLeft /> Back to Lessons
        </button>
      </div>

      {completed ? (
        /* Completion Screen */
        <div className="glass-card p-5 text-center glow-purple">
          <div className="display-1 text-warning mb-3">🎉</div>
          <h2 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka' }}>
            Lesson Completed!
          </h2>
          <p className="lead text-muted mb-4">
            Awesome effort! You earned <strong>+25 XP Stars</strong>! ⭐
          </p>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-purple px-4 py-2" onClick={() => navigate('/learn')}>
              More Lessons 📚
            </button>
            <button className="btn btn-outline-purple px-4 py-2" onClick={() => navigate('/quiz')}>
              Take Quiz 🧩
            </button>
          </div>
        </div>
      ) : (
        /* Step Card */
        <div className="glass-card p-4 glow-purple">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="text-white fw-bold mb-0" style={{ fontFamily: 'Fredoka' }}>
              {currentStep.title}
            </h4>
            <button
              className="btn btn-purple btn-sm rounded-circle p-2"
              onClick={() => speakText(currentStep.text_content, lesson.language)}
              title="Listen text aloud"
            >
              <FaVolumeUp size={18} />
            </button>
          </div>

          <p className="lead text-light mb-4" style={{ fontSize: '1.25rem' }}>
            {currentStep.text_content}
          </p>

          {currentStep.image_url && (
            <div className="text-center mb-4">
              <img
                src={currentStep.image_url}
                alt="Lesson visual"
                className="img-fluid rounded-3 border border-purple shadow"
                style={{ maxHeight: '240px', objectFit: 'cover' }}
              />
            </div>
          )}

          {/* Interactive Question */}
          {currentStep.interactive_question && (
            <div className="p-4 bg-dark rounded-3 border border-purple mb-4">
              <h5 className="text-white fw-bold mb-3">❓ {currentStep.interactive_question}</h5>
              <div className="d-flex flex-wrap gap-3">
                {currentStep.options?.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(opt)}
                    className={`btn px-4 py-2.5 rounded-pill fs-5 fw-bold ${
                      selectedOption === opt
                        ? opt === currentStep.correct_answer
                          ? 'btn-success glow-purple'
                          : 'btn-danger'
                        : 'btn-outline-purple text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {feedback && (
                <div className={`mt-3 alert py-2 fw-bold ${feedback.type === 'success' ? 'alert-success' : 'alert-warning'}`}>
                  {feedback.text}
                </div>
              )}
            </div>
          )}

          {/* Controls */}
          <div className="d-flex justify-content-between align-items-center mt-4">
            <button
              className="btn btn-outline-purple"
              onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
              disabled={currentStepIndex === 0}
            >
              <FaArrowLeft /> Previous
            </button>

            <button className="btn btn-purple px-4 py-2" onClick={handleNextStep}>
              {currentStepIndex < steps.length - 1 ? (
                <>Next Step <FaArrowRight /></>
              ) : (
                <>Finish Lesson 🎉</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonViewerPage;
