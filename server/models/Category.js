const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  icon: {
    type: DataTypes.STRING,
    defaultValue: '📚',
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: '#6C5CE7',
  },
  language: {
    type: DataTypes.ENUM('en', 'ta', 'all'),
    defaultValue: 'all',
  },
});

module.exports = Category;
