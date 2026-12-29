import { OFFICIAL_LINKS } from '../data/content'
import { ExternalLinkIcon, PollPathLogo, ScaleIcon } from './Icons'

export default function Footer({ content }) {
  return (
    <footer id="about" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <div className="footer__brand">
              <PollPathLogo size={38} />
              <div>
                <div className="footer__brand-name">{content.brand.name}</div>
                <div className="footer__brand-sub">{content.brand.tagline}</div>
              </div>
            </div>
            <h2 className="footer__heading">{content.footer.aboutTitle}</h2>
            <p className="footer__text">{content.footer.aboutText}</p>
            <span className="footer__challenge">{content.brand.challengeBadge}</span>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{content.footer.quickLinksTitle}</h3>
            <ul className="footer__links">
              <li>
                <a href="#home">{content.nav.home}</a>
              </li>
              <li>
                <a href="#assistant">{content.assistant.eyebrow}</a>
              </li>
              <li>
                <a href="#election-guide">{content.nav.guide}</a>
              </li>
              <li>
                <a href="#timeline">{content.nav.timeline}</a>
              </li>
              <li>
                <a href="#voter-guidance">{content.guidance.eyebrow}</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{content.footer.officialTitle}</h3>
            <ul className="footer__links footer__links--external">
              <li>
                <a href={OFFICIAL_LINKS.eci} target="_blank" rel="noopener noreferrer">
                  <span>www.eci.gov.in</span>
                  <ExternalLinkIcon size={13} />
                </a>
              </li>
              <li>
                <a href={OFFICIAL_LINKS.voters} target="_blank" rel="noopener noreferrer">
                  <span>voters.eci.gov.in</span>
                  <ExternalLinkIcon size={13} />
                </a>
              </li>
              <li>
                <a href={OFFICIAL_LINKS.results} target="_blank" rel="noopener noreferrer">
                  <span>results.eci.gov.in</span>
                  <ExternalLinkIcon size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__disclaimer" role="note">
          <div className="footer__disclaimer-icon" aria-hidden="true">
            <ScaleIcon size={18} />
          </div>
          <div>
            <h3 className="footer__disclaimer-title">{content.footer.disclaimerTitle}</h3>
            <p className="footer__disclaimer-text">{content.footer.disclaimerText}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>{content.footer.copyright}</span>
          <span className="footer__note">{content.footer.builtNote}</span>
        </div>
      </div>
    </footer>
  )
}
