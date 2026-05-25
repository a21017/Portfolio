import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

const cases = [
  {
    quote:
      '"This automation has transformed how we operate. We\'re now processing 3× more orders with the same team."',
    challenge: 'Manual order processing took 2+ hours per batch.',
    solution: 'Automated order processing with AI validation.',
    result: 'Processing time: 2 hours → 15 minutes.',
    metrics: [
      { v: '−90%', l: 'time to process' },
      { v: '99.8%', l: 'accuracy' },
    ],
    initials: 'JD',
    avatarBg: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
    name: 'Jordan Davis',
    role: 'E-commerce Retailer · 24 staff',
  },
  {
    quote: '"We tripled our productivity without hiring. The investment paid for itself in weeks."',
    challenge: 'Data entry & reconciliation consuming 40 hrs/week.',
    solution: 'Intelligent doc processing with auto-reconciliation.',
    result: '200+ hours saved every month.',
    metrics: [
      { v: '−80%', l: 'manual work' },
      { v: 'real-time', l: 'processing' },
    ],
    initials: 'RM',
    avatarBg: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
    name: 'Riya Mehta',
    role: 'Finance Startup · Series A',
  },
  {
    quote: '"Our customers are happier, our support team is less stressed. Best decision we made."',
    challenge: 'Customer support requests needed faster responses.',
    solution: 'AI-powered support agent with human escalation.',
    result: 'Response time: 48 hours → 5 minutes.',
    metrics: [
      { v: '95%', l: 'automation rate' },
      { v: '99.8%', l: 'accuracy' },
    ],
    initials: 'AL',
    avatarBg: 'linear-gradient(135deg,#0f172a,#475569)',
    name: 'Alex Liang',
    role: 'SaaS Company · 12k users',
  },
]

export function Cases() {
  return (
    <section className="cases" id="cases">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Case studies</Eyebrow>
          <h2>What our clients say after they ship.</h2>
          <p className="lead">
            A few of the operators we&apos;ve worked with — what they were stuck on, what we built, and the numbers
            afterwards.
          </p>
        </Reveal>

        <div className="case-grid">
          {cases.map((c) => (
            <Reveal key={c.name} className="case">
              <div className="stars">★★★★★</div>
              <p className="quote">{c.quote}</p>
              <div className="cs">
                <div className="row">
                  <span className="k">Challenge</span>
                  <span>{c.challenge}</span>
                </div>
                <div className="row">
                  <span className="k">Solution</span>
                  <span>{c.solution}</span>
                </div>
                <div className="row">
                  <span className="k">Result</span>
                  <span>{c.result}</span>
                </div>
              </div>
              <div className="metrics">
                {c.metrics.map((m) => (
                  <div key={m.l} className="m">
                    <span className="v">{m.v}</span>
                    <span className="l">{m.l}</span>
                  </div>
                ))}
              </div>
              <div className="who">
                <div className="av" style={{ background: c.avatarBg }}>
                  {c.initials}
                </div>
                <div>
                  <div className="co">{c.name}</div>
                  <div className="ro">{c.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
