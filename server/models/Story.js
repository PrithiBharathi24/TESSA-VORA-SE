const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Story = sequelize.define('Story', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cover_image: {
    type: DataTypes.STRING,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: 'Moral Stories',
  },
  language: {
    type: DataTypes.ENUM('en', 'ta', 'bilingual'),
    defaultValue: 'en',
  },
  moral: {
    type: DataTypes.STRING,
  },
  audio_url: {
    type: DataTypes.STRING,
  },
});

module.exports = Story;
