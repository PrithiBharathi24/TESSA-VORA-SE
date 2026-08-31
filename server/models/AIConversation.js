const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const AIConversation = sequelize.define('AIConversation', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  child_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  user_message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  ai_reply: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  language: {
    type: DataTypes.STRING,
    defaultValue: 'en',
  },
  sentiment: {
    type: DataTypes.STRING,
    defaultValue: 'positive',
  },
});

module.exports = AIConversation;
