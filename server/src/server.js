const app = require('./app')
const env = require('./config/env')

const server = app.listen(env.port, () => {
  console.log(`PollPath API listening on http://localhost:${env.port} (${env.nodeEnv})`)
  console.log(`Health check: http://localhost:${env.port}/api/health`)
})

// Graceful shutdown for clean restarts and container stops
function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing PollPath API server...`)
  server.close(() => {
    console.log('Server closed cleanly.')
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

process.on('unhandledRejection', (reason) => {
  console.error('[PollPath API] Unhandled Promise Rejection:', reason)
})

process.on('uncaughtException', (err) => {
  console.error('[PollPath API] Uncaught Exception:', err)
  process.exit(1)
})
