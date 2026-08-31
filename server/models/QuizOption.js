const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const QuizOption = sequelize.define('QuizOption', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  question_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  option_text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  option_image: {
    type: DataTypes.STRING,
  },
  is_correct: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = QuizOption;
