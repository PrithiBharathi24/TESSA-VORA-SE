const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const LessonContent = sequelize.define('LessonContent', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  lesson_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  step_number: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  text_content: {
    type: DataTypes.TEXT,
  },
  image_url: {
    type: DataTypes.STRING,
  },
  audio_url: {
    type: DataTypes.STRING,
  },
  interactive_question: {
    type: DataTypes.TEXT,
  },
  options: {
    type: DataTypes.JSON, // Array of option objects
  },
  correct_answer: {
    type: DataTypes.STRING,
  },
});

module.exports = LessonContent;
