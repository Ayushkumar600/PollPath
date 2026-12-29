/**
 * Official ECI Information Retrieval Module.
 *
 * Modular, deterministic retriever built to serve BOTH:
 * 1. Direct read-only lookup endpoints (/api/eci/*)
 * 2. Grounding context for a real AI / RAG model connected later in assistantService.js
 *
 * Guarantees:
 * - Only returns allowlisted HTTPS .gov.in source URLs.
 * - Clearly separates verified procedural references from unverified / time-sensitive claims.
 * - Never invents election schedules, deadlines, results, or constituency data.
 */

const { OFFICIAL_SOURCES, isOfficialEciUrl } = require('../data/officialSources')
const { TOPICS, ECI_KNOWLEDGE_BASE } = require('../data/eciKnowledgeBase')

const VALID_TOPIC_IDS = new Set(TOPICS.map((t) => t.id))

// Terms indicating the user is asking for live/time-sensitive data PollPath cannot verify locally
const LIVE_DATA_TERMS = [
  'date',
  'dates',
  'when',
  'schedule',
  'deadline',
  'last date',
  'next election',
  'today',
  'live',
  'winner',
  'who won',
  'leading',
  'seat count',
  'exit poll',
  '2025',
  '2026',
  '2027',
  '2028',
  '2029',
  'तारीख',
  'तिथि',
  'कब',
  'कार्यक्रम',
  'समय-सीमा',
  'अंतिम तिथि',
  'अगला चुनाव',
  'आज',
  'लाइव',
  'कौन जीता',
  'विजेता',
]

function normalizeLang(lang, text = '') {
  if (lang === 'hi' || lang === 'en') return lang
  // Auto-detect Devanagari script if language is omitted
  return /[\u0900-\u097F]/.test(text) ? 'hi' : 'en'
}

function serializeSource(source, lang) {
  return {
    id: source.id,
    domain: source.domain,
    url: source.url,
    category: source.category,
    verificationStatus: source.verificationStatus,
    name: source.name[lang],
    description: source.description[lang],
  }
}

function serializeEntry(entry, lang, score = null) {
  if (!isOfficialEciUrl(entry.sourceUrl)) {
    throw new Error(`Blocked non-official source URL in entry "${entry.id}".`)
  }

  const result = {
    id: entry.id,
    topic: entry.topic,
    verificationStatus: entry.verificationStatus,
    isVerifiedReference: entry.verificationStatus === 'verified_official_reference',
    requiresLiveVerification: true,
    title: entry.title[lang],
    summary: entry.summary[lang],
    keyPoints: entry.keyPoints[lang],
    verificationNote: entry.verificationNote[lang],
    source: {
      name: entry.sourceName[lang],
      domain: entry.sourceDomain,
      url: entry.sourceUrl,
    },
  }

  if (score !== null) {
    result.relevanceScore = score
  }

  return result
}

function listOfficialSources(lang = 'en') {
  const safeLang = normalizeLang(lang)
  return OFFICIAL_SOURCES.map((source) => serializeSource(source, safeLang))
}

function listTopics(lang = 'en') {
  const safeLang = normalizeLang(lang)
  return TOPICS.map((topic) => ({
    id: topic.id,
    label: topic.label[safeLang],
    entryCount: ECI_KNOWLEDGE_BASE.filter((entry) => entry.topic === topic.id).length,
  }))
}

function isValidTopic(topicId) {
  return VALID_TOPIC_IDS.has(topicId)
}

function getEntriesByTopic(topicId, lang = 'en') {
  const safeLang = normalizeLang(lang)
  const items = topicId
    ? ECI_KNOWLEDGE_BASE.filter((entry) => entry.topic === topicId)
    : ECI_KNOWLEDGE_BASE
  return items.map((entry) => serializeEntry(entry, safeLang))
}

