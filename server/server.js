const app = require('./app');
const config = require('./config/environment');
const { initializeDatabase } = require('./config/database');
const { seedDatabase } = require('./seeders/seed');

const PORT = config.port;

const startServer = async () => {
  console.log('🚀 Starting TESSA VORA Backend Server...');

  // Initialize DB
  const dbSuccess = await initializeDatabase();
  
  if (dbSuccess) {
    // Seed default database contents
    await seedDatabase();
  } else {
    console.warn('⚠️ Server proceeding in fallback mode (Database connection offline).');
  }

  app.listen(PORT, () => {
    console.log(`✨ TESSA VORA Backend API running on http://localhost:${PORT}`);
    console.log(`Environment: ${config.nodeEnv}`);
  });
};

startServer();
