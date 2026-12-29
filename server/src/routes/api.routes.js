const express = require('express')
const env = require('../config/env')
const { handleAssistantQuery } = require('../services/assistantService')
const { listOfficialSources } = require('../services/eciRetriever')

const router = express.Router()
const MAX_QUESTION_LENGTH = 2000

/**
 * GET /api
 * Basic API metadata describing available endpoints without fabricating election data.
 */
router.get('/', (req, res) => {
  res.status(200).json({
    name: 'PollPath API',
    description: 'Election Process And Timeline Assistant — Backend API',
    status: 'ok',
    endpoints: {
      health: 'GET /api/health',
      eciSources: 'GET /api/eci/sources?lang=en|hi',
      eciTopics: 'GET /api/eci/topics?lang=en|hi',
      eciInfo: 'GET /api/eci/info?topic=<topic>&lang=en|hi',
      eciSearch: 'GET /api/eci/search?q=<query>&lang=en|hi',
      assistantQuery: 'POST /api/assistant/query (grounded local AI via Ollama)',
    },
    assistantStatus: 'ollama_enabled',
    aiProvider: {
      provider: 'ollama',
      model: env.ollamaModel,
    },
    officialPortals: listOfficialSources('en').map((source) => source.url),
  })
})

/**
 * POST /api/assistant/query
 * Runs official ECI retrieval and generates a grounded answer via local Ollama.
 * Never fabricates answers when references are missing or Ollama is unavailable.
 */
router.post('/assistant/query', async (req, res, next) => {
  try {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : ''
    const lang = typeof req.body?.lang === 'string' ? req.body.lang.trim() : undefined
    const history = Array.isArray(req.body?.history) ? req.body.history : []

    if (!question) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide a non-empty "question" field in the JSON request body.',
      })
    }

    if (question.length > MAX_QUESTION_LENGTH) {
      return res.status(400).json({
        status: 'error',
        message: `Question is too long. Maximum allowed length is ${MAX_QUESTION_LENGTH} characters.`,
      })
    }

    const result = await handleAssistantQuery(question, { lang, history })

    if (result.status === 'error') {
      return res.status(result.httpStatus || 503).json({
        status: 'error',
        errorCode: result.errorCode || 'AI_SERVICE_ERROR',
        message: result.message,
        receivedQuestion: question,
        officialPortals: result.officialPortals,
        retrieval: result.retrieval,
      })
    }

    return res.status(200).json({
      status: 'ok',
      receivedQuestion: question,
      generatedByAi: result.generatedByAi,
      answerSource: result.answerSource,
      model: result.model,
      durationMs: result.durationMs ?? null,
      answer: result.answer,
      citations: result.citations,
      officialPortals: result.officialPortals,
      retrieval: result.retrieval,
    })
  } catch (err) {
    return next(err)
  }
})

module.exports = router
