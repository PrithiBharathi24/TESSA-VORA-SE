import React, { useState, useContext, useEffect, useRef } from 'react';
import api from '../services/api';
import { VoiceContext } from '../context/VoiceContext';
import { ChildContext } from '../context/ChildContext';
import { LanguageContext } from '../context/LanguageContext';
import { FaPaperPlane, FaMicrophone, FaVolumeUp, FaTrash, FaGlobe } from 'react-icons/fa';

const AITutorPage = () => {
  const { activeChild } = useContext(ChildContext);
  const { lang, setLang } = useContext(LanguageContext);
  const { startListening, speakText, isListening } = useContext(VoiceContext);

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hi there! I'm Tessa, your AI learning buddy! 🤖 Ask me anything about animals, colors, letters, or numbers!",
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    setInputText('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const res = await api.post('/ai/chat', {
        childId: activeChild ? activeChild.id : null,
        message: userMsg,
        language: lang,
      });

      if (res.data.success) {
        const reply = res.data.reply;
        setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
        // Automatically speak AI reply
        speakText(reply, lang);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Oops! I had a tiny glitch, but I am still here to learn with you! 🌟' },
      ]);
    }
    setIsTyping(false);
  };

  const handleVoiceInput = () => {
    startListening((spokenText) => {
      if (spokenText) {
        setInputText(spokenText);
      }
    });
  };

  return (
    <div className="animate-fade-in d-flex flex-column h-100" style={{ minHeight: '75vh' }}>
      {/* Header */}
      <div className="glass-card p-3 mb-3 d-flex justify-content-between align-items-center glow-purple">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center text-white glow-purple"
            style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg, #7C5CFC 0%, #A55EEA 100%)',
              fontSize: '1.8rem',
            }}
          >
            🤖
          </div>
          <div>
            <h4 className="text-white fw-bold mb-0" style={{ fontFamily: 'Fredoka' }}>
              Tessa AI Tutor
            </h4>
            <span className="small text-muted">Your friendly learning companion</span>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          {/* Language selector */}
          <select
            className="form-select form-select-sm bg-dark border-purple text-white w-auto"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">🇬🇧 English</option>
            <option value="ta">🇮🇳 தமிழ்</option>
            <option value="tanglish">💬 Tanglish</option>
          </select>

          <button
            className="btn btn-outline-purple btn-sm"
            onClick={() =>
              setMessages([
                {
                  sender: 'ai',
                  text: "Chat cleared! What shall we learn next? 🌟",
                },
              ])
            }
            title="Clear Chat"
          >
            <FaTrash />
          </button>
        </div>
      </div>

      {/* Chat Conversation Area */}
      <div
        className="glass-card p-4 flex-grow-1 overflow-auto mb-3 d-flex flex-column gap-3"
        style={{ maxHeight: '55vh', minHeight: '350px' }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`d-flex align-items-end gap-2.5 ${
              msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div
                className="rounded-circle d-flex align-items-center justify-content-center text-white me-1 flex-shrink-0"
                style={{
                  width: '38px',
                  height: '38px',
                  background: 'linear-gradient(135deg, #7C5CFC 0%, #A55EEA 100%)',
                  fontSize: '1.2rem',
                }}
              >
                🤖
              </div>
            )}

            <div
              className={`p-3 rounded-4 position-relative ${
                msg.sender === 'user'
                  ? 'bg-purple text-white shadow'
                  : 'bg-dark text-light border border-purple'
              }`}
              style={{
                maxWidth: '75%',
                borderRadius:
                  msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                fontSize: '1.05rem',
              }}
            >
              <div>{msg.text}</div>
              {msg.sender === 'ai' && (
                <button
                  className="btn btn-link text-purple p-0 ms-2 text-decoration-none"
                  onClick={() => speakText(msg.text, lang)}
                  title="Listen aloud"
                >
                  <FaVolumeUp size={14} />
                </button>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="d-flex align-items-center gap-2 text-muted small">
            <span className="spinner-grow spinner-grow-sm text-purple"></span>
            Tessa is thinking...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Chat Input Form */}
      <form onSubmit={handleSendMessage} className="glass-card p-2 d-flex align-items-center gap-2">
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`btn rounded-circle p-2.5 d-flex align-items-center justify-content-center ${
            isListening ? 'btn-danger glow-mic-listening' : 'btn-outline-purple text-white'
          }`}
          title="Speak Question"
        >
          <FaMicrophone size={18} />
        </button>

        <input
          type="text"
          className="form-control bg-transparent border-0 text-white shadow-none"
          placeholder={isListening ? 'Listening...' : 'Type your question (e.g. What is a cat?)...'}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <button type="submit" className="btn btn-purple rounded-circle p-2.5">
          <FaPaperPlane size={18} />
        </button>
      </form>
    </div>
  );
};

export default AITutorPage;
