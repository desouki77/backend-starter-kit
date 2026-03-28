/**
 * Operational errors: invalid login, not found, bad client input, etc.
 * The global error handler maps these to JSON with the correct HTTP status.
 *
 * @property {string} message - User-facing message (safe to show in API responses)
 * @property {number} statusCode - HTTP status (e.g. 400, 404, 401)
 * @property {boolean} isOperational - Distinguishes expected errors from programmer bugs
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
