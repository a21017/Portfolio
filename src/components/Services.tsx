import { Reveal } from './Reveal'
import { ArrowRight, Eyebrow } from './Icons'

const services = [
  {
    color: 'cyan' as const,
    title: 'UI Design',
    desc: 'Clean, on-brand layouts that help visitors understand your offer and take action with confidence.',
    features: ['Consistent visual style', 'Clear page structure', 'Mobile-friendly screens'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <path d="M10 6.5h4M6.5 10v4M14 17.5h7" />
      </svg>
    ),
  },
  {
    color: 'purple' as const,
    title: 'UX & Product Design',
    desc: 'Thoughtful user journeys built around how your customers actually browse, compare, and convert.',
    features: ['User-friendly flows', 'Wireframes and prototypes', 'Design tailored to your business'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 3h2a2 2 0 0 1 2 2v2h2a2 2 0 0 1 2 2v2h2v6h-6v-2a2 2 0 0 0-4 0v2H3V9h2V7a2 2 0 0 1 2-2h2V3z" />
      </svg>
    ),
  },
  {
    color: 'blue' as const,
    title: 'End-to-End Development',
    desc: 'Reliable, responsive builds that look sharp and feel smooth on phones, tablets, and desktop.',
    features: ['Responsive layouts', 'Fast page loading', 'Easy to maintain'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <circle cx="9" cy="13" r="1.4" fill="currentColor" />
        <circle cx="15" cy="13" r="1.4" fill="currentColor" />
        <path d="M12 3v4M8 19v2M16 19v2" />
      </svg>
    ),
  },
]

export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Services</Eyebrow>
          <h2>Three ways we help you look great and work better online.</h2>
          <p className="lead">
            Every project is shaped around your brand and your customers — with clear design, simple journeys, and a
            site that works well on every device.
          </p>
        </Reveal>

        <div className="svc-grid">
          {services.map((svc) => (
            <Reveal key={svc.title} className="svc" data-c={svc.color}>
              <div className="svc-ico">{svc.icon}</div>
              <h3>{svc.title}</h3>
              <p className="desc">{svc.desc}</p>
              <ul>
                {svc.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className="more" href="#cta">
                Learn more <ArrowRight size={14} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
