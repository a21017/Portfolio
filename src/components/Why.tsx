import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

const cards = [
  {
    color: 'cyan' as const,
    title: 'Deep fullstack expertise',
    desc: 'Frontend, backend, databases, and AI integration — under one roof, so the solution stays cohesive end-to-end.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    color: 'purple' as const,
    title: 'Personalized approach',
    desc: 'No templates, no one-size-fits-all. We analyze your business and build specifically for you.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    color: 'blue' as const,
    title: 'Fast turnaround',
    desc: 'From discovery to deployment in 2–4 weeks. Speed without compromising quality or accuracy.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    ),
  },
  {
    color: 'cyan' as const,
    title: 'Ongoing support',
    desc: "We don't launch and disappear. Continuous monitoring, updates, and optimization included.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12a9 9 0 0 1 18 0v3a3 3 0 0 1-3 3h-1v-6h4M3 12v3a3 3 0 0 0 3 3h1v-6H3" />
      </svg>
    ),
  },
]

export function Why() {
  return (
    <section className="why" id="why">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Why CatalystUI</Eyebrow>
          <h2>Small team, professional approach, quality work.</h2>
          <p className="lead">
            A small senior team that ships agentic AI in production — not a sales org that sub-contracts the build.
          </p>
        </Reveal>
        <div className="why-grid">
          {cards.map((card) => (
            <Reveal key={card.title} className="why-card" data-c={card.color}>
              <div className="ico">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
