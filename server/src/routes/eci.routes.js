const express = require('express')
const {
  listOfficialSources,
  listTopics,
  isValidTopic,
  getEntriesByTopic,
  retrieveRelevantInfo,
  normalizeLang,
} = require('../services/eciRetriever')

const router = express.Router()

/**
 * GET /api/eci/sources?lang=en|hi
 * Returns allowlisted official Election Commission of India portals.
 */
router.get('/sources', (req, res) => {
  const lang = normalizeLang(req.query.lang)
  return res.status(200).json({
    status: 'ok',
    language: lang,
    verificationStatus: 'verified_official_portals',
    sources: listOfficialSources(lang),
  })
})

/**
 * GET /api/eci/topics?lang=en|hi
 * Lists organized election information categories.
 */
router.get('/topics', (req, res) => {
  const lang = normalizeLang(req.query.lang)
  return res.status(200).json({
    status: 'ok',
    language: lang,
    topics: listTopics(lang),
  })
})

/**
 * GET /api/eci/info?topic=forms&lang=en|hi
 * Browse curated ECI procedural references (all or filtered by topic).
 */
router.get('/info', (req, res) => {
  const lang = normalizeLang(req.query.lang)
  const topic = typeof req.query.topic === 'string' ? req.query.topic.trim() : ''

  if (topic && !isValidTopic(topic)) {
    return res.status(400).json({
      status: 'error',
      message: `Invalid topic "${topic}".`,
      validTopics: listTopics(lang).map((t) => t.id),
    })
  }

  const entries = getEntriesByTopic(topic || null, lang)
  return res.status(200).json({
    status: 'ok',
    language: lang,
    topic: topic || 'all',
    verificationStatus: 'verified_official_reference',
    disclaimer:
      lang === 'hi'
        ? 'ये सामान्य आधिकारिक प्रक्रिया संदर्भ हैं। लाइव तिथियाँ, समय-सीमाएँ और परिणाम हमेशा आधिकारिक .gov.in पोर्टलों पर सत्यापित करें।'
        : 'These are general official procedural references. Always verify live dates, deadlines, and results on official .gov.in portals.',
    count: entries.length,
    entries,
  })
})

/**
 * GET /api/eci/search?q=form+6&lang=en|hi
 * Retrieve matching verified references with source URLs and unverified warnings.
 */
router.get('/search', (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim() : ''

  if (!query) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide a non-empty query parameter "q".',
    })
  }

  const retrieval = retrieveRelevantInfo(query, {
    lang: req.query.lang,
    limit: 4,
  })

  return res.status(200).json({
    status: 'ok',
    ...retrieval,
  })
})

module.exports = router
