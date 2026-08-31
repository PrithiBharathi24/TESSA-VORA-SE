const { Progress, QuizAttempt, Lesson, Quiz, Recommendation, Story, Rhyme } = require('../models');

/**
 * Generate smart personalized learning recommendations for a child profile
 */
const generateRecommendations = async (childId) => {
  try {
    const progressList = await Progress.findAll({ where: { child_id: childId } });
    const quizAttempts = await QuizAttempt.findAll({ where: { child_id: childId } });

    const completedLessonIds = progressList.map((p) => p.lesson_id);
    
    // Find uncompleted lessons
    const uncompletedLessons = await Lesson.findAll();
    const recommendedLessons = uncompletedLessons.filter((l) => !completedLessonIds.includes(l.id));

    // Determine low quiz score areas
    const lowScoreAttempts = quizAttempts.filter((q) => (q.score / (q.total_questions || 1)) * 100 < 70);

    const recommendations = [];

    // 1. Next lesson recommendation
    if (recommendedLessons.length > 0) {
      const nextLesson = recommendedLessons[0];
      recommendations.push({
        child_id: childId,
        item_type: 'lesson',
        item_id: nextLesson.id,
        title: nextLesson.title,
        reason: 'Ready for your next learning step! 🌟',
        priority: 1,
      });
    }

    // 2. Practice recommendation for weak quiz areas
    if (lowScoreAttempts.length > 0) {
      const quizToPractice = await Quiz.findByPk(lowScoreAttempts[0].quiz_id);
      if (quizToPractice) {
        recommendations.push({
          child_id: childId,
          item_type: 'quiz',
          item_id: quizToPractice.id,
          title: quizToPractice.title,
          reason: "Let's practice this quiz again to get 100%! 💪",
          priority: 2,
        });
      }
    }

    // 3. Recommended story
    const stories = await Story.findAll();
    if (stories.length > 0) {
      recommendations.push({
        child_id: childId,
        item_type: 'story',
        item_id: stories[0].id,
        title: stories[0].title,
        reason: 'Enjoy a fun moral story before bedtime! 📖',
        priority: 3,
      });
    }

    // Save recommendations to DB
    await Recommendation.destroy({ where: { child_id: childId } });
    for (const rec of recommendations) {
      await Recommendation.create(rec);
    }

    return recommendations;
  } catch (err) {
    console.error('Error generating recommendations:', err.message);
    return [
      {
        child_id: childId,
        item_type: 'lesson',
        item_id: 1,
        title: 'Alphabet Basics',
        reason: 'Start learning the ABCs with fun pictures! 🍎',
        priority: 1,
      },
    ];
  }
};

module.exports = {
  generateRecommendations,
};
