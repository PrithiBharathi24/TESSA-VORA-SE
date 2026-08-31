const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const QuizQuestion = sequelize.define('QuizQuestion', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  quiz_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  question_text: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  question_type: {
    type: DataTypes.ENUM('multiple_choice', 'image_select', 'true_false', 'matching'),
    defaultValue: 'multiple_choice',
  },
  image_url: {
    type: DataTypes.STRING,
  },
  audio_url: {
    type: DataTypes.STRING,
  },
});

module.exports = QuizQuestion;
