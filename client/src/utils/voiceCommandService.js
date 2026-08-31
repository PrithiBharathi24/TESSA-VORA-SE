/**
 * Voice Command Processor for Tessa Vora
 * Analyzes spoken text and determines intent + navigation path
 */
export const processVoiceCommand = (spokenText) => {
  if (!spokenText) return null;

  const text = spokenText.toLowerCase().trim();

  // Rhymes Intents
  if (
    text.includes('open rhymes') ||
    text.includes('play rhymes') ||
    text.includes('rhymes') ||
    text.includes('paattu podu') ||
    text.includes('rhyme open pannu') ||
    text.includes('sing a song')
  ) {
    if (text.includes('tamil')) {
      return {
        intent: 'OPEN_RHYMES_TAMIL',
        path: '/rhymes?category=Tamil%20Rhymes&language=ta',
        feedback: 'Opening Tamil rhymes! 🎵',
      };
    }
    if (text.includes('alphabet') || text.includes('abc')) {
      return {
        intent: 'OPEN_RHYMES_ALPHABET',
        path: '/rhymes?category=Alphabet%20Rhymes',
        feedback: 'Opening Alphabet rhymes! 🔤',
      };
    }
    return {
      intent: 'OPEN_RHYMES',
      path: '/rhymes',
      feedback: 'Opening Nursery Rhymes! 🎵',
    };
  }

  // Learn / Lessons Intents
  if (
    text.includes('open learning') ||
    text.includes('open lessons') ||
    text.includes('learn') ||
    text.includes('padikkanum') ||
    text.includes('start learning')
  ) {
    return {
      intent: 'OPEN_LEARNING',
      path: '/learn',
      feedback: 'Let us start learning! 📚',
    };
  }

  // Quiz Intents
  if (
    text.includes('open quiz') ||
    text.includes('start quiz') ||
    text.includes('quiz') ||
    text.includes('quiz open pannu')
  ) {
    return {
      intent: 'OPEN_QUIZ',
      path: '/quiz',
      feedback: 'Opening Quiz challenge! 🧩',
    };
  }

  // Stories Intents
  if (
    text.includes('open stories') ||
    text.includes('read story') ||
    text.includes('stories') ||
    text.includes('story sollu') ||
    text.includes('kadhai sollu')
  ) {
    return {
      intent: 'OPEN_STORIES',
      path: '/stories',
      feedback: 'Opening Story time! 📖',
    };
  }

  // AI Tutor Intents
  if (
    text.includes('open ai tutor') ||
    text.includes('talk to tessa') ||
    text.includes('ai tutor') ||
    text.includes('chat with tessa') ||
    text.includes('tessa tutor')
  ) {
    return {
      intent: 'OPEN_AI_TUTOR',
      path: '/ai-tutor',
      feedback: 'Hello! Opening AI Tutor! 🤖',
    };
  }

  // Voice Assistant
  if (text.includes('voice assistant') || text.includes('voice input')) {
    return {
      intent: 'OPEN_VOICE_ASSISTANT',
      path: '/voice-assistant',
      feedback: 'Opening Voice Assistant! 🎤',
    };
  }

  // Home / Dashboard Intents
  if (
    text.includes('go home') ||
    text.includes('home page') ||
    text.includes('dashboard') ||
    text.includes('veettukku po')
  ) {
    return {
      intent: 'GO_HOME',
      path: '/child/dashboard',
      feedback: 'Going back to Child Dashboard! 🏠',
    };
  }

  // Progress Intents
  if (
    text.includes('show my progress') ||
    text.includes('my score') ||
    text.includes('progress')
  ) {
    return {
      intent: 'SHOW_PROGRESS',
      path: '/parent/progress',
      feedback: 'Opening Progress report! 📊',
    };
  }

  return {
    intent: 'UNKNOWN_COMMAND',
    path: null,
    feedback: `I heard: "${spokenText}". Ask me to open rhymes, quiz, stories, or lessons!`,
  };
};
