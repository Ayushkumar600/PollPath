import { useEffect, useRef, useState } from 'react'
import { OFFICIAL_LINKS } from '../data/content'
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  InfoIcon,
  LoaderIcon,
  LockIcon,
  MessageSquareIcon,
  RefreshIcon,
  SendIcon,
  SparklesIcon,
  TrashIcon,
} from './Icons'

export default function AiAssistantSection({
  content,
  messages,
  isSending,
  health,
  onRefreshHealth,
  onSendMessage,
  onClearMessages,
}) {
  const [inputValue, setInputValue] = useState('')
  const historyEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (messages.length > 0 && historyEndRef.current) {
      historyEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed || isSending) return
    onSendMessage(trimmed)
    setInputValue('')
    inputRef.current?.focus()
  }

  const handleSuggestedClick = (question) => {
    if (isSending) return
    onSendMessage(question)
  }

  const groundingDomains = [
    { label: 'www.eci.gov.in', url: OFFICIAL_LINKS.eci },
    { label: 'voters.eci.gov.in', url: OFFICIAL_LINKS.voters },
    { label: 'results.eci.gov.in', url: OFFICIAL_LINKS.results },
  ]

  const aiStatus = health.ai
  const connectionText =
    health.status === 'checking'
      ? content.assistant.healthChecking
      : health.status === 'offline'
        ? content.assistant.healthOffline
        : aiStatus?.reachable && aiStatus?.modelAvailable
          ? content.assistant.aiOnline
          : aiStatus && (!aiStatus.reachable || !aiStatus.modelAvailable)
            ? content.assistant.aiOffline
            : content.assistant.healthOnline

  const connectionClass =
    health.status === 'checking'
      ? 'health-pill--checking'
      : health.status === 'offline'
        ? 'health-pill--offline'
        : aiStatus && (!aiStatus.reachable || !aiStatus.modelAvailable)
          ? 'status-pill--pending'
          : 'health-pill--online'

  return (
    <section id="assistant" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <SparklesIcon size={14} />
            {content.assistant.eyebrow}
          </span>
          <h2 className="section-title">{content.assistant.title}</h2>
          <p className="section-subtitle">{content.assistant.subtitle}</p>
        </div>

        <div className="assistant-grid">
          {/* Main Chat Workspace */}
          <div className="chat-card" aria-label={content.assistant.title}>
            <div className="chat-card__header">
              <div className="chat-card__identity">
                <div className="chat-card__avatar" aria-hidden="true">
                  <MessageSquareIcon size={18} />
                </div>
                <div>
                  <div className="chat-card__title-row">
                    <span className="chat-card__title">PollPath Assistant</span>
                    <span
                      className={`status-pill health-pill ${connectionClass}`}
                      role="status"
                      aria-live="polite"
                    >
                      <span className="status-pill__dot" aria-hidden="true" />
                      {connectionText}
                    </span>
                  </div>
                  <p className="chat-card__sub">{content.assistant.historyTitle}</p>
                </div>
              </div>

              <div className="chat-card__header-actions">
                <button
                  type="button"
                  className="btn-icon-text"
                  onClick={onRefreshHealth}
                  disabled={health.status === 'checking'}
                  aria-label={content.assistant.healthRetryAria}
                >
                  <RefreshIcon
                    size={14}
                    className={health.status === 'checking' ? 'icon-spin' : ''}
                  />
                  <span>{content.assistant.healthRetry}</span>
                </button>

                {messages.length > 0 && (
                  <button
                    type="button"
                    className="btn-icon-text"
                    onClick={onClearMessages}
                    aria-label={content.assistant.clearAria}
                  >
                    <TrashIcon size={15} />
                    <span>{content.assistant.clearButton}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Conversation History Area */}
            <div
              className="chat-history"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.length === 0 ? (
                <div className="chat-empty">
                  <div className="chat-empty__icon" aria-hidden="true">
                    <SparklesIcon size={24} />
                  </div>
                  <h3 className="chat-empty__title">{content.assistant.emptyTitle}</h3>
                  <p className="chat-empty__text">{content.assistant.emptyText}</p>
                </div>
              ) : (
                <div className="chat-messages">
                  {messages.map((msg) => (
                    <div key={msg.id} className="chat-exchange animate-panel">
                      <div className="chat-bubble chat-bubble--user">
                        <div className="chat-bubble__meta">
                          <span>{content.assistant.userLabel}</span>
                          <time dateTime={msg.isoTime}>{msg.timeLabel}</time>
                        </div>
                        <p className="chat-bubble__text">{msg.text}</p>
                      </div>

                      {msg.state === 'loading' && (
                        <div className="chat-system-notice chat-system-notice--loading" role="status">
                          <div className="chat-system-notice__head">
                            <LoaderIcon size={16} />
                            <span>{content.assistant.loadingLabel}</span>
                          </div>
                          <p>{content.assistant.loadingBody}</p>
                        </div>
                      )}

                      {msg.state === 'not_implemented' && (
                        <div className="chat-system-notice chat-system-notice--501" role="status">
                          <div className="chat-system-notice__head">
                            <InfoIcon size={16} />
                            <span>{content.assistant.notImplementedLabel}</span>
                          </div>
                          <p>{content.assistant.notImplementedBody}</p>

                          {msg.retrieval?.unverifiedNotice && (
                            <div className="retrieval-warning" role="note">
                              <span className="retrieval-badge retrieval-badge--unverified">
                                {content.assistant.unverifiedBadge}
                              </span>
                              <p>{msg.retrieval.unverifiedNotice}</p>
                            </div>
                          )}

                          {Array.isArray(msg.retrieval?.verifiedMatches) &&
                            msg.retrieval.verifiedMatches.length > 0 && (
                              <div className="retrieval-list">
                                <span className="retrieval-list__heading">
                                  {content.assistant.retrievedHeading}
                                </span>
                                {msg.retrieval.verifiedMatches.map((ref) => (
                                  <article key={ref.id} className="retrieval-card">
                                    <div className="retrieval-card__top">
                                      <span className="retrieval-badge retrieval-badge--verified">
                                        <CheckCircleIcon size={12} />
                                        {content.assistant.verifiedBadge}
                                      </span>
                                      <a
                                        href={ref.source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="retrieval-card__source"
                                      >
                                        <span>{ref.source.domain}</span>
                                        <ExternalLinkIcon size={12} />
                                      </a>
                                    </div>
                                    <h4 className="retrieval-card__title">{ref.title}</h4>
                                    <p className="retrieval-card__summary">{ref.summary}</p>
                                    <p className="retrieval-card__note">{ref.verificationNote}</p>
                                  </article>
                                ))}
                              </div>
                            )}

                          <a href="#election-guide" className="chat-system-notice__link">
                            {content.assistant.systemNoticeCta}
                            <ArrowRightIcon size={14} />
                          </a>
                        </div>
                      )}

                      {msg.state === 'api_error' && (
                        <div className="chat-system-notice chat-system-notice--error" role="alert">
                          <div className="chat-system-notice__head">
                            <AlertCircleIcon size={16} />
                            <span>{content.assistant.apiErrorLabel}</span>
                          </div>
                          <p>
                            {msg.errorCode === 'OLLAMA_UNAVAILABLE' ||
                            msg.errorCode === 'OLLAMA_MODEL_NOT_FOUND' ||
                            msg.errorCode === 'OLLAMA_TIMEOUT' ||
                            msg.errorCode === 'OLLAMA_EMPTY_RESPONSE'
                              ? content.assistant.apiErrorFallback
                              : msg.serverMessage || content.assistant.apiErrorFallback}
                          </p>

                          {Array.isArray(msg.retrieval?.verifiedMatches) &&
                            msg.retrieval.verifiedMatches.length > 0 && (
                              <div className="retrieval-list">
                                <span className="retrieval-list__heading">
                                  {content.assistant.retrievedHeading}
                                </span>
                                {msg.retrieval.verifiedMatches.map((ref) => (
                                  <article key={ref.id} className="retrieval-card">
                                    <div className="retrieval-card__top">
                                      <span className="retrieval-badge retrieval-badge--verified">
                                        <CheckCircleIcon size={12} />
                                        {content.assistant.verifiedBadge}
                                      </span>
                                      <a
                                        href={ref.source.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="retrieval-card__source"
                                      >
                                        <span>{ref.source.domain}</span>
                                        <ExternalLinkIcon size={12} />
                                      </a>
                                    </div>
                                    <h4 className="retrieval-card__title">{ref.title}</h4>
                                    <p className="retrieval-card__summary">{ref.summary}</p>
                                  </article>
                                ))}
                              </div>
                            )}
                        </div>
                      )}

                      {msg.state === 'network_error' && (
                        <div className="chat-system-notice chat-system-notice--error" role="alert">
                          <div className="chat-system-notice__head">
                            <AlertCircleIcon size={16} />
                            <span>{content.assistant.networkErrorLabel}</span>
                          </div>
                          <p>{content.assistant.networkErrorBody}</p>
                        </div>
                      )}

                      {msg.state === 'answered' && msg.answer && (
                        <div
                          className={`chat-system-notice ${
                            msg.generatedByAi
                              ? 'chat-system-notice--answer'
                              : 'chat-system-notice--501'
                          }`}
                          role="status"
                        >
                          <div className="chat-system-notice__head">
                            {msg.generatedByAi ? (
                              <CheckCircleIcon size={16} />
                            ) : (
                              <InfoIcon size={16} />
                            )}
                            <span>
                              {msg.generatedByAi
                                ? content.assistant.answerLabel
                                : msg.answerSource === 'guardrail_unsupported_detail'
                                  ? content.assistant.unsupportedDetailLabel
                                  : msg.answerSource === 'verified_reference_fallback'
                                    ? content.assistant.validationFallbackLabel
                                    : content.assistant.guardrailLabel}
                            </span>
                          </div>

                          {msg.retrieval?.containsUnverifiedOrLiveQuery &&
                            msg.retrieval?.unverifiedNotice && (
                              <div className="retrieval-warning" role="note">
                                <span className="retrieval-badge retrieval-badge--unverified">
                                  {content.assistant.unverifiedBadge}
                                </span>
                                <p>{msg.retrieval.unverifiedNotice}</p>
                              </div>
                            )}

                          <p className="chat-answer-text">{msg.answer}</p>

                          {Array.isArray(msg.citations) && msg.citations.length > 0 ? (
                            <div className="citation-block">
                              <span className="citation-block__label">
                                {content.assistant.sourcesHeading}
                              </span>
                              <ul className="citation-links">
                                {msg.citations.map((cite) => (
                                  <li key={`${cite.url}-${cite.title}`}>
                                    <a
                                      href={cite.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="citation-link"
                                    >
                                      <span>{cite.title}</span>
                                      <span className="citation-link__domain">
                                        {cite.domain}
                                        <ExternalLinkIcon size={12} />
                                      </span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            Array.isArray(msg.retrieval?.officialPortals) &&
                            msg.retrieval.officialPortals.length > 0 && (
                              <div className="citation-block">
                                <span className="citation-block__label">
                                  {content.assistant.officialPortalsHeading}
                                </span>
                                <ul className="citation-links">
                                  {msg.retrieval.officialPortals.map((portal) => (
                                    <li key={portal.url}>
                                      <a
                                        href={portal.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="citation-link"
                                      >
                                        <span>{portal.name}</span>
                                        <span className="citation-link__domain">
                                          {portal.domain}
                                          <ExternalLinkIcon size={12} />
                                        </span>
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                  <div ref={historyEndRef} />
                </div>
              )}
            </div>

            {/* Suggested Questions */}
            <div className="chat-suggestions">
              <span className="chat-suggestions__label">{content.assistant.suggestedLabel}</span>
              <div className="chat-suggestions__list">
                {content.assistant.suggested.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="suggestion-chip"
                    disabled={isSending}
                    onClick={() => handleSuggestedClick(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Composer */}
            <form className="chat-composer" onSubmit={handleSubmit}>
              <label htmlFor="assistant-input" className="sr-only">
                {content.assistant.inputLabel}
              </label>
              <input
                ref={inputRef}
                id="assistant-input"
                type="text"
                className="chat-composer__input"
                placeholder={content.assistant.inputPlaceholder}
                value={inputValue}
                disabled={isSending}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                className="btn btn--primary chat-composer__send"
                disabled={!inputValue.trim() || isSending}
              >
                <span>
                  {isSending ? content.assistant.sendingButton : content.assistant.sendButton}
                </span>
                {isSending ? <LoaderIcon size={15} /> : <SendIcon size={15} />}
              </button>
            </form>
          </div>

          {/* Right Context Sidebar */}
          <aside className="assistant-sidebar" aria-label="Assistant architecture info">
            <div className="sidebar-card">
              <h3 className="sidebar-card__title">{content.assistant.groundingTitle}</h3>
              <p className="sidebar-card__text">{content.assistant.groundingSubtitle}</p>
              <ul className="source-list">
                {groundingDomains.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      <span className="source-link__dot" aria-hidden="true" />
                      <span className="source-link__label">{item.label}</span>
                      <ExternalLinkIcon size={14} className="source-link__ext" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card sidebar-card--navy">
              <h3 className="sidebar-card__title">{content.assistant.plannedTitle}</h3>
              <ul className="roadmap-list">
                {content.assistant.plannedItems.map((item) => (
                  <li key={item}>
                    <CheckCircleIcon size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="sidebar-card__security">
                <LockIcon size={14} />
                <span>{content.assistant.securityNote}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
