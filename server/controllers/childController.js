const { Child, Progress, QuizAttempt, Activity } = require('../models');

// GET /api/children
const getChildren = async (req, res) => {
  try {
    const children = await Child.findAll({ where: { parent_id: req.user.id } });
    return res.json({ success: true, data: children });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/children
const createChild = async (req, res) => {
  try {
    const { name, date_of_birth, age, gender, preferred_language, avatar, learning_level } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Child name is required' });
    }

    const child = await Child.create({
      parent_id: req.user.id,
      name,
      date_of_birth,
      age: age || 4,
      gender: gender || 'unspecified',
      preferred_language: preferred_language || 'en',
      avatar: avatar || 'child_avatar_1.png',
      learning_level: learning_level || 'beginner',
    });

    return res.status(201).json({ success: true, data: child });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/children/:id
const getChildById = async (req, res) => {
  try {
    const child = await Child.findOne({
      where: { id: req.params.id, parent_id: req.user.id },
      include: [{ model: Progress }, { model: QuizAttempt }],
    });

    if (!child) {
      return res.status(404).json({ success: false, message: 'Child profile not found' });
    }

    return res.json({ success: true, data: child });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/children/:id
const updateChild = async (req, res) => {
  try {
    const child = await Child.findOne({
      where: { id: req.params.id, parent_id: req.user.id },
    });

    if (!child) {
      return res.status(404).json({ success: false, message: 'Child profile not found' });
    }

    await child.update(req.body);
    return res.json({ success: true, data: child });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/children/:id
const deleteChild = async (req, res) => {
  try {
    const child = await Child.findOne({
      where: { id: req.params.id, parent_id: req.user.id },
    });

    if (!child) {
      return res.status(404).json({ success: false, message: 'Child profile not found' });
    }

    await child.destroy();
    return res.json({ success: true, message: 'Child profile deleted' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getChildren,
  createChild,
  getChildById,
  updateChild,
  deleteChild,
};
