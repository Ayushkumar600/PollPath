import { useEffect, useState } from 'react'
import { CloseIcon, GlobeIcon, MenuIcon, PollPathLogo } from './Icons'

export default function Navbar({ content, lang, onLangChange, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const navItems = [
    { id: 'home', href: '#home', label: content.nav.home },
    { id: 'election-guide', href: '#election-guide', label: content.nav.guide },
    { id: 'timeline', href: '#timeline', label: content.nav.timeline },
    { id: 'about', href: '#about', label: content.nav.about },
  ]

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={`${content.brand.name} — ${content.brand.tagline}`}>
          <PollPathLogo size={36} />
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">{content.brand.name}</span>
            <span className="navbar__brand-sub">{content.brand.tagline}</span>
          </div>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div
            className="lang-toggle"
            role="group"
            aria-label={content.nav.langLabel}
          >
            <GlobeIcon size={15} className="lang-toggle__icon" />
            <button
              type="button"
              className={`lang-toggle__btn ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onLangChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-toggle__btn ${lang === 'hi' ? 'is-active' : ''}`}
              aria-pressed={lang === 'hi'}
              onClick={() => onLangChange('hi')}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            className="navbar__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer animate-panel">
          <nav className="container mobile-drawer__nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`mobile-drawer__link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
