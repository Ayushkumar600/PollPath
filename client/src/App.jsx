import { useCallback, useEffect, useRef, useState } from 'react'
import AiAssistantSection from './components/AiAssistantSection'
import ElectionProcessSection from './components/ElectionProcessSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import OfficialResourcesSection from './components/OfficialResourcesSection'
import TimelineSection from './components/TimelineSection'
import VoterGuidanceSection from './components/VoterGuidanceSection'
import { CONTENT } from './data/content'
import { checkBackendHealth, queryAssistant } from './services/api'
import './styles/app.css'

const TRACKED_SECTIONS = ['home', 'election-guide', 'timeline', 'about']

function formatTimestamp(locale) {
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [messages, setMessages] = useState([])
  const [isSending, setIsSending] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [health, setHealth] = useState({
    status: 'checking',
    uptimeSeconds: null,
    environment: null,
    ai: null,
    errorMessage: null,
  })
  const queryAbortRef = useRef(null)

  const content = CONTENT[lang]

  // Keep HTML lang attribute aligned for accessibility and Devanagari rendering
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en'
  }, [lang])

  // Check Express backend health on mount
  const runHealthCheck = useCallback(async (signal) => {
    setHealth((prev) => ({
      ...prev,
      status: 'checking',
      errorMessage: null,
    }))

    const result = await checkBackendHealth(signal)
    if (result.aborted) return

    if (result.ok) {
      setHealth({
        status: 'online',
        uptimeSeconds: result.data?.uptimeSeconds ?? null,
        environment: result.data?.environment ?? null,
        ai: result.data?.ai || null,
        errorMessage: null,
      })
    } else {
      setHealth({
        status: 'offline',
        uptimeSeconds: null,
        environment: null,
        ai: null,
        errorMessage: result.message || 'Backend unavailable',
      })
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const timerId = setTimeout(() => {
      runHealthCheck(controller.signal)
    }, 0)
    return () => {
      clearTimeout(timerId)
      controller.abort()
    }
  }, [runHealthCheck])

  // Clean up any in-flight assistant request on unmount
  useEffect(() => {
    return () => {
      queryAbortRef.current?.abort()
    }
  }, [])

  // Track active navigation link on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.15, 0.4, 0.65] },
    )

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const sendAssistantQuestion = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || isSending) return

    const now = new Date()
    const messageId = `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`

    // Build compact recent history for elliptical follow-up questions
    const history = messages
      .filter((msg) => msg.state === 'answered' && msg.answer)
      .slice(-2)
      .flatMap((msg) => [
        { role: 'user', content: msg.text },
        { role: 'assistant', content: msg.answer },
      ])

    setMessages((prev) => [
      ...prev,
      {
        id: messageId,
        text: trimmed,
        isoTime: now.toISOString(),
        timeLabel: formatTimestamp(lang),
        state: 'loading',
        httpStatus: null,
        errorCode: null,
        serverMessage: null,
        answer: null,
        answerSource: null,
        generatedByAi: false,
        model: null,
        citations: [],
        officialPortals: [],
        retrieval: null,
      },
    ])

    setIsSending(true)
    const controller = new AbortController()
    queryAbortRef.current = controller

    const result = await queryAssistant(trimmed, lang, history, controller.signal)
    if (queryAbortRef.current === controller) {
      queryAbortRef.current = null
    }
    setIsSending(false)

    if (result.aborted) return

    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg

        if (result.ok) {
          return {
            ...msg,
            state: 'answered',
            httpStatus: result.status,
            serverMessage: result.data?.message || null,
            answer: typeof result.data?.answer === 'string' ? result.data.answer : null,
            answerSource: result.data?.answerSource || null,
            generatedByAi: Boolean(result.data?.generatedByAi),
            model: result.data?.model || null,
            citations: Array.isArray(result.data?.citations) ? result.data.citations : [],
            officialPortals: Array.isArray(result.data?.officialPortals)
              ? result.data.officialPortals
              : [],
            retrieval: result.data?.retrieval || null,
          }
        }

        if (result.errorType === 'not_implemented') {
          return {
            ...msg,
            state: 'not_implemented',
            httpStatus: result.status,
            serverMessage: result.message,
            officialPortals: result.officialPortals || [],
            retrieval: result.retrieval || null,
          }
        }

        if (result.errorType === 'network') {
          return {
            ...msg,
            state: 'network_error',
            httpStatus: null,
            serverMessage: result.message,
          }
        }

        return {
          ...msg,
          state: 'api_error',
          httpStatus: result.status ?? null,
          errorCode: result.errorCode || null,
          serverMessage: result.message,
          officialPortals: result.officialPortals || [],
          retrieval: result.retrieval || null,
        }
      }),
    )

    // Keep the backend health indicator aligned with actual reachability
    if (result.errorType === 'network') {
      setHealth({
        status: 'offline',
        uptimeSeconds: null,
        environment: null,
        ai: null,
        errorMessage: result.message,
      })
    } else if (result.errorCode === 'OLLAMA_UNAVAILABLE' || result.errorCode === 'OLLAMA_MODEL_NOT_FOUND') {
      setHealth((prev) => ({
        ...prev,
        status: 'online',
        ai: {
          ...(prev.ai || {}),
          provider: 'ollama',
          reachable: result.errorCode === 'OLLAMA_MODEL_NOT_FOUND',
          modelAvailable: false,
        },
      }))
    } else if (health.status === 'offline') {
      runHealthCheck()
    }
  }

  const handleAskFromHero = (text) => {
    const assistantEl = document.getElementById('assistant')
    assistantEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    sendAssistantQuestion(text)
  }

  const handleClearMessages = () => {
    queryAbortRef.current?.abort()
    queryAbortRef.current = null
    setIsSending(false)
    setMessages([])
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        {content.nav.skipToMain}
      </a>

      <Navbar
        content={content}
        lang={lang}
        onLangChange={setLang}
        activeSection={activeSection}
      />

      <main id="main-content">
        <HeroSection content={content} onAskFromHero={handleAskFromHero} />

        <AiAssistantSection
          content={content}
          messages={messages}
          isSending={isSending}
          health={health}
          onRefreshHealth={() => runHealthCheck()}
          onSendMessage={sendAssistantQuestion}
          onClearMessages={handleClearMessages}
        />

        <ElectionProcessSection content={content} />

        <TimelineSection content={content} />

        <VoterGuidanceSection content={content} />

        <OfficialResourcesSection content={content} />
      </main>

      <Footer content={content} />
    </>
  )
}
