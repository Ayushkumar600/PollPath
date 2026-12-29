import { useState } from 'react'
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ExternalLinkIcon,
} from './Icons'

export default function TimelineSection({ content }) {
  const [filter, setFilter] = useState('all')
  const [selectedStageId, setSelectedStageId] = useState(content.timeline.stages[0].id)

  const filteredStages =
    filter === 'all'
      ? content.timeline.stages
      : content.timeline.stages.filter((stage) => stage.type === filter)

  const activeIndex = Math.max(
    0,
    filteredStages.findIndex((stage) => stage.id === selectedStageId),
  )
  const activeStage = filteredStages[activeIndex] || filteredStages[0]

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter)
    const nextList =
      nextFilter === 'all'
        ? content.timeline.stages
        : content.timeline.stages.filter((stage) => stage.type === nextFilter)
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedStageId)) {
      setSelectedStageId(nextList[0].id)
    }
  }

  const goPrev = () => {
    if (activeIndex > 0) setSelectedStageId(filteredStages[activeIndex - 1].id)
  }

  const goNext = () => {
    if (activeIndex < filteredStages.length - 1) {
      setSelectedStageId(filteredStages[activeIndex + 1].id)
    }
  }

  return (
    <section id="timeline" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <CalendarIcon size={14} />
            {content.timeline.eyebrow}
          </span>
          <h2 className="section-title">{content.timeline.title}</h2>
          <p className="section-subtitle">{content.timeline.subtitle}</p>
        </div>

        {/* Transparency Disclaimer Banner */}
        <div className="timeline-disclaimer" role="note">
          <div className="timeline-disclaimer__icon" aria-hidden="true">
            <AlertCircleIcon size={20} />
          </div>
          <div>
            <h3 className="timeline-disclaimer__title">{content.timeline.disclaimerTitle}</h3>
            <p className="timeline-disclaimer__body">{content.timeline.disclaimerBody}</p>
          </div>
        </div>

        {/* Toolbar: Legend + Filters */}
        <div className="timeline-toolbar">
          <div className="timeline-legend">
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--official" aria-hidden="true" />
              {content.timeline.legendOfficial}
            </span>
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--example" aria-hidden="true" />
              {content.timeline.legendExample}
            </span>
          </div>

          <div className="filter-pills" role="group" aria-label="Timeline filters">
            {content.timeline.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-pill ${filter === item.id ? 'is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => handleFilterChange(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Timeline Layout */}
        <div className="timeline-layout">
          <ol className="timeline-track">
            {filteredStages.map((stage) => {
              const isActive = stage.id === activeStage.id
              const isExample = stage.type === 'example'
              return (
                <li key={stage.id} className="timeline-item">
                  <button
                    type="button"
                    className={`timeline-node ${isActive ? 'is-active' : ''} ${
                      isExample ? 'timeline-node--example' : 'timeline-node--official'
                    }`}
                    aria-pressed={isActive}
                    onClick={() => setSelectedStageId(stage.id)}
                  >
                    <span className="timeline-node__marker" aria-hidden="true">
                      {stage.order}
                    </span>
                    <div className="timeline-node__body">
                      <div className="timeline-node__meta">
                        <span
                          className={`stage-badge ${
                            isExample ? 'stage-badge--example' : 'stage-badge--official'
                          }`}
                        >
                          {isExample
                            ? content.timeline.badgeExample
                            : content.timeline.badgeOfficial}
                        </span>
                        <span className="timeline-node__date">{stage.dateLabel}</span>
                      </div>
                      <span className="timeline-node__title">{stage.title}</span>
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* Active Stage Detail Card */}
          <div
            key={activeStage.id}
            className={`timeline-detail animate-panel ${
              activeStage.type === 'example'
                ? 'timeline-detail--example'
                : 'timeline-detail--official'
            }`}
          >
            <div className="timeline-detail__top">
              <span
                className={`stage-badge ${
                  activeStage.type === 'example'
                    ? 'stage-badge--example'
                    : 'stage-badge--official'
                }`}
              >
                {activeStage.type === 'example'
                  ? content.timeline.badgeExample
                  : content.timeline.badgeOfficial}
              </span>
              <span className="timeline-detail__tag">{activeStage.tag}</span>
            </div>

            <div className="timeline-detail__date">
              <ClockIcon size={15} />
              <span>{activeStage.dateLabel}</span>
            </div>

            <h3 className="timeline-detail__title">
              <span className="timeline-detail__num">0{activeStage.order}</span>
              {activeStage.title}
            </h3>

            <p className="timeline-detail__desc">{activeStage.description}</p>

            <div className="timeline-detail__tip">
              {activeStage.type === 'example' ? (
                <AlertCircleIcon size={16} />
              ) : (
                <CheckCircleIcon size={16} />
              )}
              <p>{activeStage.actionTip}</p>
            </div>

            <a
              href={activeStage.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="timeline-detail__link"
            >
              <span>{content.timeline.verifyLinkLabel}</span>
              <ExternalLinkIcon size={15} />
            </a>

            <div className="timeline-detail__nav">
              <button
                type="button"
                className="btn btn--outline"
                onClick={goPrev}
                disabled={activeIndex === 0}
              >
                <ArrowLeftIcon size={15} />
                <span>{content.timeline.prevBtn}</span>
              </button>
              <button
                type="button"
                className="btn btn--navy"
                onClick={goNext}
                disabled={activeIndex === filteredStages.length - 1}
              >
                <span>{content.timeline.nextBtn}</span>
                <ArrowRightIcon size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
