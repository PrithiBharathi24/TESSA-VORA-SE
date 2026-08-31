const { Story, Activity } = require('../models');

// GET /api/stories
const getStories = async (req, res) => {
  try {
    const { category, language } = req.query;
    const where = {};
    if (category) where.category = category;
    if (language) where.language = language;

    const stories = await Story.findAll({ where });
    return res.json({ success: true, data: stories });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/stories/:id
const getStoryById = async (req, res) => {
  try {
    const story = await Story.findByPk(req.params.id);
    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found' });
    }

    if (req.query.childId) {
      await Activity.create({
        child_id: req.query.childId,
        activity_type: 'story_read',
        activity_name: story.title,
        details: `Read story: ${story.title} (${story.category})`,
      });
    }

    return res.json({ success: true, data: story });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getStories,
  getStoryById,
};
