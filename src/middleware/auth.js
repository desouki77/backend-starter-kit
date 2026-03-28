const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const config = require('../config/env');

/**
 * Authorization: Bearer <token>. Verifies JWT and attaches req.user.
 * Missing header → AppError. JWT problems → passed to global handler (JsonWebTokenError / TokenExpiredError).
 */
async function protect(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new AppError('Not authorized. Send Authorization: Bearer <token>', 401);
    }

    const token = header.slice(7);
    const decoded = jwt.verify(token, config.jwtSecret);

    const user = await User.findById(decoded.sub);
    if (!user) {
      throw new AppError('User no longer exists', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { protect };
