/**
 * PollPath API client.
 * Base URL defaults to the local Express backend on http://localhost:5000.
 * Override via VITE_API_BASE_URL in client/.env for deployed environments.
 */

const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '')

async function parseJsonSafely(response) {
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    return null
  }
  try {
    return await response.json()
  } catch {
    return null
  }
}

function createRequestSignal(externalSignal, timeoutMs) {
  const controller = new AbortController()
  const timerId = setTimeout(() => controller.abort(new DOMException('Request timed out', 'TimeoutError')), timeoutMs)

  const handleExternalAbort = () => controller.abort(externalSignal?.reason)
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason)
    } else {
      externalSignal.addEventListener('abort', handleExternalAbort, { once: true })
    }
  }

  return {
    signal: controller.signal,
    cleanup() {
      clearTimeout(timerId)
      if (externalSignal) {
        externalSignal.removeEventListener('abort', handleExternalAbort)
      }
    },
  }
}

/**
 * GET /api/health
 */
export async function checkBackendHealth(externalSignal) {
  const { signal, cleanup } = createRequestSignal(externalSignal, 8000)

  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })

    const data = await parseJsonSafely(response)

    if (!response.ok || data?.status !== 'ok') {
      return {
        ok: false,
        errorType: 'api',
        status: response.status,
        message: data?.message || `Health check returned HTTP ${response.status}.`,
      }
    }

    return {
      ok: true,
      status: response.status,
      data,
    }
  } catch (error) {
    if (externalSignal?.aborted) {
      return { ok: false, aborted: true, errorType: 'aborted' }
    }
    return {
      ok: false,
      errorType: 'network',
      message:
        error?.name === 'TimeoutError'
          ? 'Health check timed out.'
          : 'Could not reach the backend server.',
    }
  } finally {
    cleanup()
  }
}

/**
 * POST /api/assistant/query
 * Sends { question: string, lang: 'en' | 'hi', history?: Array } and reports real backend status + grounded AI answer.
 */
export async function queryAssistant(question, lang = 'en', history = [], externalSignal) {
  const { signal, cleanup } = createRequestSignal(externalSignal, 95000)

  try {
    const response = await fetch(`${API_BASE_URL}/api/assistant/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ question, lang, history }),
      signal,
    })

    const data = await parseJsonSafely(response)

    // Backward-compatible handling if backend signals 501 Not Implemented
    if (response.status === 501) {
      return {
        ok: false,
        errorType: 'not_implemented',
        status: 501,
        message: data?.message || 'Live AI backend integration is not configured yet.',
        officialPortals: Array.isArray(data?.officialPortals) ? data.officialPortals : [],
        retrieval: data?.retrieval || null,
      }
    }

    if (!response.ok) {
      return {
        ok: false,
        errorType: 'api',
        status: response.status,
        errorCode: data?.errorCode || null,
        message: data?.message || `Request failed with HTTP ${response.status}.`,
        officialPortals: Array.isArray(data?.officialPortals) ? data.officialPortals : [],
        retrieval: data?.retrieval || null,
      }
    }

    return {
      ok: true,
      status: response.status,
      data,
    }
  } catch (error) {
    if (externalSignal?.aborted) {
      return { ok: false, aborted: true, errorType: 'aborted' }
    }
    return {
      ok: false,
      errorType: 'network',
      message:
        error?.name === 'TimeoutError'
          ? 'The request timed out while waiting for the backend.'
          : 'Unable to reach the backend server.',
    }
  } finally {
    cleanup()
  }
}

/**
 * GET /api/eci/search?q=<query>&lang=<en|hi>
 * Direct official ECI reference retrieval helper (reusable by future UI/AI workflows).
 */
export async function searchEciInfo(query, lang = 'en', externalSignal) {
  const { signal, cleanup } = createRequestSignal(externalSignal, 10000)
  const params = new URLSearchParams({ q: query, lang })

  try {
    const response = await fetch(`${API_BASE_URL}/api/eci/search?${params.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })
    const data = await parseJsonSafely(response)

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        message: data?.message || `ECI search failed with HTTP ${response.status}.`,
      }
    }

    return { ok: true, status: response.status, data }
  } catch (error) {
    if (externalSignal?.aborted) {
      return { ok: false, aborted: true }
    }
    return {
      ok: false,
      message:
        error?.name === 'TimeoutError'
          ? 'ECI search timed out.'
          : 'Unable to reach the backend server.',
    }
  } finally {
    cleanup()
  }
}