// Terms indicating the user is asking for specific procedural details NOT stored in PollPath's local reference
const UNSUPPORTED_DETAIL_RULES = [
  {
    category: 'fees',
    pattern: /\b(fee|fees|cost|charge|charges|price|payment|paid|free of cost|rupees?|rs\.?)\b|₹|शुल्क|फीस|पैसा|पैसे|रुपये|कितना खर्च|मुफ्त/i,
    label: { en: 'application fees or payment details', hi: 'आवेदन शुल्क या भुगतान विवरण' },
  },
  {
    category: 'helpline',
    pattern: /\b(helpline|hotline|toll[- ]?free|phone number|contact number|call center|email address|sms number|1950|1800)\b|हेल्पलाइन|टोल फ्री|फ़ोन नंबर|फोन नंबर|संपर्क नंबर|ईमेल|कॉल सेंटर/i,
    label: { en: 'helpline numbers or contact details', hi: 'हेल्पलाइन नंबर या संपर्क विवरण' },
  },
  {
    category: 'processing_time',
    pattern: /\b(how many days|how long|processing time|approval time|waiting period|days does it take|turnaround|sla|delivery time)\b|कितने दिन|कितना समय|कब तक बनेगा|कब तक मिलेगा|अवधि क्या/i,
    label: { en: 'exact processing or delivery timelines', hi: 'सटीक प्रसंस्करण या कार्ड प्राप्ति की समय-सीमा' },
  },
  {
    category: 'specific_documents',
    pattern: /\b(aadhaar|aadhar|pan card|passport|driving licen[cs]e|ration card|electricity bill|bank passbook|birth certificate|class 10|marksheet|rent agreement|utility bill|gas bill|domicile)\b|आधार|पैन कार्ड|पासपोर्ट|ड्राइविंग लाइसेंस|राशन कार्ड|बिजली बिल|बैंक पासबुक|जन्म प्रमाण पत्र|किरायानामा|मार्कशीट/i,
    label: { en: 'specific named accepted documents', hi: 'विशिष्ट मान्य दस्तावेज़ों की सूची' },
  },
  {
    category: 'unlisted_form',
    pattern: /\bform\s*-?\s*(?!6a?\b|7\b|8\b)\d+[a-z]?\b|फॉर्म\s*-?\s*(?!6\b|6a\b|7\b|8\b)\d+[a-z]?|प्रपत्र\s*-?\s*(?!6\b|6a\b|7\b|8\b)\d+[a-z]?/i,
    label: { en: 'details about that form number', hi: 'उस फॉर्म नंबर से जुड़ा विवरण' },
  },
  {
    category: 'legal_penalty',
    pattern: /\b(penalty|penalties|punishment|jail|fine|fines|imprisonment|section \d+|article \d+|representation of the people act)\b|सज़ा|सजा|जुर्माना|दंड|धारा \d+|अनुच्छेद \d+/i,
    label: { en: 'specific legal sections or penalties', hi: 'विशिष्ट कानूनी धाराएँ या दंड प्रावधान' },
  },
  {
    category: 'personal_status',
    pattern: /\b(my application status|track my application|check my status|is my name|my epic number|my booth|my polling station|my constituency|my reference number)\b|मेरे आवेदन की स्थिति|मेरा आवेदन|मेरा नाम सूची|मेरा बूथ|मेरा मतदान केंद्र|मेरा epic/i,
    label: { en: 'personal application or voter-specific status', hi: 'व्यक्तिगत आवेदन या मतदाता स्थिति' },
  },
]

function detectUnsupportedDetails(rawQuery, lang) {
  const matches = []
  for (const rule of UNSUPPORTED_DETAIL_RULES) {
    if (rule.pattern.test(rawQuery)) {
      matches.push({ category: rule.category, label: rule.label[lang] })
    }
  }
  return matches
}

function detectLiveVerificationQuery(normalizedQuery) {
  return LIVE_DATA_TERMS.some((term) => normalizedQuery.includes(term))
}

function scoreEntry(entry, normalizedQuery, tokens) {
  let score = 0

  for (const keyword of entry.keywords) {
    const kw = keyword.toLowerCase()
    // Prevent generic "अंतर" from boosting unrelated form entries unless query mentions forms
    if (kw === 'अंतर' && !/फॉर्म|प्रपत्र|\bforms?\b/.test(normalizedQuery)) {
      continue
    }
    if (kw.includes(' ')) {
      if (normalizedQuery.includes(kw)) score += 6
    } else if (tokens.includes(kw) || (kw.length >= 4 && normalizedQuery.includes(kw))) {
      score += 3
    }
  }

  // Strong boost if exact form number matches (e.g., "6", "7", "8")
  if (entry.id === 'form-6' && /\bform\s*-?\s*6a?\b|फॉर्म\s*-?\s*6|प्रपत्र\s*-?\s*6/.test(normalizedQuery)) {
    score += 10
  }
  if (entry.id === 'form-7' && /\bform\s*-?\s*7\b|फॉर्म\s*-?\s*7|प्रपत्र\s*-?\s*7/.test(normalizedQuery)) {
    score += 10
  }
  if (entry.id === 'form-8' && /\bform\s*-?\s*8\b|फॉर्म\s*-?\s*8|प्रपत्र\s*-?\s*8/.test(normalizedQuery)) {
    score += 10
  }

  // Cross-match all three forms only when the query actually refers to forms
  if (
    entry.topic === 'forms' &&
    /\bforms\b|फॉर्म|प्रपत्र/.test(normalizedQuery) &&
    /difference|compare|all\b|अंतर|तुलना|सभी/.test(normalizedQuery)
  ) {
    score += 4
  }

  return score
}

