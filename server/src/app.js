const express = require('express')
const {
  helmetMiddleware,
  corsMiddleware,
  apiRateLimiter,
} = require('./middleware/security')
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler')
const healthRoutes = require('./routes/health.routes')
const eciRoutes = require('./routes/eci.routes')
const apiRoutes = require('./routes/api.routes')

const app = express()

// Uncomment when deploying behind a reverse proxy (e.g., Render, Railway, Nginx)
// so express-rate-limit reads the client's real IP from X-Forwarded-For.
// app.set('trust proxy', 1)

// Hide Express header for slightly cleaner security posture
app.disable('x-powered-by')

// 1. Security headers and CORS
app.use(helmetMiddleware)
app.use(corsMiddleware)

// 2. Body parsers with safe size limit
app.use(express.json({ limit: '100kb' }))
app.use(express.urlencoded({ extended: false, limit: '100kb' }))

// 3. Root status route
app.get('/', (req, res) => {
  res.status(200).json({
    service: 'PollPath Backend API',
    status: 'running',
    healthCheck: '/api/health',
  })
})

// 4. Rate-limited API routes
app.use('/api', apiRateLimiter)
app.use('/api', healthRoutes)
app.use('/api/eci', eciRoutes)
app.use('/api', apiRoutes)

// 5. 404 handler and global error handler (must stay last)
app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app
