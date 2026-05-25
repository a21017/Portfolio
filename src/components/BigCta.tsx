import { ArrowRight } from './Icons'

export function BigCta() {
  return (
    <section className="bigcta" id="cta">
      <div className="wrap">
        <span
          className="eyebrow"
          style={{
            background: 'rgba(255,255,255,.06)',
            borderColor: 'rgba(255,255,255,.16)',
            color: '#cbd5e1',
          }}
        >
          <span className="dot" />
          Free 30-min consultation
        </span>
        <h2 style={{ marginTop: 6 }}>Ready to transform your business?</h2>
        <p>
          Join hundreds of SMBs automating their operations with AI. Tell us what&apos;s eating your team&apos;s time —
          we&apos;ll come back with a proposal in 48 hours.
        </p>
        <div className="bigcta-ctas">
          <a className="btn btn-primary" href="#">
            Schedule free consultation
            <ArrowRight />
          </a>
          <a className="btn btn-outline-light" href="#cases">
            View more case studies
          </a>
        </div>
        <div className="meta">
          <span>● No obligation</span>
          <span>● Reply within 24h</span>
          <span>● Fixed-price proposals</span>
        </div>
      </div>
    </section>
  )
}
