const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const VoiceInteraction = sequelize.define('VoiceInteraction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  child_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  spoken_text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  detected_intent: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  response_action: {
    type: DataTypes.STRING,
  },
});

module.exports = VoiceInteraction;
