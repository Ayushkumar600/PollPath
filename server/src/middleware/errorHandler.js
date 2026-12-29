const env = require('../config/env')

/**
 * Handles requests that do not match any registered route (Express 5 safe).
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  })
}

/**
 * Centralized error handler so errors always return clean JSON responses.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Handle invalid JSON request bodies gracefully
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid JSON payload in request body.',
    })
  }

  const statusCode = err.statusCode || err.status || 500
  const message =
    statusCode >= 500 && env.isProduction
      ? 'An unexpected internal server error occurred.'
      : err.message || 'Internal Server Error'

  if (statusCode >= 500) {
    console.error(`[PollPath API Error] ${req.method} ${req.originalUrl}:`, err)
  }

  const payload = {
    status: 'error',
    message,
  }

  if (!env.isProduction && statusCode >= 500 && err.stack) {
    payload.stack = err.stack
  }

  return res.status(statusCode).json(payload)
}

module.exports = {
  notFoundHandler,
  errorHandler,
}
