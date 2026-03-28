const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const config = require('../config/env');
const { sendSuccess } = require('../utils/apiResponse');

function signToken(userId) {
  return jwt.sign({ sub: userId.toString() }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

/**
 * POST /api/auth/register
 */
async function register(req, res) {
  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password });
  const token = signToken(user._id);

  sendSuccess(res, 201, {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
}

/**
 * POST /api/auth/login
 */
async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const match = await user.comparePassword(password);
  if (!match) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken(user._id);
  sendSuccess(res, 200, {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
}

module.exports = { register, login };
