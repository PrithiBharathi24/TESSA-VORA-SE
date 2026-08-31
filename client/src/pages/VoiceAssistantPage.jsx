import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { VoiceContext } from '../context/VoiceContext';
import { processVoiceCommand } from '../utils/voiceCommandService';
import { FaMicrophone, FaVolumeUp, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const VoiceAssistantPage = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const { startListening, isListening, transcript, speakText, speechSupported } = useContext(VoiceContext);
  const [statusText, setStatusText] = useState(initialQuery ? `You said: "${initialQuery}"` : 'Tap to Speak');
  const [commandFeedback, setCommandFeedback] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (initialQuery) {
      handleProcessSpeech(initialQuery);
    }
  }, [initialQuery]);

  const handleMicClick = () => {
    setStatusText('Listening...');
    setCommandFeedback('');
    startListening((spokenText) => {
      if (spokenText) {
        handleProcessSpeech(spokenText);
      }
    });
  };

  const handleProcessSpeech = (spokenText) => {
    setStatusText(`You said: "${spokenText}"`);

    // Process Voice Command Intent
    const result = processVoiceCommand(spokenText);
    if (result) {
      setCommandFeedback(result.feedback);
      speakText(result.feedback);

      if (result.path) {
        setTimeout(() => {
          navigate(result.path);
        }, 1800);
      }
    }
  };

  return (
    <div className="animate-fade-in d-flex flex-column align-items-center justify-content-center py-5">
      <div className="glass-card p-5 text-center glow-purple w-100 position-relative" style={{ maxWidth: '650px', borderRadius: '30px' }}>
        <h2 className="text-white fw-bold mb-2" style={{ fontFamily: 'Fredoka' }}>
          Tessa Voice Assistant 🎤
        </h2>
        <p className="text-muted mb-4">Speak any command and Tessa will open it for you!</p>

        {/* Big Animated Mic Button */}
        <div className="my-4 position-relative d-inline-block">
          <button
            onClick={handleMicClick}
            className={`btn rounded-circle p-4 d-flex align-items-center justify-content-center mx-auto transition-all ${
              isListening ? 'btn-danger glow-mic-listening' : 'btn-purple glow-purple'
            }`}
            style={{ width: '140px', height: '140px' }}
          >
            <FaMicrophone size={60} />
          </button>
        </div>

        {/* Status indicator */}
        <h4 className="text-white fw-bold my-3" style={{ fontFamily: 'Fredoka' }}>
          {isListening ? '🎙️ Listening...' : statusText}
        </h4>

        {commandFeedback && (
          <div className="alert alert-success border-purple bg-purple text-white py-3 fs-5 fw-bold glow-purple mt-3">
            <FaCheckCircle className="me-2" /> {commandFeedback}
          </div>
        )}

        {/* Spoken Command Suggestions */}
        <div className="mt-4 p-4 bg-dark rounded-3 border border-purple text-start">
          <h6 className="text-purple fw-bold mb-2">💡 Try saying commands like:</h6>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge bg-dark border border-purple p-2">"Open rhymes"</span>
            <span className="badge bg-dark border border-purple p-2">"Play alphabet rhymes"</span>
            <span className="badge bg-dark border border-purple p-2">"Start quiz"</span>
            <span className="badge bg-dark border border-purple p-2">"Open stories"</span>
            <span className="badge bg-dark border border-purple p-2">"Open AI tutor"</span>
            <span className="badge bg-dark border border-purple p-2">"Go home"</span>
            <span className="badge bg-dark border border-purple p-2">"Paattu podu"</span>
            <span className="badge bg-dark border border-purple p-2">"Story sollu"</span>
          </div>
        </div>

        {!speechSupported && (
          <div className="alert alert-warning mt-3 small">
            <FaExclamationCircle /> Web Speech API is not supported in this browser. Please use Chrome or Edge.
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceAssistantPage;
