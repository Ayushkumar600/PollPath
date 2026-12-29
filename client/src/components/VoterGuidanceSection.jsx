import { OFFICIAL_LINKS } from '../data/content'
import {
  CheckCircleIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  UserCheckIcon,
} from './Icons'

export default function VoterGuidanceSection({ content }) {
  return (
    <section id="voter-guidance" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <UserCheckIcon size={14} />
            {content.guidance.eyebrow}
          </span>
          <h2 className="section-title">{content.guidance.title}</h2>
          <p className="section-subtitle">{content.guidance.subtitle}</p>
        </div>

        {/* 4 Step-by-Step Guidance Cards */}
        <div className="guidance-steps">
          {content.guidance.steps.map((step) => (
            <article key={step.num} className="step-card">
              <span className="step-card__num">{step.num}</span>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.desc}</p>
            </article>
          ))}
        </div>

        {/* First-Time Voter Spotlight + Official Application Resources */}
        <div className="guidance-split">
          <article className="spotlight-card">
            <div className="spotlight-card__badge">
              <GraduationCapIcon size={16} />
              <span>{content.guidance.firstTime.badge}</span>
            </div>
            <h3 className="spotlight-card__title">{content.guidance.firstTime.title}</h3>
            <p className="spotlight-card__desc">{content.guidance.firstTime.description}</p>
            <ul className="spotlight-list">
              {content.guidance.firstTime.points.map((pt) => (
                <li key={pt}>
                  <CheckCircleIcon size={17} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <a
              href={OFFICIAL_LINKS.voters}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--green spotlight-card__btn"
            >
              <span>{content.guidance.firstTime.cta}</span>
              <ExternalLinkIcon size={15} />
            </a>
          </article>

          <aside className="resources-mini-card">
            <h3 className="resources-mini-card__title">
              {content.guidance.resourcesCard.title}
            </h3>
            <p className="resources-mini-card__sub">
              {content.guidance.resourcesCard.subtitle}
            </p>
            <ul className="app-resource-list">
              {content.guidance.resourcesCard.items.map((item) => (
                <li key={item.code}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="app-resource-row"
                  >
                    <span className="app-resource-row__code">{item.code}</span>
                    <span className="app-resource-row__label">{item.label}</span>
                    <ChevronRightIcon size={16} className="app-resource-row__arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
