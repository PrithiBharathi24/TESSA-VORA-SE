const aiService = require('../services/aiService');
const { AIConversation, Activity } = require('../models');

// POST /api/ai/chat
const chatWithAI = async (req, res) => {
  try {
    const { childId, message, language } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const reply = await aiService.generateResponse(message, language || 'en');

    // Save conversation log if childId is provided
    if (childId) {
      await AIConversation.create({
        child_id: childId,
        user_message: message,
        ai_reply: reply,
        language: language || 'en',
      });

      await Activity.create({
        child_id: childId,
        activity_type: 'ai_chat',
        activity_name: 'Chatted with Tessa AI',
        details: `Asked: "${message.substring(0, 40)}..."`,
      });
    }

    return res.json({
      success: true,
      reply,
    });
  } catch (err) {
    console.error('AI Chat Error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/ai/history/:childId
const getChatHistory = async (req, res) => {
  try {
    const history = await AIConversation.findAll({
      where: { child_id: req.params.childId },
      order: [['created_at', 'ASC']],
      limit: 50,
    });

    return res.json({ success: true, data: history });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  chatWithAI,
  getChatHistory,
};
