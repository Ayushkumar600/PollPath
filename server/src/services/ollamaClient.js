/**
 * Minimal Ollama HTTP client using Node's built-in fetch (no extra dependencies).
 * Talks to a local Ollama instance via /api/tags and /api/chat.
 */

const env = require('../config/env')

class OllamaClientError extends Error {
  constructor(code, message, httpStatus = 502, cause = undefined) {
    super(message, cause ? { cause } : undefined)
    this.name = 'OllamaClientError'
    this.code = code
    this.httpStatus = httpStatus
  }
}

/**
 * Removes residual <think>...</think> blocks and lightweight markdown markers
 * so answers render cleanly as plain text inside the existing chat interface.
 */
function stripThinkingTags(text) {
  if (typeof text !== 'string') return ''
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '$1 ($2)')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .trim()
}

function createTimeoutController(timeoutMs) {
  const controller = new AbortController()
  const timerId = setTimeout(() => {
    controller.abort(new DOMException('Ollama request timed out', 'TimeoutError'))
  }, timeoutMs)

  return {
    signal: controller.signal,
    cleanup() {
      clearTimeout(timerId)
    },
  }
}

function matchesModelName(availableName, requestedModel) {
  if (!availableName || !requestedModel) return false
  if (availableName === requestedModel) return true
  if (!requestedModel.includes(':') && availableName === `${requestedModel}:latest`) {
    return true
  }
  return false
}

/**
 * Lightweight connectivity check against GET /api/tags.
 * Never throws; returns structured availability status.
 */
async function checkOllamaHealth({ timeoutMs = 2000 } = {}) {
  const { signal, cleanup } = createTimeoutController(timeoutMs)

  try {
    const response = await fetch(`${env.ollamaBaseUrl}/api/tags`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })

    if (!response.ok) {
      return {
        provider: 'ollama',
        baseUrl: env.ollamaBaseUrl,
        model: env.ollamaModel,
        reachable: false,
        modelAvailable: false,
        error: `Ollama returned HTTP ${response.status}.`,
      }
    }

    const data = await response.json().catch(() => null)
    const models = Array.isArray(data?.models) ? data.models : []
    const modelAvailable = models.some(
      (entry) =>
        matchesModelName(entry?.name, env.ollamaModel) ||
        matchesModelName(entry?.model, env.ollamaModel),
    )

    return {
      provider: 'ollama',
      baseUrl: env.ollamaBaseUrl,
      model: env.ollamaModel,
      reachable: true,
      modelAvailable,
    }
  } catch (error) {
    return {
      provider: 'ollama',
      baseUrl: env.ollamaBaseUrl,
      model: env.ollamaModel,
      reachable: false,
      modelAvailable: false,
      error:
        error?.name === 'TimeoutError'
          ? 'Ollama health check timed out.'
          : 'Ollama service is not reachable.',
    }
  } finally {
    cleanup()
  }
}

/**
 * Calls Ollama POST /api/chat with stream: false.
 * Disables thinking mode by default for qwen3 so responses are fast and direct.
 */
async function chatWithOllama({
  messages,
  model = env.ollamaModel,
  baseUrl = env.ollamaBaseUrl,
  timeoutMs = env.ollamaTimeoutMs,
  options = {},
}) {
  const { signal, cleanup } = createTimeoutController(timeoutMs)

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
        stream: false,
        think: false,
        options: {
          temperature: 0.2,
          top_p: 0.9,
          num_predict: 350,
          ...options,
        },
      }),
      signal,
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
      const detail = typeof data?.error === 'string' ? data.error : ''
      if (response.status === 404 || /model.*not found/i.test(detail)) {
        throw new OllamaClientError(
          'OLLAMA_MODEL_NOT_FOUND',
          `Model "${model}" was not found in Ollama. Run "ollama pull ${model}" and try again.`,
          503,
        )
      }
      throw new OllamaClientError(
        'OLLAMA_ERROR',
        detail || `Ollama API returned HTTP ${response.status}.`,
        502,
      )
    }

    const rawContent = data?.message?.content
    const cleanedContent = stripThinkingTags(rawContent)

    if (!cleanedContent) {
      throw new OllamaClientError(
        'OLLAMA_EMPTY_RESPONSE',
        'Ollama returned an empty response.',
        502,
      )
    }

    return {
      model: data?.model || model,
      content: cleanedContent,
      doneReason: data?.done_reason || null,
      evalCount: typeof data?.eval_count === 'number' ? data.eval_count : null,
      totalDurationMs:
        typeof data?.total_duration === 'number'
          ? Math.round(data.total_duration / 1e6)
          : null,
    }
  } catch (error) {
    if (error instanceof OllamaClientError) {
      throw error
    }

    if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
      const seconds = Math.max(1, Math.round(timeoutMs / 1000))
      throw new OllamaClientError(
        'OLLAMA_TIMEOUT',
        `Ollama timed out after ${seconds} seconds while generating a response.`,
        504,
        error,
      )
    }

    throw new OllamaClientError(
      'OLLAMA_UNAVAILABLE',
      `Could not connect to Ollama at ${baseUrl}. Make sure Ollama is running and accessible.`,
      503,
      error,
    )
  } finally {
    cleanup()
  }
}

module.exports = {
  OllamaClientError,
  stripThinkingTags,
  checkOllamaHealth,
  chatWithOllama,
}
