const youtubeService = require('../services/youtubeService');
const { Rhyme, Activity } = require('../models');

// GET /api/rhymes
const getRhymes = async (req, res) => {
  try {
    const { query, category, language } = req.query;
    const rhymes = await youtubeService.getRhymes(query, category, language);
    return res.json({ success: true, data: rhymes });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/rhymes/search
const searchRhymes = async (req, res) => {
  try {
    const { q, category, language } = req.query;
    const rhymes = await youtubeService.getRhymes(q, category, language);
    return res.json({ success: true, data: rhymes });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/rhymes/:id
const getRhymeById = async (req, res) => {
  try {
    const rhyme = await Rhyme.findByPk(req.params.id);
    if (rhyme && req.query.childId) {
      await Activity.create({
        child_id: req.query.childId,
        activity_type: 'rhyme_played',
        activity_name: rhyme.title,
        details: `Played nursery rhyme: ${rhyme.title}`,
      });
    }
    return res.json({ success: true, data: rhyme || youtubeService.fallbackRhymes[0] });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getRhymes,
  searchRhymes,
  getRhymeById,
};
