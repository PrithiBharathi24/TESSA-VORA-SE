const { Quiz, QuizQuestion, QuizOption, QuizAttempt, Child, Activity } = require('../models');

// GET /api/quizzes
const getQuizzes = async (req, res) => {
  try {
    const { category_id, difficulty, language } = req.query;
    const where = {};
    if (category_id) where.category_id = category_id;
    if (difficulty) where.difficulty = difficulty;
    if (language) where.language = language;

    const quizzes = await Quiz.findAll({ where });
    return res.json({ success: true, data: quizzes });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/quizzes/:id
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findByPk(req.params.id, {
      include: [
        {
          model: QuizQuestion,
          include: [{ model: QuizOption }],
        },
      ],
    });

    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    return res.json({ success: true, data: quiz });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/quizzes/:id/submit
const submitQuizAttempt = async (req, res) => {
  try {
    const { childId, score, totalQuestions, correctAnswers, wrongAnswers, timeSpentSeconds } = req.body;
    const quizId = req.params.id;

    if (!childId) {
      return res.status(400).json({ success: false, message: 'childId is required' });
    }

    const attempt = await QuizAttempt.create({
      child_id: childId,
      quiz_id: quizId,
      score: score || 0,
      total_questions: totalQuestions || 0,
      correct_answers: correctAnswers || 0,
      wrong_answers: wrongAnswers || 0,
      time_spent_seconds: timeSpentSeconds || 60,
    });

    // Award XP proportional to score
    const child = await Child.findByPk(childId);
    if (child) {
      const xpEarned = Math.round((correctAnswers || 0) * 10);
      await child.update({
        total_xp: child.total_xp + xpEarned,
      });
    }

    const quiz = await Quiz.findByPk(quizId);
    await Activity.create({
      child_id: childId,
      activity_type: 'quiz_attempted',
      activity_name: quiz ? quiz.title : 'Quiz Attempted',
      details: `Scored ${score}% (${correctAnswers}/${totalQuestions} correct)`,
    });

    return res.status(201).json({
      success: true,
      message: 'Quiz attempt saved!',
      data: attempt,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getQuizzes,
  getQuizById,
  submitQuizAttempt,
};
