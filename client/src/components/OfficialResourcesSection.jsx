import {
  BarChartIcon,
  ExternalLinkIcon,
  LandmarkIcon,
  ShieldCheckIcon,
  VoteIcon,
} from './Icons'

const RESOURCE_ICONS = {
  eci: LandmarkIcon,
  voters: VoteIcon,
  results: BarChartIcon,
}

export default function OfficialResourcesSection({ content }) {
  return (
    <section id="official-resources" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <ShieldCheckIcon size={14} />
            {content.resources.eyebrow}
          </span>
          <h2 className="section-title">{content.resources.title}</h2>
          <p className="section-subtitle">{content.resources.subtitle}</p>
        </div>

        <div className="resource-grid">
          {content.resources.items.map((item) => {
            const Icon = RESOURCE_ICONS[item.id] || LandmarkIcon
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-card__top">
                  <div className="resource-card__icon">
                    <Icon size={22} />
                  </div>
                  <span className="resource-card__badge">{item.badge}</span>
                </div>
                <h3 className="resource-card__title">{item.title}</h3>
                <span className="resource-card__domain">{item.domain}</span>
                <p className="resource-card__desc">{item.description}</p>
                <span className="resource-card__cta">
                  <span>{content.resources.openPortal}</span>
                  <ExternalLinkIcon size={15} />
                </span>
              </a>
            )
          })}
        </div>

        <div className="security-strip" role="note">
          <ShieldCheckIcon size={18} />
          <span>{content.resources.securityBanner}</span>
        </div>
      </div>
    </section>
  )
}
