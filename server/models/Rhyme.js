const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Rhyme = sequelize.define('Rhyme', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  youtube_video_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  thumbnail: {
    type: DataTypes.STRING,
  },
  category: {
    type: DataTypes.STRING,
    defaultValue: 'Nursery Rhymes',
  },
  language: {
    type: DataTypes.ENUM('en', 'ta', 'bilingual'),
    defaultValue: 'en',
  },
  tags: {
    type: DataTypes.STRING,
  },
});

module.exports = Rhyme;
