/**
 * Standard success envelope: { success: true, data }.
 * Use from controllers so every endpoint returns the same shape.
 */
function sendSuccess(res, statusCode, data) {
  return res.status(statusCode).json({ success: true, data });
}

module.exports = { sendSuccess };
