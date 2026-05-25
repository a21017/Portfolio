import { Reveal } from './Reveal'
import { ArrowRight, Eyebrow } from './Icons'

const projects = [
  {
    name: 'Copperheads',
    url: 'https://copperheads.in/',
    desc: 'A clear product site for ordering bare printed circuit boards — specs, configuration, and pricing made easy to follow.',
    tags: ['Product UI', 'E-commerce', 'Technical specs'],
    accent: 'cyan' as const,
    initial: 'CH',
    gradient: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
  },
  {
    name: 'Clair',
    url: 'https://www.tryclair.com/',
    desc: 'A polished marketing site for a seller operations platform — structured storytelling, trust signals, and a focused path to book a demo.',
    tags: ['Marketing site', 'SaaS', 'Responsive layout'],
    accent: 'purple' as const,
    initial: 'CL',
    gradient: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
  },
  {
    name: 'Anoree',
    url: 'https://anoree.in/',
    desc: 'A refined shopping experience for demi-fine jewellery — category browsing, collections, and checkout designed for mobile-first buyers.',
    tags: ['E-commerce', 'Brand design', 'Mobile-first'],
    accent: 'blue' as const,
    initial: 'AN',
    gradient: 'linear-gradient(135deg,#0f172a,#475569)',
  },
]

export function OurWork() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Our work</Eyebrow>
          <h2>Recent projects we&apos;re proud of.</h2>
          <p className="lead">
            A sample of live sites we&apos;ve helped shape — each built around clear design, simple journeys, and a strong
            experience on every screen.
          </p>
        </Reveal>

        <div className="work-grid">
          {projects.map((project) => (
            <Reveal key={project.name} className="work-card" data-c={project.accent}>
              <div className="work-card-top">
                <div className="work-av" style={{ background: project.gradient }}>
                  {project.initial}
                </div>
                <div className="work-meta">
                  <h3>{project.name}</h3>
                  <span className="work-domain">{project.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                </div>
              </div>
              <p className="work-desc">{project.desc}</p>
              <ul className="work-tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className="more work-link" href={project.url} target="_blank" rel="noopener noreferrer">
                Visit site <ArrowRight size={14} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
