const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const config = require('../config/env');

const isDev = config.nodeEnv === 'development';

/**
 * Express error-handling middleware (four arguments).
 * All errors become: { success: false, message } (+ optional fields in development).
 */
function errorHandler(err, req, res, _next) {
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

  // TokenExpiredError extends JsonWebTokenError — check subclass first
  if (err instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = 'Token expired';
  } else if (err instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = 'Invalid token';
  }

  const isOperational = err instanceof AppError && err.isOperational;
  const isServerBug = statusCode === 500 && !isOperational;

  if (isServerBug) {
    message = isDev ? message : 'Something went wrong';
  }

  const body = {
    success: false,
    message,
  };

  if (isDev && isServerBug && err.stack) {
    body.details = err.stack.split('\n').map((line) => line.trim());
  }

  res.status(statusCode).json(body);
}

module.exports = errorHandler;
