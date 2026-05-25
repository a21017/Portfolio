import { Reveal } from './Reveal'
import { ArrowRight, Eyebrow } from './Icons'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <Reveal>
          <Eyebrow>Design · Experience · Performance</Eyebrow>
          <h1 style={{ marginTop: 18 }}>
            Websites and apps people <span className="accent">enjoy using.</span>
          </h1>
          <p className="lede">
            We help you present your business well online, make every step easy for your customers, and keep your
            product feeling fast and reliable.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#work">
              See our work
              <ArrowRight />
            </a>
            <a className="btn btn-outline-light" href="#cta">
              Get in touch
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="num">Responsive</span>
              <span className="lab">Built for every device</span>
            </div>
            <div className="stat">
              <span className="num">Fast Delivery</span>
              <span className="lab">Usually within 2-4 weeks</span>
            </div>
          </div>

        </Reveal>

        <Reveal className="hero-visual">
          <HeroVisual />
        </Reveal>
      </div>

      <div className="wrap trust">
        <div className="trust-line">We work with teams in</div>
        <div className="trust-row">
          {['SaaS', 'Retail', 'Finance', 'Healthcare', 'Professional services'].map((label) => (
            <div key={label} className="logo-slot">
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
