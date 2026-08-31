const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Recommendation = sequelize.define('Recommendation', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  child_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  item_type: {
    type: DataTypes.ENUM('lesson', 'quiz', 'story', 'rhyme'),
    allowNull: false,
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
  },
  reason: {
    type: DataTypes.STRING,
  },
  priority: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
});

module.exports = Recommendation;
