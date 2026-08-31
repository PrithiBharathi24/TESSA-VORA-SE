const { Lesson, LessonContent, Category, Progress, Child, Activity } = require('../models');

// GET /api/lessons
const getLessons = async (req, res) => {
  try {
    const { category_id, language, level } = req.query;
    const where = {};
    if (category_id) where.category_id = category_id;
    if (language) where.language = language;
    if (level) where.level = level;

    const lessons = await Lesson.findAll({
      where,
      include: [{ model: Category, attributes: ['name', 'icon', 'color'] }],
    });

    return res.json({ success: true, data: lessons });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/lessons/:id
const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id, {
      include: [
        { model: Category },
        { model: LessonContent, order: [['step_number', 'ASC']] },
      ],
    });

    if (!lesson) {
      return res.status(404).json({ success: false, message: 'Lesson not found' });
    }

    return res.json({ success: true, data: lesson });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/lessons/:id/complete
const completeLesson = async (req, res) => {
  try {
    const { childId, timeSpentSeconds, score } = req.body;
    const lessonId = req.params.id;

    if (!childId) {
      return res.status(400).json({ success: false, message: 'childId is required' });
    }

    // Save or update progress
    let progress = await Progress.findOne({
      where: { child_id: childId, lesson_id: lessonId },
    });

    if (progress) {
      await progress.update({
        is_completed: true,
        score: score || progress.score,
        time_spent_seconds: progress.time_spent_seconds + (timeSpentSeconds || 60),
        attempt_number: progress.attempt_number + 1,
      });
    } else {
      progress = await Progress.create({
        child_id: childId,
        lesson_id: lessonId,
        is_completed: true,
        score: score || 100,
        time_spent_seconds: timeSpentSeconds || 60,
        attempt_number: 1,
      });
    }

    // Award XP to child
    const child = await Child.findByPk(childId);
    if (child) {
      await child.update({
        total_xp: child.total_xp + 25,
      });
    }

    // Create activity record
    const lesson = await Lesson.findByPk(lessonId);
    await Activity.create({
      child_id: childId,
      activity_type: 'lesson_completed',
      activity_name: lesson ? lesson.title : 'Lesson Completed',
      details: `Completed lesson in ${timeSpentSeconds || 60} seconds. +25 XP earned!`,
    });

    return res.json({
      success: true,
      message: 'Lesson marked as completed!',
      data: progress,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getLessons,
  getLessonById,
  completeLesson,
};
