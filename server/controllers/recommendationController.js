const recommendationService = require('../services/recommendationService');

// GET /api/recommendations/:childId
const getRecommendations = async (req, res) => {
  try {
    const { childId } = req.params;
    const recommendations = await recommendationService.generateRecommendations(childId);
    return res.json({ success: true, data: recommendations });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getRecommendations,
};
