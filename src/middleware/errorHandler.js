const mongoose = require('mongoose');
const AppError = require('../utils/AppError');
const config = require('../config/env');

/**
 * Express error-handling middleware (must have 4 parameters).
 * Converts known error types into consistent JSON responses.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }

  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    message = `${field} already exists`;
  }

  if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid ${err.path || 'id'}`;
  }

  if (!(err instanceof AppError) && statusCode === 500) {
    message = config.nodeEnv === 'production' ? 'Something went wrong' : message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.nodeEnv !== 'production' && err.stack && { stack: err.stack.split('\n') }),
  });
}

module.exports = errorHandler;
