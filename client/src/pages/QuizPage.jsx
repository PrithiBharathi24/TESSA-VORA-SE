import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { VoiceContext } from '../context/VoiceContext';
import { ChildContext } from '../context/ChildContext';
import { FaPuzzlePiece, FaCheckCircle, FaTimesCircle, FaTrophy, FaArrowLeft, FaStar } from 'react-icons/fa';

const QuizPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userScore, setUserScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  const { speakText } = useContext(VoiceContext);
  const { activeChild } = useContext(ChildContext);

  useEffect(() => {
    setLoading(true);
    api.get('/quizzes')
      .then((res) => {
        if (res.data.success) {
          setQuizzes(res.data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleStartQuiz = async (quizId) => {
    try {
      const res = await api.get(`/quizzes/${quizId}`);
      if (res.data.success) {
        setActiveQuiz(res.data.data);
        setCurrentQuestionIndex(0);
        setSelectedOption(null);
        setUserScore(0);
        setQuizFinished(false);

        if (res.data.data.QuizQuestions && res.data.data.QuizQuestions.length > 0) {
          speakText(res.data.data.QuizQuestions[0].question_text);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectOption = (opt) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    setSelectedOption(opt);

    if (opt.is_correct) {
      setUserScore((prev) => prev + 1);
      speakText('Correct! Wonderful job!');
    } else {
      speakText('Good try! Let us keep going!');
    }
  };

  const handleNextQuestion = () => {
    const questions = activeQuiz.QuizQuestions || [];
    if (currentQuestionIndex < questions.length - 1) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      setSelectedOption(null);
      speakText(questions[nextIdx].question_text);
    } else {
      // Finish Quiz
      setQuizFinished(true);
      const totalQuestions = questions.length || 1;
      const finalScore = Math.round((userScore / totalQuestions) * 100);

      if (activeChild) {
        api.post(`/quizzes/${activeQuiz.id}/submit`, {
          childId: activeChild.id,
          score: finalScore,
          totalQuestions,
          correctAnswers: userScore,
          wrongAnswers: totalQuestions - userScore,
          timeSpentSeconds: 90,
        }).catch((err) => console.error(err));
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-card p-4 mb-4 glow-purple">
        <h2 className="text-white fw-bold mb-1" style={{ fontFamily: 'Fredoka' }}>
          Preschool Quiz Challenge 🧩
        </h2>
        <p className="text-muted mb-0">Fun questions to test your knowledge and earn XP stars!</p>
      </div>

      {!activeQuiz ? (
        /* Quiz Selection Catalog */
        <div className="row g-4">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="col-12 col-md-6 col-lg-3">
              <div className="glass-card p-4 text-center h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="display-4 mb-3">{quiz.icon || '🧩'}</div>
                  <h4 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka' }}>
                    {quiz.title}
                  </h4>
                  <p className="text-muted small mb-3">{quiz.description}</p>
                </div>
                <button className="btn btn-purple w-100" onClick={() => handleStartQuiz(quiz.id)}>
                  Start Quiz 🚀
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Active Quiz Screen */
        <div className="glass-card p-4 glow-purple" style={{ maxWidth: '750px', margin: '0 auto' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <button className="btn btn-outline-purple btn-sm" onClick={() => setActiveQuiz(null)}>
              <FaArrowLeft /> Exit Quiz
            </button>
            <span className="badge bg-purple fs-6">
              Question {currentQuestionIndex + 1} of {activeQuiz.QuizQuestions?.length || 1}
            </span>
          </div>

          {quizFinished ? (
            /* Quiz Results */
            <div className="text-center py-4">
              <div className="display-1 text-warning mb-3">🏆</div>
              <h2 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka' }}>
                Quiz Finished!
              </h2>
              <p className="lead text-light mb-3">
                You scored <strong>{userScore}</strong> out of <strong>{activeQuiz.QuizQuestions?.length}</strong>!
              </p>
              <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-purple px-4" onClick={() => handleStartQuiz(activeQuiz.id)}>
                  Try Again 🔄
                </button>
                <button className="btn btn-outline-purple px-4" onClick={() => setActiveQuiz(null)}>
                  Other Quizzes 🧩
                </button>
              </div>
            </div>
          ) : (
            /* Question Card */
            <div>
              <h3 className="text-white fw-bold mb-4" style={{ fontFamily: 'Fredoka' }}>
                {activeQuiz.QuizQuestions[currentQuestionIndex]?.question_text}
              </h3>

              <div className="d-flex flex-column gap-3 mb-4">
                {activeQuiz.QuizQuestions[currentQuestionIndex]?.QuizOptions?.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt)}
                    className={`btn text-start p-3 rounded-3 fs-5 fw-bold transition-all ${
                      selectedOption === opt
                        ? opt.is_correct
                          ? 'btn-success text-white glow-purple'
                          : 'btn-danger text-white'
                        : 'btn-outline-purple text-white'
                    }`}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <span>{opt.option_text}</span>
                      {selectedOption === opt && (
                        <span>{opt.is_correct ? <FaCheckCircle /> : <FaTimesCircle />}</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedOption && (
                <div className="text-end">
                  <button className="btn btn-purple px-4 py-2" onClick={handleNextQuestion}>
                    Next Question ➔
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizPage;
