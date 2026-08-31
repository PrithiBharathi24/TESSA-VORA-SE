const { sequelize } = require('../config/database');
const User = require('./User');
const Child = require('./Child');
const Category = require('./Category');
const Lesson = require('./Lesson');
const LessonContent = require('./LessonContent');
const Quiz = require('./Quiz');
const QuizQuestion = require('./QuizQuestion');
const QuizOption = require('./QuizOption');
const QuizAttempt = require('./QuizAttempt');
const Story = require('./Story');
const Rhyme = require('./Rhyme');
const Progress = require('./Progress');
const Activity = require('./Activity');
const Recommendation = require('./Recommendation');
const AIConversation = require('./AIConversation');
const VoiceInteraction = require('./VoiceInteraction');

// Associations
// User -> Children
User.hasMany(Child, { foreignKey: 'parent_id', onDelete: 'CASCADE' });
Child.belongsTo(User, { foreignKey: 'parent_id' });

// Child -> Progress, QuizAttempts, Activities, Conversations, Interactions, Recommendations
Child.hasMany(Progress, { foreignKey: 'child_id', onDelete: 'CASCADE' });
Progress.belongsTo(Child, { foreignKey: 'child_id' });

Child.hasMany(QuizAttempt, { foreignKey: 'child_id', onDelete: 'CASCADE' });
QuizAttempt.belongsTo(Child, { foreignKey: 'child_id' });

Child.hasMany(Activity, { foreignKey: 'child_id', onDelete: 'CASCADE' });
Activity.belongsTo(Child, { foreignKey: 'child_id' });

Child.hasMany(AIConversation, { foreignKey: 'child_id', onDelete: 'CASCADE' });
AIConversation.belongsTo(Child, { foreignKey: 'child_id' });

Child.hasMany(VoiceInteraction, { foreignKey: 'child_id', onDelete: 'CASCADE' });
VoiceInteraction.belongsTo(Child, { foreignKey: 'child_id' });

Child.hasMany(Recommendation, { foreignKey: 'child_id', onDelete: 'CASCADE' });
Recommendation.belongsTo(Child, { foreignKey: 'child_id' });

// Category -> Lessons, Quizzes
Category.hasMany(Lesson, { foreignKey: 'category_id', onDelete: 'CASCADE' });
Lesson.belongsTo(Category, { foreignKey: 'category_id' });

Category.hasMany(Quiz, { foreignKey: 'category_id', onDelete: 'CASCADE' });
Quiz.belongsTo(Category, { foreignKey: 'category_id' });

// Lesson -> LessonContents, Progress
Lesson.hasMany(LessonContent, { foreignKey: 'lesson_id', onDelete: 'CASCADE' });
LessonContent.belongsTo(Lesson, { foreignKey: 'lesson_id' });

Lesson.hasMany(Progress, { foreignKey: 'lesson_id', onDelete: 'CASCADE' });
Progress.belongsTo(Lesson, { foreignKey: 'lesson_id' });

// Quiz -> Questions, Attempts
Quiz.hasMany(QuizQuestion, { foreignKey: 'quiz_id', onDelete: 'CASCADE' });
QuizQuestion.belongsTo(Quiz, { foreignKey: 'quiz_id' });

Quiz.hasMany(QuizAttempt, { foreignKey: 'quiz_id', onDelete: 'CASCADE' });
QuizAttempt.belongsTo(Quiz, { foreignKey: 'quiz_id' });

// QuizQuestion -> Options
QuizQuestion.hasMany(QuizOption, { foreignKey: 'question_id', onDelete: 'CASCADE' });
QuizOption.belongsTo(QuizQuestion, { foreignKey: 'question_id' });

module.exports = {
  sequelize,
  User,
  Child,
  Category,
  Lesson,
  LessonContent,
  Quiz,
  QuizQuestion,
  QuizOption,
  QuizAttempt,
  Story,
  Rhyme,
  Progress,
  Activity,
  Recommendation,
  AIConversation,
  VoiceInteraction,
};
