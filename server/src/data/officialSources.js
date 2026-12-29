/**
 * Registry of verified official Election Commission of India (ECI) portals.
 * Only domains listed here are accepted as verified official sources.
 */

const OFFICIAL_SOURCES = [
  {
    id: 'eci-main',
    domain: 'www.eci.gov.in',
    url: 'https://www.eci.gov.in/',
    category: 'primary_authority',
    verificationStatus: 'verified_official_portal',
    name: {
      en: 'Election Commission of India',
      hi: 'भारत निर्वाचन आयोग',
    },
    description: {
      en: 'Official press releases, election notifications, Model Code of Conduct, FAQs, and procedural manuals.',
      hi: 'आधिकारिक प्रेस विज्ञप्तियाँ, चुनाव अधिसूचनाएँ, आदर्श आचार संहिता, प्रश्नोत्तर और प्रक्रिया मैनुअल।',
    },
  },
  {
    id: 'eci-voters',
    domain: 'voters.eci.gov.in',
    url: 'https://voters.eci.gov.in/',
    category: 'voter_services',
    verificationStatus: 'verified_official_portal',
    name: {
      en: 'Voters’ Services Portal',
      hi: 'वोटर्स सर्विसेज पोर्टल',
    },
    description: {
      en: 'Official portal for Form 6, 6A, 7, and 8 applications, electoral roll search, application tracking, and e-EPIC download.',
      hi: 'फॉर्म 6, 6A, 7 और 8 आवेदन, मतदाता सूची खोज, आवेदन ट्रैकिंग और e-EPIC डाउनलोड के लिए आधिकारिक पोर्टल।',
    },
  },
  {
    id: 'eci-results',
    domain: 'results.eci.gov.in',
    url: 'https://results.eci.gov.in/',
    category: 'election_results',
    verificationStatus: 'verified_official_portal',
    name: {
      en: 'Election Results Portal',
      hi: 'चुनाव परिणाम पोर्टल',
    },
    description: {
      en: 'Official constituency-wise counting trends and declared election results published directly by the ECI.',
      hi: 'भारत निर्वाचन आयोग द्वारा सीधे प्रकाशित निर्वाचन क्षेत्रवार मतगणना रुझान और घोषित परिणाम।',
    },
  },
]

const ALLOWED_DOMAINS = new Set(OFFICIAL_SOURCES.map((source) => source.domain))

/**
 * Checks whether a URL belongs to an allowlisted official ECI domain over HTTPS.
 */
function isOfficialEciUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'https:' && ALLOWED_DOMAINS.has(parsed.hostname)
  } catch {
    return false
  }
}

module.exports = {
  OFFICIAL_SOURCES,
  ALLOWED_DOMAINS,
  isOfficialEciUrl,
}