/**
 * Retrieve structured verified references matching a citizen query.
 * Explicitly flags unverified / live-verification-required requests.
 */
function retrieveRelevantInfo(rawQuery, options = {}) {
  const query = typeof rawQuery === 'string' ? rawQuery.trim() : ''
  const lang = normalizeLang(options.lang, query)
  const limit = Number.isInteger(options.limit) && options.limit > 0 ? options.limit : 3

  const normalizedQuery = query.toLowerCase()
  const tokens = normalizedQuery
    .replace(/[.,?!;:()'"“”‘’/\\[\]{}]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

  const asksForLiveData = detectLiveVerificationQuery(normalizedQuery)
  const unsupportedDetails = detectUnsupportedDetails(query, lang)
  const hasUnsupportedDetail = unsupportedDetails.length > 0

  const ranked = ECI_KNOWLEDGE_BASE.map((entry) => ({
    entry,
    score: scoreEntry(entry, normalizedQuery, tokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  const verifiedMatches = ranked.map((item) =>
    serializeEntry(item.entry, lang, item.score),
  )

  let verificationStatus = 'unverified'
  if (verifiedMatches.length > 0 && (asksForLiveData || hasUnsupportedDetail)) {
    verificationStatus = 'partial_live_verification_required'
  } else if (verifiedMatches.length > 0) {
    verificationStatus = 'verified_reference_found'
  }

  const unsupportedLabels = unsupportedDetails.map((d) => d.label).join(', ')

  const unverifiedNotice =
    lang === 'hi'
      ? asksForLiveData
        ? 'चेतावनी (असत्यापित लाइव डेटा): PollPath वास्तविक चुनाव तिथियाँ, समय-सीमाएँ, लाइव मतदाता सूची या चुनाव परिणाम संग्रहीत नहीं करता। कृपया नीचे दिए गए आधिकारिक .gov.in पोर्टलों पर सीधे सत्यापित करें।'
        : hasUnsupportedDetail
          ? `सीमित सत्यापित संदर्भ सूचना: "${unsupportedLabels}" से जुड़ा सटीक विवरण PollPath के सत्यापित स्थानीय ECI संदर्भ में उपलब्ध नहीं है। कृपया सीधे आधिकारिक .gov.in पोर्टलों पर सत्यापित करें।`
          : verifiedMatches.length === 0
            ? 'इस प्रश्न के लिए स्थानीय सत्यापित ECI संदर्भ नहीं मिला। PollPath कोई जानकारी गढ़ता नहीं है — कृपया नीचे दिए गए आधिकारिक .gov.in पोर्टलों पर सीधे देखें।'
            : null
      : asksForLiveData
        ? 'Unverified Live Data Notice: PollPath does not store live election dates, deadlines, voter-specific roll entries, or election results. Always verify time-sensitive details directly on official .gov.in portals.'
        : hasUnsupportedDetail
          ? `Limited Verified Reference Notice: Specific details about ${unsupportedLabels} are not available in PollPath's verified local ECI reference. Always verify directly on official .gov.in portals.`
          : verifiedMatches.length === 0
            ? 'No verified local ECI reference matched this specific query. PollPath never invents answers — please check the official .gov.in portals directly.'
            : null

  return {
    query,
    language: lang,
    verificationStatus,
    containsUnverifiedOrLiveQuery: asksForLiveData || hasUnsupportedDetail || verifiedMatches.length === 0,
    unsupportedDetails,
    verifiedCount: verifiedMatches.length,
    verifiedMatches,
    unverifiedNotice,
    officialPortals: listOfficialSources(lang),
  }
}

/**
 * Produces a grounded prompt context bundle ready to be passed to a real AI model later.
 */
function buildRetrievalContext(query, options = {}) {
  const retrieval = retrieveRelevantInfo(query, options)

  const contextLines = retrieval.verifiedMatches.map((item, idx) => {
    const points = item.keyPoints.map((pt) => `- ${pt}`).join('\n')
    return [
      `[Source ${idx + 1}: ${item.title} | ${item.source.url}]`,
      item.summary,
      points,
      `Verification Note: ${item.verificationNote}`,
    ].join('\n')
  })

  return {
    ...retrieval,
    contextForModel: contextLines.join('\n\n'),
    citations: retrieval.verifiedMatches.map((item) => ({
      title: item.title,
      domain: item.source.domain,
      url: item.source.url,
    })),
  }
}

module.exports = {
  listOfficialSources,
  listTopics,
  isValidTopic,
  getEntriesByTopic,
  retrieveRelevantInfo,
  buildRetrievalContext,
  detectUnsupportedDetails,
  normalizeLang,
}
