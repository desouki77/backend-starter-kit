const path = require('path');
const dotenv = require('dotenv');

// Load variables from .env in the project root (one level up from src/)
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/**
 * Central place for configuration so the rest of the app does not read process.env directly.
 */
const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/backend-starter',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

if (config.nodeEnv === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production');
}

module.exports = config;
