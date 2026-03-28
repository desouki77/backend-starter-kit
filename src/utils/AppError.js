/**
 * Operational errors we throw on purpose (bad input, auth failures, etc.).
 * The global error handler turns these into JSON responses with the right status code.
 */
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
