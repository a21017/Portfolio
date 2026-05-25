const pillars = [
  {
    title: 'Clear design',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: 'Easy to use',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Fast & reliable',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    ),
  },
]

export function HeroVisual() {
  return (
    <div className="viz-pad">
      <div className="hero-visual-ambient" aria-hidden>
        <span className="hero-orb hero-orb-1" />
        <span className="hero-orb hero-orb-2" />
      </div>
      <div className="hero-visual-scan" aria-hidden />

      <div className="hero-preview-bar">
        <span className="dotsm" />
        <span className="dotsm" />
        <span className="dotsm cy" />
        <span className="hero-preview-title">Homepage preview</span>
        <span className="hero-preview-live">Live</span>
      </div>

      <div className="hero-preview">
        <div className="hero-preview-hero">
          <div className="hero-preview-line wide" />
          <div className="hero-preview-line" />
          <div className="hero-preview-line short" />
          <div className="hero-preview-actions">
            <span className="hero-preview-btn primary" />
            <span className="hero-preview-btn" />
          </div>
        </div>

        <div className="hero-preview-grid">
          <span className="hero-preview-card" />
          <span className="hero-preview-card" />
          <span className="hero-preview-card" />
        </div>

        <div className="hero-pillars">
          {pillars.map((item, i) => (
            <div key={item.title} className="hero-pillar" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
              <div className="hero-pillar-icon">{item.icon}</div>
              <b>{item.title}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
