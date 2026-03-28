const { validationResult } = require('express-validator');

/**
 * Run after express-validator rules on a route. Sends 400 if any rule failed.
 */
function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors: result.array({ onlyFirstError: true }).map((e) => ({
      field: e.path,
      message: e.msg,
    })),
  });
}

module.exports = validate;
