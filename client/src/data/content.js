/**
 * Bilingual civic-education content for PollPath (English & Hindi).
 *
 * Non-partisan & factual policy:
 * - Zero invented election schedules or calendar dates.
 * - Timeline items explicitly use relative illustrative markers (e.g., "Stage T-0 (Example)")
 *   and clearly direct users to official ECI notifications for verified dates.
 * - All external links point strictly to official .gov.in Election Commission of India portals.
 */

export const OFFICIAL_LINKS = {
  eci: 'https://www.eci.gov.in/',
  voters: 'https://voters.eci.gov.in/',
  results: 'https://results.eci.gov.in/',
}

export const CONTENT = {
  en: {
    brand: {
      name: 'PollPath',
      tagline: 'Election Process And Timeline Assistant',
      challengeBadge: 'Open Agentic Web Challenge · India',
    },
    nav: {
      skipToMain: 'Skip to main content',
      home: 'Home',
      guide: 'Election Guide',
      timeline: 'Timeline',
      about: 'About',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      langLabel: 'Select language',
    },
    hero: {
      eyebrow: 'Non-Partisan Civic Assistant for India',
      title: 'Your Journey Through Democracy Starts Here',
      description:
        'Understand elections, follow important steps and access trusted election information.',
      inputLabel: 'Ask PollPath Assistant a question',
      inputPlaceholder: 'e.g., How do I register to vote using Form 6?',
      askButton: 'Ask Assistant',
      quickHint: 'Ask a question above or explore the election guide below.',
      chipsLabel: 'Try asking:',
      chips: [
        'Who is eligible to vote in India?',
        'How to verify my name on the electoral roll?',
        'What ID proofs are accepted on polling day?',
      ],
      highlights: [
        { label: 'Strictly Non-Partisan', value: 'Civic Education Only' },
        { label: 'Official Sources', value: '3 Verified ECI Portals' },
        { label: 'Languages', value: 'English & हिंदी' },
        { label: 'Guided Help', value: 'Instant Q&A Assistant' },
      ],
    },
    assistant: {
      eyebrow: 'PollPath Assistant',
      title: 'PollPath Assistant',
      subtitle: "Your guide to understanding India's election process.",
      statusBadge: 'Assistant',
      aiChecking: 'Checking connection...',
      aiOnline: 'Assistant Online',
      aiModelMissing: 'Limited Mode',
      aiOffline: 'Limited Mode',
      clearButton: 'Clear',
      clearAria: 'Clear conversation history',
      historyTitle: 'Conversation History',
      emptyTitle: 'How can I help you today?',
      emptyText:
        'Ask a question below or choose a suggested topic to get clear guidance based on official Election Commission of India references.',
      suggestedLabel: 'Suggested Questions',
      suggested: [
        'What documents are required for Form 6 voter registration?',
        'How do I check if my name is on the electoral roll?',
        'What is the difference between Form 6, Form 7, and Form 8?',
        'How does the polling day voting process work with EVM and VVPAT?',
        'Where can I verify official election schedules and results?',
      ],
      inputLabel: 'Type your election question',
      inputPlaceholder: 'Ask about eligibility, registration, polling day, or official portals...',
      sendButton: 'Ask Assistant',
      sendingButton: 'Thinking...',
      userLabel: 'You',
      healthChecking: 'Checking connection...',
      healthOnline: 'Assistant Online',
      healthOffline: 'Currently Unavailable',
      healthRetry: 'Refresh',
      healthRetryAria: 'Refresh connection status',
      loadingLabel: 'Preparing your answer',
      loadingBody: 'Checking official Election Commission references...',
      notImplementedLabel: 'Guided Reference Mode',
      notImplementedBody:
        'Automated answers are temporarily unavailable. Please explore the Election Guide below or visit official ECI portals for verified information.',
      apiErrorLabel: 'Unable to complete request',
      apiErrorFallback:
        'We could not generate an answer right now. Please try again in a moment or check the official ECI portals below.',
      networkErrorLabel: 'Assistant temporarily unavailable',
      networkErrorBody:
        'We could not connect to the PollPath service right now. Please try again shortly or use the official ECI portals below.',
      serverResponsePrefix: 'Details:',
      answerLabel: 'PollPath Assistant',
      guardrailLabel: 'Information Not in Verified Reference',
      unsupportedDetailLabel: 'Verified Reference · Please Check Official Portal',
      validationFallbackLabel: 'Verified Official Reference',
      sourcesHeading: 'Official ECI Sources',
      officialPortalsHeading: 'Verify on Official ECI Portals',
      retrievedHeading: 'Verified Official ECI References',
      verifiedBadge: 'Verified Official Reference',
      unverifiedBadge: 'Live Verification Required',
      sourceLabel: 'Official Source',
      systemNoticeLabel: 'Guided Reference Notice',
      systemNoticeBody:
        'Please explore the Election Guide or visit official ECI portals for the latest information.',
      systemNoticeCta: 'Explore Election Guide',
      groundingTitle: 'Official Sources',
      groundingSubtitle: 'Answers are grounded in verified Election Commission of India portals:',
      plannedTitle: 'How PollPath Helps',
      plannedItems: [
        'Official ECI procedural guidance',
        'Clear Form 6, 7 & 8 explanations',
        'Support for English & हिंदी',
        'Direct links to official .gov.in portals',
      ],
      securityNote: 'Independent & non-partisan civic information.',
    },
    process: {
      eyebrow: 'Election Guide',
      title: 'How the Election Process Works',
      subtitle:
        'Explore the five core stages every Indian citizen should know — from qualifying as a voter to following official election results.',
      viewDetails: 'Explore details',
      activeLabel: 'Currently viewing',
      checklistHeading: 'Key Steps & Information',
      docsHeading: 'Helpful Forms / References',
      officialActionPrefix: 'Official Portal',
      stages: [
        {
          id: 'eligibility',
          icon: 'userCheck',
          stepNumber: '01',
          title: 'Voter Eligibility',
          shortDesc:
            'Understand who qualifies to enroll as an elector in India under constitutional rules.',
          summary:
            'Every Indian citizen who meets the age, citizenship, and ordinary residence criteria is entitled to be registered in the electoral roll for their constituency, unless otherwise disqualified under law.',
          checklist: [
            'Must be a citizen of India.',
            'Must have attained 18 years of age on the prescribed qualifying date.',
            'Must be an ordinary resident of the constituency where enrolling.',
            'Not disqualified under applicable election laws (for example, certain statutory restrictions).',
            'Multiple qualifying dates exist during the year so newly turned 18-year-olds can enroll promptly — confirm current dates on the ECI portal.',
          ],
          forms: ['Qualifying Dates Info (ECI)', 'Age & Address Proof Guidelines'],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'Check Eligibility on Voters’ Portal',
        },
        {
          id: 'registration',
          icon: 'fileText',
          stepNumber: '02',
          title: 'Voter Registration',
          shortDesc:
            'Apply to enroll for the first time using Form 6 online or through your local BLO.',
          summary:
            'Eligible citizens can submit an application to be included in the electoral roll online via the official Voters’ Services Portal or offline through the Electoral Registration Officer (ERO) / Booth Level Officer (BLO).',
          checklist: [
            'Use Form 6 for new voter registration. For shifting residence, correction of existing electoral-roll details, replacement EPIC, and PwD marking, use Form 8 as applicable under current ECI rules (verify latest details on voters.eci.gov.in).',
            'Upload a recent passport-size photograph along with valid proof of age and ordinary residence.',
            'Save your Application Reference Number to track verification status online.',
            'A Booth Level Officer (BLO) may verify details before the Electoral Registration Officer approves entry.',
            'Once approved, your EPIC (Voter ID) card and digital e-EPIC become available through official channels.',
          ],
          forms: [
            'Form 6 — New Elector Enrollment',
            'Form 6A — Overseas (NRI) Electors',
            'Form 8 — Shifting / Correction / Replacement EPIC / PwD Marking',
          ],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'Open Voters’ Services Portal',
        },
        {
          id: 'verification',
          icon: 'searchCheck',
          stepNumber: '03',
          title: 'Electoral Roll Verification',
          shortDesc:
            'Confirm your name, polling station, and EPIC details well before polling day.',
          summary:
            'Carrying a Voter ID card alone does not guarantee your vote — your name must appear in the current electoral roll of your polling station. Verify early and request corrections if needed.',
          checklist: [
            'Search the electoral roll using your EPIC number or personal details on voters.eci.gov.in (mobile-number search depends on the options available on the official ECI portal).',
            'Verify spelling of name, relative’s name, age, constituency, and assigned polling booth.',
            'Use Form 8 for shifting residence, correcting existing details, or requesting a replacement EPIC.',
            'Use Form 7 for objections to a proposed inclusion or for deletion of a name from the electoral roll, including an elector’s request to delete their own name.',
            'Re-verify before final roll publication for any upcoming election.',
          ],
          forms: ['Form 8 — Correction / Shifting / Replacement', 'Form 7 — Deletion / Objection'],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'Verify Electoral Roll Officially',
        },
        {
          id: 'polling',
          icon: 'vote',
          stepNumber: '04',
          title: 'Polling Day Guidance',
          shortDesc:
            'Know what to carry, what happens inside the booth, and how EVM/VVPAT work.',
          summary:
            'Polling stations are organized to ensure a peaceful, accessible, and secret ballot. Arrive with an accepted photo identity document and follow polling official instructions.',
          checklist: [
            'Check your assigned polling station address and official polling hours beforehand.',
            'Carry your EPIC card or another photo ID explicitly permitted by ECI for that election.',
            'Polling officers verify your roll entry, mark indelible ink on your finger, and record the register signature.',
            'Inside the voting compartment, press the button on the Ballot Unit (EVM); the VVPAT screen briefly displays your selection slip for verification.',
            'NOTA (None of the Above) is available as a neutral option on the ballot if you choose not to vote for any listed candidate.',
          ],
          forms: ['EVM & VVPAT Citizen Guide', 'Accepted Photo ID Advisory (ECI)'],
          link: OFFICIAL_LINKS.eci,
          linkLabel: 'Read Guidelines on eci.gov.in',
        },
        {
          id: 'results',
          icon: 'barChart',
          stepNumber: '05',
          title: 'Election Results Information',
          shortDesc:
            'Understand how votes are counted and rely solely on official verified portals.',
          summary:
            'Counting takes place on the officially scheduled counting day under the supervision of Returning Officers, candidates’ agents, and Election Commission observers.',
          checklist: [
            'Postal ballots and Electronically Transmitted Postal Ballots are taken up as per prescribed counting rules.',
            'EVM Control Unit totals are tallied round by round in designated counting halls.',
            'Mandatory VVPAT slip verification is conducted for randomly selected polling stations per assembly segment as prescribed.',
            'Follow real-time official constituency trends and declared results only on results.eci.gov.in.',
            'Beware of unverified screenshots, rumors, or forwarded messages on social media.',
          ],
          forms: ['Counting Procedure Manual (ECI)', 'Official Results Dashboard'],
          link: OFFICIAL_LINKS.results,
          linkLabel: 'Visit Official Results Portal',
        },
      ],
    },
    timeline: {
      eyebrow: 'Interactive Timeline',
      title: 'Election Cycle Milestones',
      subtitle:
        'Step through the standard sequence of an Indian election. PollPath never invents real-world dates — all markers below are clearly labeled as illustrative examples or official-verification checkpoints.',
      disclaimerTitle: 'Transparency Notice: Example Sequence Only',
      disclaimerBody:
        'Labels such as "Stage T-0 (Example)" illustrate typical procedural order only. Actual election schedules, nomination windows, and poll dates are valid only when officially notified by the Election Commission of India.',
      legendExample: 'Illustrative Example (Not an Official Date)',
      legendOfficial: 'Requires Official ECI Notification',
      filters: [
        { id: 'all', label: 'All Stages' },
        { id: 'example', label: 'Illustrative Examples' },
        { id: 'official', label: 'Official Checkpoints' },
      ],
      badgeExample: 'Example Only',
      badgeOfficial: 'Verify Officially',
      prevBtn: 'Previous Stage',
      nextBtn: 'Next Stage',
      verifyLinkLabel: 'Check Official ECI Notifications',
      stages: [
        {
          id: 'roll-revision',
          order: 1,
          type: 'official',
          dateLabel: 'Ongoing · Verify ECI Schedule',
          title: 'Electoral Roll Summary Revision',
          tag: 'Pre-Election',
          description:
            'Before elections are announced, citizens can submit Form 6, 7, or 8 during roll revision windows to enroll, update, or verify entries.',
          actionTip: 'Check active revision dates for your state directly on voters.eci.gov.in.',
          sourceUrl: OFFICIAL_LINKS.voters,
        },
        {
          id: 'announcement',
          order: 2,
          type: 'official',
          dateLabel: 'Official Press Note · Not Set Here',
          title: 'Election Announcement & MCC',
          tag: 'Notification',
          description:
            'The Election Commission of India publicly announces the election schedule. From this point, the Model Code of Conduct (MCC) comes into effect.',
          actionTip: 'Only treat schedules published on eci.gov.in or official gazettes as verified.',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'nomination',
          order: 3,
          type: 'example',
          dateLabel: 'Phase A · Window Example (T − 28d)',
          title: 'Gazette Notification & Nominations',
          tag: 'Example Sequence',
          description:
            'Illustrative milestone showing when the formal statutory notification is issued and candidates submit nomination papers before the Returning Officer.',
          actionTip: 'This relative marker (T − 28d) is an illustrative example only — not a real election date.',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'scrutiny',
          order: 4,
          type: 'example',
          dateLabel: 'Phase B · Window Example (T − 20d)',
          title: 'Scrutiny & Withdrawal of Candidature',
          tag: 'Example Sequence',
          description:
            'Nominations are formally scrutinized for compliance with legal requirements, followed by a brief window for voluntary withdrawal before the final candidate list is published.',
          actionTip: 'Actual deadlines vary by election type and phase; always check the official gazette.',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'campaign',
          order: 5,
          type: 'example',
          dateLabel: 'Phase C · Silence Period (T − 48h)',
          title: 'Campaign Period & Silence Window',
          tag: 'Example Sequence',
          description:
            'Public campaigning follows MCC rules and concludes ahead of the statutory silence period immediately preceding the close of polling.',
          actionTip: 'Confirm your exact constituency polling hours from official district election notices.',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'poll-day',
          order: 6,
          type: 'example',
          dateLabel: 'Day T · Poll Day (Example Label)',
          title: 'Polling Day (Casting Votes)',
          tag: 'Example Sequence',
          description:
            'Registered electors visit their designated polling station with accepted photo ID to cast a secret ballot via EVM with VVPAT verification.',
          actionTip: 'Never rely on placeholder dates. Verify your exact poll day and booth on voters.eci.gov.in.',
          sourceUrl: OFFICIAL_LINKS.voters,
        },
        {
          id: 'counting',
          order: 7,
          type: 'official',
          dateLabel: 'Official Counting Day · Check Portal',
          title: 'Counting of Votes & Results Declaration',
          tag: 'Official Results',
          description:
            'Returning Officers oversee the official counting of postal ballots and EVMs alongside required VVPAT verification and publish constituency results.',
          actionTip: 'Track officially declared results exclusively on results.eci.gov.in.',
          sourceUrl: OFFICIAL_LINKS.results,
        },
      ],
    },
    guidance: {
      eyebrow: 'Voter Guidance',
      title: 'Step-by-Step Citizen Checklist',
      subtitle:
        'Practical, easy-to-follow steps to prepare for democratic participation — whether you are voting for the first time or updating your details.',
      steps: [
        {
          num: '01',
          title: 'Confirm Eligibility',
          desc: 'Ensure you are an Indian citizen, aged 18+ by the relevant qualifying date, and ordinarily resident in your constituency.',
        },
        {
          num: '02',
          title: 'Submit Your Application',
          desc: 'File Form 6 online at voters.eci.gov.in with a passport photo, age proof, and address proof, and save your reference number.',
        },
        {
          num: '03',
          title: 'Verify Your Roll Entry',
          desc: 'Before election day, confirm your name, EPIC number, and exact polling station location on the official portal.',
        },
        {
          num: '04',
          title: 'Vote Responsibly',
          desc: 'Carry valid photo ID, review booth procedures, verify your VVPAT slip, and rely only on official ECI result updates.',
        },
      ],
      firstTime: {
        badge: 'First-Time Voter Guide',
        title: 'Turning 18? Your First Vote Made Simple',
        description:
          'Starting your civic journey is straightforward. Here is a quick overview of what new voters should prepare before applying.',
        points: [
          'Apply using Form 6 on the official Voters’ Services Portal.',
          'Keep clear digital copies of your age proof, address proof, and a recent passport-size photo.',
          'Track your application status using your reference ID and download your e-EPIC once approved.',
          'Know your polling booth in advance and bring an accepted photo ID on polling day.',
        ],
        cta: 'Start on Voters’ Services Portal',
      },
      resourcesCard: {
        title: 'Official Application Resources',
        subtitle: 'Direct entry points hosted on voters.eci.gov.in',
        items: [
          { code: 'Form 6', label: 'New Voter Registration', url: OFFICIAL_LINKS.voters },
          { code: 'Form 7', label: 'Objection or Deletion Request', url: OFFICIAL_LINKS.voters },
          { code: 'Form 8', label: 'Correction, Shifting or Replacement EPIC', url: OFFICIAL_LINKS.voters },
          { code: 'e-EPIC', label: 'Download Digital Voter ID Card', url: OFFICIAL_LINKS.voters },
          { code: 'Roll', label: 'Search Name in Electoral Roll', url: OFFICIAL_LINKS.voters },
        ],
      },
    },
    resources: {
      eyebrow: 'Official Resources',
      title: 'Trusted Government Election Portals',
      subtitle:
        'PollPath always points citizens back to official Election Commission of India websites for verified schedules, voter services, and declared results.',
      securityBanner:
        'Security tip: Always verify that the website URL ends with .gov.in before entering personal information.',
      openPortal: 'Visit official portal',
      items: [
        {
          id: 'eci',
          title: 'Election Commission of India',
          domain: 'www.eci.gov.in',
          url: OFFICIAL_LINKS.eci,
          badge: 'Primary Authority',
          description:
            'Official press releases, election notifications, Model Code of Conduct, FAQs, and constitutional guidelines.',
        },
        {
          id: 'voters',
          title: 'Voters’ Services Portal',
          domain: 'voters.eci.gov.in',
          url: OFFICIAL_LINKS.voters,
          badge: 'Citizen Services',
          description:
            'Apply via Form 6 / 7 / 8, search the electoral roll, track applications, locate polling stations, and download e-EPIC.',
        },
        {
          id: 'results',
          title: 'Election Results Portal',
          domain: 'results.eci.gov.in',
          url: OFFICIAL_LINKS.results,
          badge: 'Verified Results',
          description:
            'Constituency-wise counting trends and officially declared election results published directly by the ECI.',
        },
      ],
    },
    footer: {
      aboutTitle: 'About PollPath',
      aboutText:
        'PollPath (Election Process And Timeline Assistant) is a non-partisan civic-tech prototype created for the Open Agentic Web Challenge to make Indian election procedures easier to understand and verify.',
      quickLinksTitle: 'Navigation',
      officialTitle: 'Official ECI Portals',
      disclaimerTitle: 'Disclaimer & Non-Partisan Notice',
      disclaimerText:
        'PollPath is an independent educational project and is not affiliated with, sponsored by, or endorsed by the Election Commission of India (ECI) or any government agency. PollPath does not endorse, oppose, or promote any political party, candidate, or viewpoint. Always confirm official dates, rules, and eligibility requirements directly on .gov.in portals.',
      copyright: '© 2026 PollPath · Open Agentic Web Challenge Prototype',
      builtNote: 'Independent · Non-Partisan · No Fake Data',
    },
  },

  hi: {
    brand: {
      name: 'PollPath',
      tagline: 'चुनाव प्रक्रिया और समय-सीमा सहायक',
      challengeBadge: 'ओपन एजेंटिक वेब चैलेंज · भारत',
    },
    nav: {
      skipToMain: 'मुख्य सामग्री पर जाएं',
      home: 'होम',
      guide: 'चुनाव गाइड',
      timeline: 'समय-सीमा',
      about: 'परिचय',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
      langLabel: 'भाषा चुनें',
    },
    hero: {
      eyebrow: 'भारत के लिए निष्पक्ष नागरिक सहायक',
      title: 'लोकतंत्र की आपकी यात्रा यहीं से शुरू होती है',
      description:
        'चुनाव प्रक्रिया को समझें, ज़रूरी चरणों का पालन करें और विश्वसनीय चुनाव जानकारी तक पहुँचें।',
      inputLabel: 'PollPath सहायक से प्रश्न पूछें',
      inputPlaceholder: 'जैसे: फॉर्म 6 से मतदाता पंजीकरण कैसे करें?',
      askButton: 'पूछें',
      quickHint: 'ऊपर अपना प्रश्न पूछें या नीचे चुनाव गाइड देखें।',
      chipsLabel: 'पूछकर देखें:',
      chips: [
        'भारत में मतदान करने की पात्रता क्या है?',
        'मतदाता सूची में अपना नाम कैसे जांचें?',
        'मतदान के दिन कौन से पहचान पत्र मान्य हैं?',
      ],
      highlights: [
        { label: 'पूर्णतः निष्पक्ष', value: 'केवल नागरिक शिक्षा' },
        { label: 'आधिकारिक स्रोत', value: '3 सत्यापित ECI पोर्टल' },
        { label: 'भाषाएँ', value: 'English एवं हिंदी' },
        { label: 'त्वरित मार्गदर्शन', value: 'प्रश्नोत्तर सहायक' },
      ],
    },
    assistant: {
      eyebrow: 'PollPath सहायक',
      title: 'PollPath सहायक',
      subtitle: 'भारत की चुनाव प्रक्रिया को समझने के लिए आपका मार्गदर्शक।',
      statusBadge: 'सहायक',
      aiChecking: 'कनेक्शन जांच जारी...',
      aiOnline: 'सहायक ऑनलाइन',
      aiModelMissing: 'सीमित मोड',
      aiOffline: 'सीमित मोड',
      clearButton: 'साफ़ करें',
      clearAria: 'बातचीत इतिहास साफ़ करें',
      historyTitle: 'बातचीत इतिहास',
      emptyTitle: 'आज मैं आपकी क्या मदद कर सकता हूँ?',
      emptyText:
        'भारत निर्वाचन आयोग के आधिकारिक संदर्भों पर आधारित स्पष्ट जानकारी पाने के लिए नीचे अपना प्रश्न लिखें या सुझाया गया विषय चुनें।',
      suggestedLabel: 'सुझाए गए प्रश्न',
      suggested: [
        'फॉर्म 6 से मतदाता पंजीकरण के लिए कौन से दस्तावेज़ चाहिए?',
        'मतदाता सूची में मेरा नाम है या नहीं, कैसे जांचें?',
        'फॉर्म 6, फॉर्म 7 और फॉर्म 8 में क्या अंतर है?',
        'EVM और VVPAT के साथ मतदान की प्रक्रिया कैसे होती है?',
        'आधिकारिक चुनाव कार्यक्रम और परिणाम कहाँ देखें?',
      ],
      inputLabel: 'अपना चुनाव संबंधी प्रश्न लिखें',
      inputPlaceholder: 'पात्रता, पंजीकरण, मतदान दिवस या आधिकारिक पोर्टल के बारे में पूछें...',
      sendButton: 'पूछें',
      sendingButton: 'उत्तर तैयार हो रहा है...',
      userLabel: 'आप',
      healthChecking: 'कनेक्शन जांच जारी...',
      healthOnline: 'सहायक ऑनलाइन',
      healthOffline: 'अभी उपलब्ध नहीं',
      healthRetry: 'रीफ़्रेश',
      healthRetryAria: 'कनेक्शन स्थिति रीफ़्रेश करें',
      loadingLabel: 'आपका उत्तर तैयार किया जा रहा है',
      loadingBody: 'आधिकारिक निर्वाचन आयोग के संदर्भ देखे जा रहे हैं...',
      notImplementedLabel: 'निर्देशित संदर्भ मोड',
      notImplementedBody:
        'स्वचालित उत्तर अस्थायी रूप से उपलब्ध नहीं हैं। सत्यापित जानकारी के लिए कृपया नीचे चुनाव गाइड देखें या आधिकारिक ECI पोर्टल पर जाएँ।',
      apiErrorLabel: 'अनुरोध पूरा नहीं हो सका',
      apiErrorFallback:
        'अभी उत्तर तैयार नहीं किया जा सका। कृपया थोड़ी देर बाद पुनः प्रयास करें या नीचे दिए गए आधिकारिक ECI पोर्टल देखें।',
      networkErrorLabel: 'सहायक अस्थायी रूप से अनुपलब्ध',
      networkErrorBody:
        'अभी PollPath सेवा से संपर्क नहीं हो सका। कृपया थोड़ी देर बाद पुनः प्रयास करें या आधिकारिक ECI पोर्टल का उपयोग करें।',
      serverResponsePrefix: 'विवरण:',
      answerLabel: 'PollPath सहायक',
      guardrailLabel: 'सत्यापित संदर्भ में उपलब्ध नहीं',
      unsupportedDetailLabel: 'सत्यापित संदर्भ · आधिकारिक पोर्टल पर जांचें',
      validationFallbackLabel: 'सत्यापित आधिकारिक संदर्भ',
      sourcesHeading: 'आधिकारिक ECI स्रोत',
      officialPortalsHeading: 'आधिकारिक ECI पोर्टल पर सत्यापित करें',
      retrievedHeading: 'सत्यापित आधिकारिक ECI संदर्भ',
      verifiedBadge: 'सत्यापित आधिकारिक संदर्भ',
      unverifiedBadge: 'लाइव सत्यापन आवश्यक',
      sourceLabel: 'आधिकारिक स्रोत',
      systemNoticeLabel: 'निर्देशित संदर्भ सूचना',
      systemNoticeBody:
        'नवीनतम जानकारी के लिए कृपया चुनाव गाइड देखें या आधिकारिक ECI पोर्टल पर जाएँ।',
      systemNoticeCta: 'चुनाव गाइड देखें',
      groundingTitle: 'आधिकारिक स्रोत',
      groundingSubtitle: 'उत्तर भारत निर्वाचन आयोग के सत्यापित पोर्टलों पर आधारित हैं:',
      plannedTitle: 'PollPath कैसे मदद करता है',
      plannedItems: [
        'आधिकारिक ECI प्रक्रिया मार्गदर्शन',
        'फॉर्म 6, 7 और 8 की सरल व्याख्या',
        'English एवं हिंदी दोनों भाषाओं में सहायता',
        'आधिकारिक .gov.in पोर्टलों के सीधे लिंक',
      ],
      securityNote: 'स्वतंत्र एवं निष्पक्ष नागरिक जानकारी।',
    },
    process: {
      eyebrow: 'चुनाव गाइड',
      title: 'चुनाव प्रक्रिया कैसे काम करती है',
      subtitle:
        'मतदाता पात्रता से लेकर आधिकारिक परिणाम देखने तक वे पाँच प्रमुख चरण जो हर भारतीय नागरिक को जानने चाहिए।',
      viewDetails: 'विवरण देखें',
      activeLabel: 'वर्तमान में देखा जा रहा है',
      checklistHeading: 'मुख्य चरण और जानकारी',
      docsHeading: 'उपयोगी फॉर्म / संदर्भ',
      officialActionPrefix: 'आधिकारिक पोर्टल',
      stages: [
        {
          id: 'eligibility',
          icon: 'userCheck',
          stepNumber: '01',
          title: 'मतदाता पात्रता',
          shortDesc:
            'जानें कि भारत में संवैधानिक नियमों के अंतर्गत मतदाता सूची में नाम जुड़वाने के लिए कौन पात्र है।',
          summary:
            'प्रत्येक भारतीय नागरिक जो आयु, नागरिकता और सामान्य निवास की शर्तें पूरी करता है, वह अपने निर्वाचन क्षेत्र की मतदाता सूची में पंजीकरण का अधिकार रखता है (बशर्ते कानून द्वारा अयोग्य न हो)।',
          checklist: [
            'भारत का नागरिक होना आवश्यक है।',
            'निर्धारित अर्हता तिथि पर आयु कम से कम 18 वर्ष होनी चाहिए।',
            'उस निर्वाचन क्षेत्र का सामान्य निवासी होना आवश्यक है जहाँ पंजीकरण कराना है।',
            'लागू चुनाव कानूनों के अंतर्गत अयोग्य न हो।',
            'वर्ष में एकाधिक अर्हता तिथियाँ उपलब्ध हैं ताकि नए 18+ नागरिक समय पर पंजीकरण करा सकें — वर्तमान तिथियाँ ECI पोर्टल पर सत्यापित करें।',
          ],
          forms: ['अर्हता तिथि जानकारी (ECI)', 'आयु व पते के प्रमाण के दिशानिर्देश'],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'वोटर्स पोर्टल पर पात्रता जांचें',
        },
        {
          id: 'registration',
          icon: 'fileText',
          stepNumber: '02',
          title: 'मतदाता पंजीकरण',
          shortDesc:
            'पहली बार नाम जुड़वाने के लिए फॉर्म 6 ऑनलाइन या स्थानीय BLO के माध्यम से जमा करें।',
          summary:
            'पात्र नागरिक आधिकारिक वोटर्स सर्विसेज पोर्टल से ऑनलाइन या निर्वाचन पंजीकरण अधिकारी (ERO) / बूथ लेवल अधिकारी (BLO) के माध्यम से ऑफलाइन आवेदन कर सकते हैं।',
          checklist: [
            'नए मतदाता पंजीकरण के लिए फॉर्म 6 का उपयोग करें। पता स्थानांतरण, मौजूदा मतदाता सूची विवरणों में सुधार, प्रतिस्थापन EPIC और दिव्यांगजन (PwD) चिह्नांकन के लिए वर्तमान ECI नियमों के अनुसार फॉर्म 8 का उपयोग करें (नवीनतम विवरण voters.eci.gov.in पर सत्यापित करें)।',
            'हालिया पासपोर्ट आकार की फोटो, आयु प्रमाण और पते का वैध प्रमाण अपलोड करें।',
            'आवेदन की स्थिति ट्रैक करने के लिए अपना रेफ़रेंस नंबर सुरक्षित रखें।',
            'अंतिम स्वीकृति से पहले BLO विवरणों का सत्यापन कर सकते हैं।',
            'स्वीकृति के बाद आपका EPIC (वोटर आईडी) और डिजिटल e-EPIC आधिकारिक माध्यमों से उपलब्ध हो जाएगा।',
          ],
          forms: [
            'फॉर्म 6 — नया मतदाता पंजीकरण',
            'फॉर्म 6A — प्रवासी भारतीय (NRI) मतदाता',
            'फॉर्म 8 — पता स्थानांतरण / सुधार / प्रतिस्थापन EPIC / PwD चिह्नांकन',
          ],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'वोटर्स सर्विसेज पोर्टल खोलें',
        },
        {
          id: 'verification',
          icon: 'searchCheck',
          stepNumber: '03',
          title: 'मतदाता सूची सत्यापन',
          shortDesc:
            'मतदान दिवस से पहले अपना नाम, मतदान केंद्र और EPIC विवरण सुनिश्चित करें।',
          summary:
            'केवल वोटर आईडी कार्ड होना ही पर्याप्त नहीं है — मतदान के लिए आपका नाम वर्तमान मतदाता सूची में होना आवश्यक है। समय पर जांचें और आवश्यकता होने पर सुधार कराएं।',
          checklist: [
            'आधिकारिक पोर्टल (voters.eci.gov.in) पर अपने EPIC नंबर या व्यक्तिगत विवरण से मतदाता सूची में नाम खोजें (मोबाइल नंबर से खोज आधिकारिक ECI पोर्टल पर उपलब्ध विकल्पों पर निर्भर करती है)।',
            'नाम की वर्तनी, संबंधी का नाम, आयु, निर्वाचन क्षेत्र और मतदान केंद्र की जांच करें।',
            'पता स्थानांतरण, मौजूदा विवरणों में सुधार या प्रतिस्थापन EPIC के लिए फॉर्म 8 का उपयोग करें।',
            'प्रस्तावित नाम जोड़ने पर आपत्ति दर्ज करने या मतदाता सूची से नाम हटाने के लिए फॉर्म 7 का उपयोग करें, जिसमें मतदाता द्वारा स्वयं का नाम हटाने का अनुरोध भी शामिल है।',
            'किसी भी आगामी चुनाव से पहले अंतिम प्रकाशित सूची में पुनः सत्यापन करें।',
          ],
          forms: ['फॉर्म 8 — सुधार / स्थानांतरण / प्रतिस्थापन', 'फॉर्म 7 — विलोपन / आपत्ति'],
          link: OFFICIAL_LINKS.voters,
          linkLabel: 'आधिकारिक मतदाता सूची जांचें',
        },
        {
          id: 'polling',
          icon: 'vote',
          stepNumber: '04',
          title: 'मतदान दिवस मार्गदर्शन',
          shortDesc:
            'जानें क्या साथ ले जाएं, मतदान केंद्र के अंदर क्या होता है और EVM/VVPAT कैसे कार्य करते हैं।',
          summary:
            'मतदान केंद्र शांतिपूर्ण, सुगम और गोपनीय मतदान के लिए व्यवस्थित होते हैं। मान्य फोटो पहचान पत्र साथ रखें और मतदान अधिकारियों के निर्देशों का पालन करें।',
          checklist: [
            'अपने मतदान केंद्र का पता और आधिकारिक मतदान समय पहले से देख लें।',
            'EPIC कार्ड या उस चुनाव के लिए ECI द्वारा अनुमत कोई अन्य फोटो पहचान पत्र साथ रखें।',
            'अधिकारी सूची में आपका नाम जांचते हैं, अमिट स्याही लगाते हैं और रजिस्टर पर हस्ताक्षर लेते हैं।',
            'मतदान कक्ष में EVM पर बटन दबाने पर VVPAT स्क्रीन पर कुछ सेकंड के लिए आपकी पर्ची दिखाई देती है।',
            'किसी भी सूचीबद्ध उम्मीदवार को वोट न देने के लिए बैलट पर NOTA का निष्पक्ष विकल्प उपलब्ध रहता है।',
          ],
          forms: ['EVM एवं VVPAT नागरिक मार्गदर्शिका', 'मान्य फोटो पहचान पत्र सूची (ECI)'],
          link: OFFICIAL_LINKS.eci,
          linkLabel: 'eci.gov.in पर दिशानिर्देश पढ़ें',
        },
        {
          id: 'results',
          icon: 'barChart',
          stepNumber: '05',
          title: 'चुनाव परिणाम जानकारी',
          shortDesc:
            'समझें कि मतगणना कैसे होती है और केवल सत्यापित आधिकारिक पोर्टल पर भरोसा करें।',
          summary:
            'आधिकारिक मतगणना दिवस पर रिटर्निंग अधिकारी, उम्मीदवारों के एजेंट और चुनाव आयोग के पर्यवेक्षकों की निगरानी में मतों की गिनती होती है।',
          checklist: [
            'निर्धारित नियमों के अनुसार डाक मतपत्रों (Postal Ballots) की गिनती की जाती है।',
            'नामित मतगणना कक्षों में EVM कंट्रोल यूनिट के मतों की चरणवार गणना होती है।',
            'नियमानुसार चयनित मतदान केंद्रों की VVPAT पर्चियों का अनिवार्य मिलान किया जाता है।',
            'रीयल-टाइम रुझान और घोषित परिणाम केवल results.eci.gov.in पर देखें।',
            'सोशल मीडिया पर असत्यापित स्क्रीनशॉट या अफवाहों से बचें।',
          ],
          forms: ['मतगणना प्रक्रिया मैनुअल (ECI)', 'आधिकारिक परिणाम पोर्टल'],
          link: OFFICIAL_LINKS.results,
          linkLabel: 'आधिकारिक परिणाम पोर्टल देखें',
        },
      ],
    },
    timeline: {
      eyebrow: 'इंटरैक्टिव समय-सीमा',
      title: 'चुनाव चक्र के प्रमुख चरण',
      subtitle:
        'भारतीय चुनाव के मानक क्रम को देखें। PollPath कोई वास्तविक तारीख नहीं गढ़ता — नीचे सभी बिंदु स्पष्ट रूप से उदाहरण या आधिकारिक सत्यापन बिंदु के रूप में चिह्नित हैं।',
      disclaimerTitle: 'पारदर्शिता सूचना: केवल उदाहरणात्मक क्रम',
      disclaimerBody:
        '"चरण T-0 (उदाहरण)" जैसे लेबल केवल प्रक्रिया का सामान्य क्रम दिखाते हैं। वास्तविक चुनाव तिथियाँ, नामांकन अवधि और मतदान दिवस केवल भारत निर्वाचन आयोग की आधिकारिक अधिसूचना पर ही मान्य हैं।',
      legendExample: 'उदाहरणात्मक क्रम (आधिकारिक तिथि नहीं)',
      legendOfficial: 'आधिकारिक ECI अधिसूचना आवश्यक',
      filters: [
        { id: 'all', label: 'सभी चरण' },
        { id: 'example', label: 'उदाहरण चरण' },
        { id: 'official', label: 'आधिकारिक बिंदु' },
      ],
      badgeExample: 'केवल उदाहरण',
      badgeOfficial: 'आधिकारिक सत्यापन',
      prevBtn: 'पिछला चरण',
      nextBtn: 'अगला चरण',
      verifyLinkLabel: 'आधिकारिक ECI अधिसूचनाएँ देखें',
      stages: [
        {
          id: 'roll-revision',
          order: 1,
          type: 'official',
          dateLabel: 'निरंतर प्रक्रिया · ECI कार्यक्रम जांचें',
          title: 'मतदाता सूची संक्षिप्त पुनरीक्षण',
          tag: 'चुनाव पूर्व',
          description:
            'चुनाव की घोषणा से पहले नागरिक फॉर्म 6, 7 या 8 के माध्यम से नाम जोड़ सकते हैं, सुधार कर सकते हैं या विवरण सत्यापित कर सकते हैं।',
          actionTip: 'अपने राज्य की सक्रिय पुनरीक्षण तिथियाँ सीधे voters.eci.gov.in पर जांचें।',
          sourceUrl: OFFICIAL_LINKS.voters,
        },
        {
          id: 'announcement',
          order: 2,
          type: 'official',
          dateLabel: 'आधिकारिक प्रेस नोट · यहाँ निर्धारित नहीं',
          title: 'चुनाव घोषणा एवं आदर्श आचार संहिता',
          tag: 'अधिसूचना',
          description:
            'भारत निर्वाचन आयोग चुनाव कार्यक्रम की सार्वजनिक घोषणा करता है। इसी के साथ आदर्श आचार संहिता (MCC) लागू हो जाती है।',
          actionTip: 'केवल eci.gov.in या आधिकारिक राजपत्र में प्रकाशित तिथियों को ही सत्य मानें।',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'nomination',
          order: 3,
          type: 'example',
          dateLabel: 'चरण A · उदाहरण अवधि (T − 28 दिन)',
          title: 'अधिसूचना एवं नामांकन प्रक्रिया',
          tag: 'उदाहरण क्रम',
          description:
            'यह उदाहरणात्मक चरण दर्शाता है कि औपचारिक अधिसूचना जारी होने पर उम्मीदवार रिटर्निंग अधिकारी के समक्ष नामांकन दाखिल करते हैं।',
          actionTip: 'यह सापेक्ष चिह्न (T − 28 दिन) केवल उदाहरण है — वास्तविक चुनाव तिथि नहीं।',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'scrutiny',
          order: 4,
          type: 'example',
          dateLabel: 'चरण B · उदाहरण अवधि (T − 20 दिन)',
          title: 'नामांकन जांच एवं नाम वापसी',
          tag: 'उदाहरण क्रम',
          description:
            'नामांकन पत्रों की कानूनी जांच की जाती है और फिर नाम वापसी की अवधि के बाद अंतिम उम्मीदवार सूची प्रकाशित होती है।',
          actionTip: 'वास्तविक समय-सीमा चुनाव प्रकार के अनुसार बदलती है; आधिकारिक राजपत्र जांचें।',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'campaign',
          order: 5,
          type: 'example',
          dateLabel: 'चरण C · प्रचार समाप्ति (T − 48 घंटे)',
          title: 'चुनाव प्रचार एवं मौन अवधि',
          tag: 'उदाहरण क्रम',
          description:
            'सार्वजनिक प्रचार आचार संहिता के नियमों के अंतर्गत होता है और मतदान समाप्ति से पूर्व वैधानिक मौन अवधि में बंद हो जाता है।',
          actionTip: 'अपने क्षेत्र के मतदान समय की पुष्टि आधिकारिक जिला चुनाव सूचना से करें।',
          sourceUrl: OFFICIAL_LINKS.eci,
        },
        {
          id: 'poll-day',
          order: 6,
          type: 'example',
          dateLabel: 'दिन T · मतदान दिवस (उदाहरण लेबल)',
          title: 'मतदान दिवस (वोट डालना)',
          tag: 'उदाहरण क्रम',
          description:
            'पंजीकृत मतदाता मान्य फोटो पहचान पत्र लेकर अपने मतदान केंद्र पर जाते हैं और EVM/VVPAT के माध्यम से गोपनीय मतदान करते हैं।',
          actionTip: 'उदाहरण लेबल पर निर्भर न रहें। अपना वास्तविक मतदान दिन voters.eci.gov.in पर जांचें।',
          sourceUrl: OFFICIAL_LINKS.voters,
        },
        {
          id: 'counting',
          order: 7,
          type: 'official',
          dateLabel: 'आधिकारिक मतगणना दिवस · पोर्टल जांचें',
          title: 'मतगणना एवं परिणाम घोषणा',
          tag: 'आधिकारिक परिणाम',
          description:
            'रिटर्निंग अधिकारी डाक मतपत्रों, EVM मतों और आवश्यक VVPAT सत्यापन की देखरेख कर आधिकारिक परिणाम घोषित करते हैं।',
          actionTip: 'आधिकारिक परिणाम केवल results.eci.gov.in पर ही देखें।',
          sourceUrl: OFFICIAL_LINKS.results,
        },
      ],
    },
    guidance: {
      eyebrow: 'मतदाता मार्गदर्शन',
      title: 'नागरिकों के लिए चरणबद्ध चेकलिस्ट',
      subtitle:
        'चाहे आप पहली बार मतदान कर रहे हों या अपना विवरण अपडेट कर रहे हों — ये सरल चरण आपकी तैयारी आसान बनाते हैं।',
      steps: [
        {
          num: '01',
          title: 'पात्रता की पुष्टि करें',
          desc: 'सुनिश्चित करें कि आप भारतीय नागरिक हैं, अर्हता तिथि पर 18+ वर्ष के हैं और क्षेत्र के सामान्य निवासी हैं।',
        },
        {
          num: '02',
          title: 'आवेदन जमा करें',
          desc: 'voters.eci.gov.in पर फोटो, आयु और पते के प्रमाण के साथ फॉर्म 6 भरें और रेफ़रेंस नंबर सहेजें।',
        },
        {
          num: '03',
          title: 'मतदाता सूची में जांचें',
          desc: 'मतदान दिवस से पहले अपना नाम, EPIC नंबर और सटीक मतदान केंद्र आधिकारिक पोर्टल पर सत्यापित करें।',
        },
        {
          num: '04',
          title: 'ज़िम्मेदारी से मतदान करें',
          desc: 'मान्य फोटो आईडी साथ रखें, VVPAT पर्ची देखें और परिणामों के लिए केवल आधिकारिक ECI स्रोतों पर भरोसा करें।',
        },
      ],
      firstTime: {
        badge: 'पहली बार मतदाता गाइड',
        title: '18 वर्ष के हुए? आपका पहला मतदान अब सरल है',
        description:
          'लोकतंत्र में आपकी पहली भागीदारी आसान है। आवेदन करने से पहले नीचे दी गई मुख्य बातें तैयार रखें।',
        points: [
          'आधिकारिक वोटर्स सर्विसेज पोर्टल पर फॉर्म 6 से ऑनलाइन आवेदन करें।',
          'आयु प्रमाण, पता प्रमाण और हालिया पासपोर्ट आकार की फोटो की स्पष्ट प्रति तैयार रखें।',
          'रेफ़रेंस आईडी से स्थिति ट्रैक करें और स्वीकृति पर अपना डिजिटल e-EPIC डाउनलोड करें।',
          'मतदान केंद्र पहले से जानें और मतदान दिवस पर मान्य फोटो पहचान पत्र साथ रखें।',
        ],
        cta: 'वोटर्स सर्विसेज पोर्टल पर जाएँ',
      },
      resourcesCard: {
        title: 'आधिकारिक आवेदन संसाधन',
        subtitle: 'voters.eci.gov.in पर उपलब्ध प्रमुख सेवाएँ',
        items: [
          { code: 'फॉर्म 6', label: 'नया मतदाता पंजीकरण', url: OFFICIAL_LINKS.voters },
          { code: 'फॉर्म 7', label: 'आपत्ति या नाम विलोपन अनुरोध', url: OFFICIAL_LINKS.voters },
          { code: 'फॉर्म 8', label: 'सुधार, पता परिवर्तन या प्रतिस्थापन EPIC', url: OFFICIAL_LINKS.voters },
          { code: 'e-EPIC', label: 'डिजिटल वोटर आईडी डाउनलोड', url: OFFICIAL_LINKS.voters },
          { code: 'सूची', label: 'मतदाता सूची में नाम खोजें', url: OFFICIAL_LINKS.voters },
        ],
      },
    },
    resources: {
      eyebrow: 'आधिकारिक संसाधन',
      title: 'विश्वसनीय सरकारी चुनाव पोर्टल',
      subtitle:
        'सत्यापित कार्यक्रम, मतदाता सेवाओं और घोषित परिणामों के लिए PollPath हमेशा भारत निर्वाचन आयोग के आधिकारिक पोर्टलों से जोड़ता है।',
      securityBanner:
        'सुरक्षा सुझाव: व्यक्तिगत जानकारी दर्ज करने से पहले हमेशा जांचें कि वेबसाइट का पता .gov.in पर समाप्त होता है।',
      openPortal: 'आधिकारिक पोर्टल खोलें',
      items: [
        {
          id: 'eci',
          title: 'भारत निर्वाचन आयोग',
          domain: 'www.eci.gov.in',
          url: OFFICIAL_LINKS.eci,
          badge: 'प्रमुख प्राधिकरण',
          description:
            'आधिकारिक प्रेस विज्ञप्तियाँ, चुनाव अधिसूचनाएँ, आदर्श आचार संहिता, प्रश्नोत्तर और संवैधानिक दिशानिर्देश।',
        },
        {
          id: 'voters',
          title: 'वोटर्स सर्विसेज पोर्टल',
          domain: 'voters.eci.gov.in',
          url: OFFICIAL_LINKS.voters,
          badge: 'नागरिक सेवाएँ',
          description:
            'फॉर्म 6 / 7 / 8 आवेदन, मतदाता सूची खोज, आवेदन ट्रैकिंग, मतदान केंद्र जानकारी और e-EPIC डाउनलोड।',
        },
        {
          id: 'results',
          title: 'चुनाव परिणाम पोर्टल',
          domain: 'results.eci.gov.in',
          url: OFFICIAL_LINKS.results,
          badge: 'सत्यापित परिणाम',
          description:
            'ECI द्वारा सीधे प्रकाशित निर्वाचन क्षेत्रवार मतगणना रुझान और आधिकारिक रूप से घोषित चुनाव परिणाम।',
        },
      ],
    },
    footer: {
      aboutTitle: 'PollPath के बारे में',
      aboutText:
        'PollPath (चुनाव प्रक्रिया और समय-सीमा सहायक) ओपन एजेंटिक वेब चैलेंज के लिए बनाया गया एक निष्पक्ष नागरिक-तकनीक प्रोटोटाइप है, जिसका उद्देश्य भारतीय चुनाव प्रक्रियाओं को सरल और सत्यापित रूप में प्रस्तुत करना है।',
      quickLinksTitle: 'नेविगेशन',
      officialTitle: 'आधिकारिक ECI पोर्टल',
      disclaimerTitle: 'अस्वीकरण एवं निष्पक्षता सूचना',
      disclaimerText:
        'PollPath एक स्वतंत्र शैक्षिक प्रोटोटाइप है और यह भारत निर्वाचन आयोग (ECI) या किसी भी सरकारी संस्था से संबद्ध या समर्थित नहीं है। PollPath किसी भी राजनीतिक दल, उम्मीदवार या विचारधारा का समर्थन या विरोध नहीं करता। आधिकारिक तिथियों और नियमों की पुष्टि हमेशा .gov.in पोर्टलों पर करें।',
      copyright: '© 2026 PollPath · ओपन एजेंटिक वेब चैलेंज प्रोटोटाइप',
      builtNote: 'स्वतंत्र · निष्पक्ष · कोई काल्पनिक डेटा नहीं',
    },
  },
}
