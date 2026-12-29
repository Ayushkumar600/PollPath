const express = require('express')
const env = require('../config/env')
const { checkOllamaHealth } = require('../services/ollamaClient')

const router = express.Router()

/**
 * GET /api/health
 * Liveness check for the Express API plus non-blocking local Ollama status.
 * Always returns HTTP 200 when the Express API itself is healthy.
 */
router.get('/health', async (req, res) => {
  const ai = await checkOllamaHealth({ timeoutMs: 1500 })

  res.status(200).json({
    status: 'ok',
    service: 'pollpath-api',
    environment: env.nodeEnv,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    ai,
  })
})

module.exports = router
