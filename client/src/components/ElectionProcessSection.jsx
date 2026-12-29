import { useState } from 'react'
import {
  BarChartIcon,
  CheckCircleIcon,
  CompassIcon,
  ExternalLinkIcon,
  FileTextIcon,
  SearchCheckIcon,
  UserCheckIcon,
  VoteIcon,
} from './Icons'

const ICON_MAP = {
  userCheck: UserCheckIcon,
  fileText: FileTextIcon,
  searchCheck: SearchCheckIcon,
  vote: VoteIcon,
  barChart: BarChartIcon,
}

export default function ElectionProcessSection({ content }) {
  const [selectedId, setSelectedId] = useState(content.process.stages[0].id)
  const activeStage =
    content.process.stages.find((stage) => stage.id === selectedId) ||
    content.process.stages[0]
  const ActiveIcon = ICON_MAP[activeStage.icon] || FileTextIcon

  return (
    <section id="election-guide" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <CompassIcon size={14} />
            {content.process.eyebrow}
          </span>
          <h2 className="section-title">{content.process.title}</h2>
          <p className="section-subtitle">{content.process.subtitle}</p>
        </div>

        {/* Interactive 5-Card Grid */}
        <div className="process-grid" role="tablist" aria-label={content.process.title}>
          {content.process.stages.map((stage) => {
            const Icon = ICON_MAP[stage.icon] || FileTextIcon
            const isSelected = stage.id === activeStage.id
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`tab-${stage.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${stage.id}`}
                className={`process-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(stage.id)}
              >
                <div className="process-card__top">
                  <div className="process-card__icon">
                    <Icon size={20} />
                  </div>
                  <span className="process-card__num">{stage.stepNumber}</span>
                </div>
                <h3 className="process-card__title">{stage.title}</h3>
                <p className="process-card__desc">{stage.shortDesc}</p>
                <span className="process-card__cta">
                  {isSelected ? content.process.activeLabel : content.process.viewDetails}
                </span>
              </button>
            )
          })}
        </div>

        {/* Detailed Stage Guide Panel */}
        <div
          key={activeStage.id}
          role="tabpanel"
          id={`panel-${activeStage.id}`}
          aria-labelledby={`tab-${activeStage.id}`}
          className="process-detail animate-panel"
        >
          <div className="process-detail__main">
            <div className="process-detail__header">
              <div className="process-detail__icon">
                <ActiveIcon size={22} />
              </div>
              <div>
                <span className="process-detail__step">
                  {content.process.eyebrow} · {activeStage.stepNumber}
                </span>
                <h3 className="process-detail__title">{activeStage.title}</h3>
              </div>
            </div>
            <p className="process-detail__summary">{activeStage.summary}</p>

            <h4 className="process-detail__subheading">{content.process.checklistHeading}</h4>
            <ul className="process-checklist">
              {activeStage.checklist.map((item) => (
                <li key={item}>
                  <CheckCircleIcon size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="process-detail__side">
            <h4 className="process-detail__subheading">{content.process.docsHeading}</h4>
            <ul className="doc-tag-list">
              {activeStage.forms.map((form) => (
                <li key={form} className="doc-tag">
                  <FileTextIcon size={15} />
                  <span>{form}</span>
                </li>
              ))}
            </ul>

            <a
              href={activeStage.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--navy process-detail__btn"
            >
              <span>{activeStage.linkLabel}</span>
              <ExternalLinkIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
