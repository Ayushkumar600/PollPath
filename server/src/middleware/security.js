const cors = require('cors')
const helmet = require('helmet')
const { rateLimit } = require('express-rate-limit')
const env = require('../config/env')

// Security HTTP headers (Helmet)
const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
})

// CORS allowlist for the separate React + Vite frontend
const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow non-browser requests (e.g., curl, health checks, Postman)
    if (!origin) {
      return callback(null, true)
    }

    if (env.corsOrigins.includes(origin)) {
      return callback(null, true)
    }

    const corsError = new Error(`Origin ${origin} is not allowed by CORS policy.`)
    corsError.statusCode = 403
    return callback(corsError)
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
})

// Basic rate limiting for API routes to prevent abuse
const apiRateLimiter = rateLimit({
  windowMs: env.rateLimitWindowMs,
  limit: env.rateLimitMax,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many requests from this IP. Please try again later.',
  },
})

module.exports = {
  helmetMiddleware,
  corsMiddleware,
  apiRateLimiter,
}
