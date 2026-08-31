const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
const config = require('./environment');

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: 'mysql',
  logging: config.nodeEnv === 'development' ? console.log : false,
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  define: {
    timestamps: true,
    underscored: true,
  },
});

const initializeDatabase = async () => {
  try {
    // Create database if not exists
    const connection = await mysql.createConnection({
      host: config.db.host,
      port: config.db.port,
      user: config.db.user,
      password: config.db.password,
    });
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.db.name}\`;`);
    await connection.end();
    
    // Authenticate Sequelize connection
    await sequelize.authenticate();
    console.log(`✅ MySQL Database connection established successfully to database '${config.db.name}'.`);
    
    // Sync models
    await sequelize.sync({ alter: true });
    console.log('✅ Sequelize models synchronized with database schema.');
    return true;
  } catch (error) {
    console.error('❌ Database Initialization Error:', error.message);
    console.warn('⚠️ Warning: Ensure MySQL server is running on localhost:3306 with credentials specified in .env');
    return false;
  }
};

module.exports = {
  sequelize,
  initializeDatabase,
};
