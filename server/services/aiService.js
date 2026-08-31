const axios = require('axios');
const config = require('../config/environment');

/**
 * Local educational fallback chatbot for common preschool topics
 */
const getFallbackResponse = (message, language = 'en') => {
  const query = message.toLowerCase().trim();

  // Greeting
  if (query.includes('hi') || query.includes('hello') || query.includes('vanakkam') || query.includes('hey')) {
    if (language === 'ta') {
      return "வணக்கம் குட்டி நண்பா! 🌟 நான் தெஸா வோரா. இன்று நாம் என்ன படிக்கலாம்?";
    } else if (language === 'tanglish') {
      return "Vanakkam Kutty Friend! 🌟 Naan Tessa Vora. Innikku enna padikkalaam?";
    }
    return "Hello little learner! 🌟 I'm Tessa Vora. What would you like to explore today?";
  }

  // Animals
  if (query.includes('dog') || query.includes('naai')) {
    return language === 'ta'
      ? "நாய் ஒரு அன்பான செல்லப்பிராணி! 🐶 அது 'வூஃப் வூஃப்' என்று குரைக்கும்!"
      : "A dog is a friendly pet! 🐶 It says woof woof and loves to play fetch!";
  }
  if (query.includes('cat') || query.includes('poonai')) {
    return language === 'ta'
      ? "பூனை ஒரு அழகான விலங்கு! 🐱 அது 'மியாவு' என்று சத்தம் போடும்!"
      : "A cat is a cute furry animal! 🐱 It says meow and loves drinking milk!";
  }
  if (query.includes('elephant') || query.includes('yaanai')) {
    return language === 'ta'
      ? "யானை காட்டில் வாழும் மிகப்பெரிய விலங்கு! 🐘 அதற்கு நீண்ட தும்பிக்கை உண்டு!"
      : "An elephant is a giant gentle animal! 🐘 It has a long trunk and big floppy ears!";
  }
  if (query.includes('lion') || query.includes('singam')) {
    return "A lion is the king of the jungle! 🦁 It makes a loud roar!";
  }
  if (query.includes('animal')) {
    return "Animals are wonderful living things! Some live in forests like lions 🦁, and some live with us like dogs 🐶 and cats 🐱!";
  }

  // Colors
  if (query.includes('color') || query.includes('vannam') || query.includes('red') || query.includes('blue') || query.includes('yellow')) {
    return language === 'ta'
      ? "வண்ணங்கள் உலகம் முழுவதையும் அழகாக மாற்றுகின்றன! 🎨 சிவப்பு, நீலம், மஞ்சள் போன்றவை அடிப்படை வண்ணங்கள்!"
      : "Colors make our world vibrant and bright! 🎨 Red is like apples 🍎, Blue is like the sky 🌌, and Yellow is like the sun ☀️!";
  }

  // Numbers & Math
  if (query.includes('number') || query.includes('count') || query.includes('1') || query.includes('math')) {
    return "Let's count together! 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣! Counting helps us find out how many objects we have!";
  }

  // Alphabet & Reading
  if (query.includes('alphabet') || query.includes('letter') || query.includes('a b c') || query.includes('read')) {
    return "The alphabet has 26 letters from A to Z! 🔤 A is for Apple 🍎, B is for Ball ⚽, and C is for Cat 🐱!";
  }

  // Tamil learning
  if (query.includes('tamil') || query.includes('uyir ezuthu')) {
    return "தமிழ் உயிர் எழுத்துக்கள் 12! அ, ஆ, இ, ஈ, உ, ஊ, எ, ஏ, ஐ, ஒ, ஓ, ஔ! அ முதல் அம்மா! ❤️";
  }

  // Science / Nature
  if (query.includes('sun') || query.includes('sky') || query.includes('star') || query.includes('rain')) {
    return "The sun gives us light and warmth during the day! ☀️ At night, bright shining stars 🌟 and the moon 🌙 appear in the sky!";
  }

  // Good Habits
  if (query.includes('habit') || query.includes('clean') || query.includes('wash') || query.includes('food')) {
    return "Good habits keep us healthy and strong! 🥗 Wash your hands before eating, brush twice daily 🪥, and share toys with friends! 😊";
  }

  // Default response
  if (language === 'ta') {
    return `அது அருமையான கேள்வி! "${message}" பற்றி நாம் மேலும் கற்கலாம்! 🌟`;
  } else if (language === 'tanglish') {
    return `Adhu semma question! "${message}" pathi namba neraiya padikkalaam! 🚀`;
  }
  return `That is a wonderful question about "${message}"! 🌟 Every day is a new adventure to learn something fun together! What else would you like to know?`;
};

/**
 * Generate AI Chat Response
 */
const generateResponse = async (message, language = 'en') => {
  // If API key is present, try Gemini API call
  if (config.aiApiKey && config.aiApiKey.trim() !== '') {
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.aiApiKey}`,
        {
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `You are Tessa Vora, a friendly, encouraging AI tutor for a preschool child (age 3-6). Keep answers short, cheerful, educational, and easy to understand. Use emojis. User language preference: ${language}. Question: ${message}`,
                },
              ],
            },
          ],
        },
        { timeout: 8000 }
      );

      const replyText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (replyText) {
        return replyText;
      }
    } catch (err) {
      console.warn('⚠️ External AI API failed, falling back to local educational engine:', err.message);
    }
  }

  // Fallback engine
  return getFallbackResponse(message, language);
};

module.exports = {
  generateResponse,
};
