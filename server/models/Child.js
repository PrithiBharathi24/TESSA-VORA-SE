const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Child = sequelize.define('Child', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  parent_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date_of_birth: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  age: {
    type: DataTypes.INTEGER,
    defaultValue: 4,
  },
  gender: {
    type: DataTypes.STRING,
    defaultValue: 'unspecified',
  },
  preferred_language: {
    type: DataTypes.ENUM('en', 'ta', 'bilingual'),
    defaultValue: 'en',
  },
  avatar: {
    type: DataTypes.STRING,
    defaultValue: 'child_avatar_1.png',
  },
  learning_level: {
    type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
    defaultValue: 'beginner',
  },
  streak_days: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  total_xp: {
    type: DataTypes.INTEGER,
    defaultValue: 100,
  },
});

module.exports = Child;
