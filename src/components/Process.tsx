import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

const steps = [
  {
    num: '01',
    active: true,
    title: 'Discovery & Analysis',
    desc: 'We map your business and processes — the real ones, not the org chart.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </svg>
    ),
  },
  {
    num: '02',
    active: true,
    title: 'Solution Design',
    desc: 'We architect a custom AI solution scoped to a metric you already track.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M16 3v6h5M8 13h8M8 17h5" />
      </svg>
    ),
  },
  {
    num: '03',
    active: true,
    title: 'Implementation',
    desc: 'We build, integrate and connect agents to the systems you already use.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
  },
  {
    num: '04',
    active: false,
    title: 'Testing & Refinement',
    desc: 'Rigorous evals, shadow runs and fail-safe checks before anything ships.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    num: '05',
    active: false,
    title: 'Deployment & Support',
    desc: "Launch, monitor, and iterate. We don't disappear after go-live.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 19l3-3M14 4c4 0 6 2 6 6L9 21l-5-1-1-5L14 4z" />
        <circle cx="14.5" cy="9.5" r="1.5" />
      </svg>
    ),
  },
]

export function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>How it works</Eyebrow>
          <h2>From first call to complete solution — in five focused steps.</h2>
          <p className="lead">
            Most engagements ship in 2–4 weeks. You&apos;ll know exactly what we&apos;re working on, why, and what&apos;s
            next at every stage.
          </p>
        </Reveal>
        <div className="steps">
          {steps.map((step) => (
            <Reveal key={step.num} className={`step${step.active ? ' active' : ''}`}>
              <div className="dot">
                {step.icon}
                <span className="num">{step.num}</span>
              </div>
              <div className="step-body">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
