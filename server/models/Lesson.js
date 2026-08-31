const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Lesson = sequelize.define('Lesson', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  level: {
    type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
    defaultValue: 'beginner',
  },
  language: {
    type: DataTypes.ENUM('en', 'ta', 'bilingual'),
    defaultValue: 'en',
  },
  icon: {
    type: DataTypes.STRING,
    defaultValue: '🎨',
  },
  thumbnail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  duration_minutes: {
    type: DataTypes.INTEGER,
    defaultValue: 5,
  },
});

module.exports = Lesson;
