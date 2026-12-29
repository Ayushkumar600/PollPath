import { useState } from 'react'
import { ArrowRightIcon, ShieldCheckIcon, SparklesIcon } from './Icons'

export default function HeroSection({ content, onAskFromHero }) {
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = prompt.trim()
    if (!trimmed) return
    onAskFromHero(trimmed)
    setPrompt('')
  }

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__inner animate-fade-up">
        <div className="hero__eyebrow">
          <ShieldCheckIcon size={15} />
          <span>{content.hero.eyebrow}</span>
        </div>

        <h1 className="hero__title">{content.hero.title}</h1>
        <p className="hero__description">{content.hero.description}</p>

        {/* Hero AI Quick-Ask Interface */}
        <div className="hero-composer-card">
          <form className="hero-composer" onSubmit={handleSubmit}>
            <label htmlFor="hero-ai-input" className="sr-only">
              {content.hero.inputLabel}
            </label>
            <div className="hero-composer__icon" aria-hidden="true">
              <SparklesIcon size={19} />
            </div>
            <input
              id="hero-ai-input"
              type="text"
              className="hero-composer__input"
              placeholder={content.hero.inputPlaceholder}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn--primary hero-composer__btn"
              disabled={!prompt.trim()}
            >
              <span>{content.hero.askButton}</span>
              <ArrowRightIcon size={16} />
            </button>
          </form>

          <div className="hero-chips">
            <span className="hero-chips__label">{content.hero.chipsLabel}</span>
            <div className="hero-chips__list">
              {content.hero.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="hero-chip"
                  onClick={() => onAskFromHero(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <p className="hero-composer__hint">{content.hero.quickHint}</p>
        </div>

        {/* Civic Trust Highlights */}
        <div className="hero-metrics" role="list">
          {content.hero.highlights.map((item) => (
            <div className="hero-metric" role="listitem" key={item.label}>
              <span className="hero-metric__value">{item.value}</span>
              <span className="hero-metric__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
