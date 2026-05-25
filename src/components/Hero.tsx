import { Reveal } from './Reveal'
import { ArrowRight, Eyebrow } from './Icons'

const stats = [
  { num: '80%+', lab: 'manual work removed' },
  { num: '2–4 wks', lab: 'avg. time-to-launch' },
  { num: '24/7', lab: 'autonomous execution' },
]

const workflowNodes = [
  {
    className: 'node n1',
    icoClass: 'ico cyan',
    title: 'Trigger',
    sub: 'stripe.invoice.paid',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h4l3-9 4 18 3-9h4" />
      </svg>
    ),
  },
  {
    className: 'node n2',
    icoClass: 'ico purple',
    title: 'Schedule',
    sub: 'every 5 min',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    className: 'node n3',
    icoClass: 'ico gradient',
    title: 'Agent · Reasoning',
    sub: 'tools: 7 · ctx: 18k',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l2.5 5.5L20 9l-4 4 1 6-5-2.5L7 19l1-6-4-4 5.5-1.5L12 2z" />
      </svg>
    ),
  },
  {
    className: 'node n4',
    icoClass: 'ico blue',
    title: 'Postgres',
    sub: 'orders → upsert',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 7h18M3 12h18M3 17h12" />
      </svg>
    ),
  },
  {
    className: 'node n5',
    icoClass: 'ico slate',
    title: 'Notify · Slack',
    sub: '#ops-alerts',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16v12H5l-1 4z" />
      </svg>
    ),
  },
]

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <Reveal>
          <Eyebrow>Agentic AI for SMBs</Eyebrow>
          <h1 style={{ marginTop: 18 }}>
            Transform your business with <span className="accent">Agentic&nbsp;AI</span> automation.
          </h1>
          <p className="lede">
            Custom AI solutions built for your business needs. We design, build and deploy autonomous agents that take
            real work off your team&apos;s plate — usually within 2–4 weeks.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#cta">
              Start your automation journey
              <ArrowRight />
            </a>
            <a className="btn btn-outline-light" href="#cta">
              Book free consultation
            </a>
          </div>
          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.lab} className="stat">
                <span className="num">{stat.num}</span>
                <span className="lab">{stat.lab}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="hero-visual">
          <div className="viz-pad">
            <div className="viz-bar">
              <span className="dotsm" />
              <span className="dotsm" />
              <span className="dotsm cy" />
              <span style={{ marginLeft: 8 }}>agent.workflow.live</span>
              <span style={{ marginLeft: 'auto', color: '#22d3ee' }}>● running</span>
            </div>
            <div style={{ position: 'relative' }}>
              <svg
                className="viz-svg"
                viewBox="0 0 500 380"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0 }}
              >
                <defs>
                  <linearGradient id="lineGrad" x1="0" x2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                <path className="flow-line" d="M 70 80 C 160 80, 180 200, 250 200" />
                <path className="flow-line" d="M 430 60 C 360 60, 320 200, 250 200" />
                <path className="flow-line" d="M 250 200 C 180 240, 130 320, 70 320" />
                <path className="flow-line" d="M 250 200 C 330 240, 380 320, 430 320" />
              </svg>
              {workflowNodes.map((node) => (
                <div key={node.title} className={node.className}>
                  <div className={node.icoClass}>{node.icon}</div>
                  <div className="lbl">
                    <b>{node.title}</b>
                    <span className="sub">{node.sub}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="viz-bar" style={{ justifyContent: 'space-between' }}>
              <span>↳ 1,284 runs today</span>
              <span style={{ color: '#22d3ee' }}>avg 412ms</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="wrap trust">
        <div className="trust-line">Trusted by</div>
        <div className="trust-row">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="logo-slot">
              client logo
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
