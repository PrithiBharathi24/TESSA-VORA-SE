import React, { createContext, useState, useEffect } from 'react';

export const VoiceContext = createContext();

export function VoiceProvider({ children }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [voices, setVoices] = useState([]);

  // Load available speech synthesis voices
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }

    const updateVoices = () => {
      if ('speechSynthesis' in window) {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      }
    };

    updateVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Text-To-Speech Function with Female Voice Selection
  const speakText = (text, language = 'en') => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel(); // Stop ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92; // Clear pacing for children
    utterance.pitch = 1.25; // Friendly female pitch

    const availableVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();

    // Search for a female voice in system voices
    let selectedVoice = null;

    if (language === 'ta') {
      utterance.lang = 'ta-IN';
      selectedVoice = availableVoices.find(
        (v) => v.lang.includes('ta') && (v.name.includes('Female') || v.name.includes('Valluvar') || v.name.includes('Google'))
      ) || availableVoices.find((v) => v.lang.includes('ta'));
    } else {
      utterance.lang = 'en-US';
      // Find female voice candidates
      selectedVoice = availableVoices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.includes('Zira') ||
           v.name.includes('Samantha') ||
           v.name.includes('Victoria') ||
           v.name.includes('Karen') ||
           v.name.includes('Female') ||
           v.name.includes('Google US English') ||
           v.name.includes('Jenny') ||
           v.name.includes('Aria') ||
           v.name.includes('Susan'))
      ) || availableVoices.find((v) => v.lang.startsWith('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Speech-To-Text Function
  const startListening = (onResultCallback) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event) => {
      let currentTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(currentTranscript);
      if (event.results[0].isFinal && onResultCallback) {
        onResultCallback(currentTranscript);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <VoiceContext.Provider
      value={{
        isListening,
        transcript,
        isSpeaking,
        speechSupported,
        speakText,
        stopSpeaking,
        startListening,
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
}

export default VoiceProvider;
