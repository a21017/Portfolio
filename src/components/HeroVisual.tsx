const pillars = [
  {
    title: 'Clear design',
    desc: 'A polished look that fits your brand.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: 'Easy to use',
    desc: 'Straightforward paths for your visitors.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: 'Fast & reliable',
    desc: 'Quick on every device.',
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
      <div className="hero-preview-bar">
        <span className="dotsm" />
        <span className="dotsm" />
        <span className="dotsm cy" />
        <span className="hero-preview-title">Homepage preview</span>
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
          {pillars.map((item) => (
            <div key={item.title} className="hero-pillar">
              <div className="hero-pillar-icon">{item.icon}</div>
              <div>
                <b>{item.title}</b>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="hero-preview-foot">Design, usability, and speed — considered from day one.</p>
    </div>
  )
}
