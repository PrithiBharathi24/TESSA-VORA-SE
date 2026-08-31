const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Activity = sequelize.define('Activity', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  child_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  activity_type: {
    type: DataTypes.STRING, // 'lesson_completed', 'quiz_attempted', 'story_read', 'rhyme_played', 'ai_chat'
    allowNull: false,
  },
  activity_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  details: {
    type: DataTypes.TEXT,
  },
});

module.exports = Activity;
