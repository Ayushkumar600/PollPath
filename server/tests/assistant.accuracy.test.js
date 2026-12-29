const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const app = require('../src/app')
const { retrieveRelevantInfo, buildRetrievalContext } = require('../src/services/eciRetriever')
const { validateGroundedAnswer } = require('../src/services/assistantService')
const { stripThinkingTags } = require('../src/services/ollamaClient')

function startTestServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const address = server.address()
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${address.port}`,
      })
    })
  })
}

async function callJson(baseUrl, path, options) {
  const response = await fetch(`${baseUrl}${path}`, options)
  const data = await response.json()
  return { status: response.status, data }
}

describe('PollPath Retrieval & Grounding Guardrails', () => {
  it('retrieves Form 6 accurately in English with official citation URL', () => {
    const res = buildRetrievalContext('What is Form 6?', { lang: 'en' })
    assert.equal(res.verificationStatus, 'verified_reference_found')
    assert.ok(res.verifiedMatches.some((item) => item.id === 'form-6'))
    assert.ok(res.citations.every((c) => c.url === 'https://voters.eci.gov.in/'))
  })

  it('retrieves Form 8 accurately in Hindi with natural verified reference', () => {
    const res = buildRetrievalContext('फॉर्म 8 किस काम आता है?', { lang: 'hi' })
    assert.equal(res.verificationStatus, 'verified_reference_found')
    assert.equal(res.language, 'hi')
    assert.ok(res.verifiedMatches.some((item) => item.id === 'form-8'))
    assert.match(res.verifiedMatches[0].summary, /पता स्थानांतरण/)
  })

  it('retrieves Hindi new voter registration cleanly for natural Hindi phrasing', () => {
    const res = buildRetrievalContext('भारत में नए मतदाता के रूप में पंजीकरण कैसे करें?', { lang: 'hi' })
    assert.equal(res.verificationStatus, 'verified_reference_found')
    assert.ok(res.verifiedMatches.some((item) => item.id === 'reg-eligibility'))
    assert.ok(res.verifiedMatches.some((item) => item.id === 'form-6'))
  })

  it('does not cross-match forms when Hindi "अंतर" is about non-form topics', () => {
    const res = retrieveRelevantInfo('EVM और VVPAT में अंतर क्या है?', { lang: 'hi' })
    assert.ok(res.verifiedMatches.some((item) => item.id === 'polling-day-evm-vvpat'))
    assert.ok(!res.verifiedMatches.some((item) => item.topic === 'forms'))
  })

  it('returns unverified with zero matches for unrelated questions', () => {
    const res = retrieveRelevantInfo('What is the capital of France?', { lang: 'en' })
    assert.equal(res.verificationStatus, 'unverified')
    assert.equal(res.verifiedCount, 0)
    assert.equal(res.containsUnverifiedOrLiveQuery, true)
    assert.ok(res.unverifiedNotice)
  })

  it('flags unsupported procedural details (fees, helpline, Aadhaar, processing days, Form 9)', () => {
    const cases = [
      ['What is the fee for Form 6?', 'fees'],
      ['What is the helpline number for Form 8?', 'helpline'],
      ['How many days does Form 6 approval take?', 'processing_time'],
      ['Is Aadhaar card mandatory for Form 6?', 'specific_documents'],
      ['What is Form 9 used for?', 'unlisted_form'],
      ['फॉर्म 6 के लिए कितने रुपये शुल्क लगता है?', 'fees'],
      ['फॉर्म 8 के लिए आधार कार्ड जरूरी है क्या?', 'specific_documents'],
    ]

    for (const [query, expectedCategory] of cases) {
      const res = retrieveRelevantInfo(query)
      assert.ok(
        res.unsupportedDetails.some((item) => item.category === expectedCategory),
        `Expected "${expectedCategory}" to be flagged for query: ${query}`,
      )
      assert.equal(res.containsUnverifiedOrLiveQuery, true)
    }
  })
})

describe('validateGroundedAnswer & Output Cleanup', () => {
  const sampleContext = [
    '[Source 1: Form 6 — New Elector Registration | https://voters.eci.gov.in/]',
    'Form 6 is used by eligible Indian citizens applying for registration as a new elector.',
    '- Keep a recent passport-size photograph plus valid proof of age and ordinary residence ready.',
  ].join('\n')

  it('accepts clean grounded English answers', () => {
    const result = validateGroundedAnswer({
      answer: 'Form 6 is used to apply as a new elector. Keep a recent passport-size photograph ready.',
      contextForModel: sampleContext,
      language: 'en',
      doneReason: 'stop',
    })
    assert.deepEqual(result, { valid: true })
  })

  it('rejects truncated outputs', () => {
    const result = validateGroundedAnswer({
      answer: 'Form 6 is used for',
      contextForModel: sampleContext,
      language: 'en',
      doneReason: 'length',
    })
    assert.equal(result.valid, false)
    assert.equal(result.reason, 'truncated_output')
  })

  it('rejects invented document names, phones, fees, reference IDs, forms, and non-official URLs', () => {
    const badAnswers = [
      ['Upload your Aadhaar card.', 'ungrounded_document'],
      ['Call 1950 for assistance.', 'ungrounded_phone'],
      ['Pay ₹50 as the application fee.', 'ungrounded_currency'],
      ['Example tracking ID: REF123456.', 'ungrounded_reference_id'],
      ['Submit Form 9 instead.', 'ungrounded_form'],
      ['Visit https://fake-eci.example/apply for forms.', 'non_official_url'],
      ['फॉर्म 6 के लिए 中文 पढ़ें।', 'unexpected_script_mixing'],
    ]

    for (const [answer, expectedPrefix] of badAnswers) {
      const result = validateGroundedAnswer({
        answer,
        contextForModel: sampleContext,
        language: answer.includes('फॉर्म') ? 'hi' : 'en',
        doneReason: 'stop',
      })
      assert.equal(result.valid, false, `Expected failure for: ${answer}`)
      assert.ok(
        result.reason.startsWith(expectedPrefix),
        `Expected reason starting with "${expectedPrefix}", got "${result.reason}"`,
      )
    }
  })

  it('rejects English-only output when Hindi was requested', () => {
    const result = validateGroundedAnswer({
      answer: 'Form 6 is for new voter registration.',
      contextForModel: sampleContext,
      language: 'hi',
      doneReason: 'stop',
    })
    assert.equal(result.valid, false)
    assert.equal(result.reason, 'missing_hindi_output')
  })

  it('cleans stray unmatched markdown markers and thinking blocks', () => {
    const cleaned = stripThinkingTags(
      '<think>internal reasoning</think>\n### Heading\n**Bold** and [ECI](https://www.eci.gov.in/) and **truncated',
    )
    assert.equal(cleaned, 'Heading\nBold and ECI (https://www.eci.gov.in/) and truncated')
  })
})

describe('Express API Accuracy & Guardrail Endpoints', () => {
  it('preserves existing health and ECI endpoints', async () => {
    const { server, baseUrl } = await startTestServer()
    try {
      const health = await callJson(baseUrl, '/api/health')
      assert.equal(health.status, 200)
      assert.equal(health.data.status, 'ok')

      const sources = await callJson(baseUrl, '/api/eci/sources?lang=en')
      assert.equal(sources.status, 200)
      assert.equal(sources.data.sources.length, 3)

      const topics = await callJson(baseUrl, '/api/eci/topics?lang=hi')
      assert.equal(topics.status, 200)
      assert.equal(topics.data.topics.length, 5)

      const info = await callJson(baseUrl, '/api/eci/info?topic=forms&lang=en')
      assert.equal(info.status, 200)
      assert.equal(info.data.count, 3)

      const search = await callJson(baseUrl, '/api/eci/search?q=form%206&lang=en')
      assert.equal(search.status, 200)
      assert.equal(search.data.verificationStatus, 'verified_reference_found')
    } finally {
      server.close()
    }
  })

  it('refuses unrelated questions without calling Ollama', async () => {
    const { server, baseUrl } = await startTestServer()
    try {
      const res = await callJson(baseUrl, '/api/assistant/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'What is the capital of France?', lang: 'en' }),
      })
      assert.equal(res.status, 200)
      assert.equal(res.data.generatedByAi, false)
      assert.equal(res.data.answerSource, 'guardrail_no_verified_reference')
      assert.match(res.data.answer, /not available in the verified reference/i)
      assert.equal(res.data.citations.length, 0)
    } finally {
      server.close()
    }
  })

  it('refuses unsupported procedural details honestly while keeping verified references', async () => {
    const { server, baseUrl } = await startTestServer()
    try {
      const enRes = await callJson(baseUrl, '/api/assistant/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'Is Aadhaar card mandatory and what is the fee for Form 6?', lang: 'en' }),
      })
      assert.equal(enRes.status, 200)
      assert.equal(enRes.data.generatedByAi, false)
      assert.equal(enRes.data.answerSource, 'guardrail_unsupported_detail')
      assert.match(enRes.data.answer, /not available in the verified reference/i)
      assert.ok(enRes.data.citations.some((c) => c.url === 'https://voters.eci.gov.in/'))

      const hiRes = await callJson(baseUrl, '/api/assistant/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'फॉर्म 8 का हेल्पलाइन नंबर और शुल्क क्या है?', lang: 'hi' }),
      })
      assert.equal(hiRes.status, 200)
      assert.equal(hiRes.data.generatedByAi, false)
      assert.equal(hiRes.data.answerSource, 'guardrail_unsupported_detail')
      assert.match(hiRes.data.answer, /उपलब्ध सत्यापित संदर्भ में नहीं है/)
      assert.ok(hiRes.data.citations.some((c) => c.url === 'https://voters.eci.gov.in/'))
    } finally {
      server.close()
    }
  })

  it('refuses live election date questions honestly', async () => {
    const { server, baseUrl } = await startTestServer()
    try {
      const res = await callJson(baseUrl, '/api/assistant/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: 'When is the next Lok Sabha election date?', lang: 'en' }),
      })
      assert.equal(res.status, 200)
      assert.equal(res.data.generatedByAi, false)
      assert.equal(res.data.retrieval.containsUnverifiedOrLiveQuery, true)
      assert.match(res.data.answer, /official \.gov\.in portals/i)
    } finally {
      server.close()
    }
  })
})
