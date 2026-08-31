const { Progress, QuizAttempt, Child, Lesson, Activity, AIConversation, VoiceInteraction } = require('../models');

// GET /api/progress/:childId
const getChildProgress = async (req, res) => {
  try {
    const { childId } = req.params;

    const progress = await Progress.findAll({
      where: { child_id: childId },
      include: [{ model: Lesson }],
    });

    const quizAttempts = await QuizAttempt.findAll({
      where: { child_id: childId },
      order: [['created_at', 'DESC']],
    });

    const activities = await Activity.findAll({
      where: { child_id: childId },
      order: [['created_at', 'DESC']],
      limit: 20,
    });

    return res.json({
      success: true,
      data: {
        lessonsProgress: progress,
        quizAttempts,
        recentActivities: activities,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/progress/:childId/analytics
const getAnalytics = async (req, res) => {
  try {
    const { childId } = req.params;

    const child = await Child.findByPk(childId);
    if (!child) {
      return res.status(404).json({ success: false, message: 'Child profile not found' });
    }

    const totalLessons = await Lesson.count();
    const completedProgress = await Progress.findAll({
      where: { child_id: childId, is_completed: true },
    });

    const quizAttempts = await QuizAttempt.findAll({ where: { child_id: childId } });
    const aiCount = await AIConversation.count({ where: { child_id: childId } });
    const voiceCount = await VoiceInteraction.count({ where: { child_id: childId } });

    // Calculate metrics
    const completedCount = completedProgress.length;
    const completionPercentage = Math.round((completedCount / (totalLessons || 1)) * 100);

    let avgQuizScore = 0;
    if (quizAttempts.length > 0) {
      const sumScores = quizAttempts.reduce((acc, curr) => acc + curr.score, 0);
      avgQuizScore = Math.round(sumScores / quizAttempts.length);
    }

    const totalTimeSpentSeconds = completedProgress.reduce((acc, curr) => acc + curr.time_spent_seconds, 0);
    const learningTimeMinutes = Math.round(totalTimeSpentSeconds / 60);

    // Mock weekly activity for chart rendering
    const weeklyActivity = [
      { day: 'Mon', lessons: 2, quizScore: 80, minutes: 15 },
      { day: 'Tue', lessons: 4, quizScore: 90, minutes: 25 },
      { day: 'Wed', lessons: 3, quizScore: 85, minutes: 20 },
      { day: 'Thu', lessons: 5, quizScore: 95, minutes: 30 },
      { day: 'Fri', lessons: 4, quizScore: 88, minutes: 22 },
      { day: 'Sat', lessons: 6, quizScore: 100, minutes: 35 },
      { day: 'Sun', lessons: 3, quizScore: 92, minutes: 18 },
    ];

    // Subject performance breakdown
    const subjectPerformance = [
      { subject: 'English', score: 88 },
      { subject: 'Tamil', score: 82 },
      { subject: 'General Knowledge', score: 92 },
      { subject: 'Math & Numbers', score: 85 },
    ];

    // Language usage breakdown
    const languageUsage = [
      { language: 'English', percentage: 65 },
      { language: 'Tamil', percentage: 25 },
      { language: 'Bilingual / Tanglish', percentage: 10 },
    ];

    return res.json({
      success: true,
      data: {
        child,
        totalLessons,
        completedCount,
        completionPercentage,
        avgQuizScore,
        learningTimeMinutes,
        streakDays: child.streak_days || 7,
        totalXp: child.total_xp || 120,
        aiInteractionsCount: aiCount,
        voiceInteractionsCount: voiceCount,
        weeklyActivity,
        subjectPerformance,
        languageUsage,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getChildProgress,
  getAnalytics,
};
