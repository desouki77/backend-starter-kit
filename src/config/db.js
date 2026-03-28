const mongoose = require('mongoose');
const config = require('./env');

/**
 * Connects to MongoDB once at startup. Call this from server.js before listening.
 */
async function connectDatabase() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(config.mongoUri, {
    // Fail fast instead of hanging when MongoDB is not running
    serverSelectionTimeoutMS: 5000,
  });
  console.log('Connected to MongoDB');
  return mongoose.connection;
}

module.exports = { connectDatabase };
