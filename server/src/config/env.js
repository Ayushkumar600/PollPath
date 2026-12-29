const path = require('node:path')
const dotenv = require('dotenv')

// Load environment variables from server/.env if present
dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true })

function toPositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

function parseOrigins(rawOrigins) {
  const fallback = ['http://localhost:5173', 'http://127.0.0.1:5173']
  if (!rawOrigins || !rawOrigins.trim()) {
    return fallback
  }
  return rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

function normalizeBaseUrl(rawUrl, fallback) {
  const value = (rawUrl || fallback).trim()
  return value.replace(/\/+$/, '')
}

const env = {
  port: toPositiveInteger(process.env.PORT, 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  rateLimitWindowMs: toPositiveInteger(
    process.env.RATE_LIMIT_WINDOW_MS,
    15 * 60 * 1000, // 15 minutes
  ),
  rateLimitMax: toPositiveInteger(process.env.RATE_LIMIT_MAX, 100),
  // Local Ollama configuration (no paid API key required)
  ollamaBaseUrl: normalizeBaseUrl(process.env.OLLAMA_BASE_URL, 'http://localhost:11434'),
  ollamaModel: (process.env.OLLAMA_MODEL || 'qwen3:1.7b').trim(),
  ollamaTimeoutMs: toPositiveInteger(process.env.OLLAMA_TIMEOUT_MS, 90000),
}

module.exports = env
