import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

type Tool = { glyph: string; name: string; meta: string; g1: string; g2: string }

const designTools: Tool[] = [
  { glyph: 'Fg', name: 'Figma', meta: 'Layouts and prototypes', g1: '#a259ff', g2: '#7c3aed' },
  { glyph: 'Ux', name: 'User research', meta: 'Interviews and feedback', g1: '#06b6d4', g2: '#3b82f6' },
  { glyph: 'Pr', name: 'Prototyping', meta: 'Click-through flows', g1: '#f97316', g2: '#ea4b71' },
  { glyph: 'Ds', name: 'Design systems', meta: 'Consistent look and feel', g1: '#10b981', g2: '#0ea5e9' },
]

const buildTools: Tool[] = [
  { glyph: 'Re', name: 'React', meta: 'Interactive interfaces', g1: '#22d3ee', g2: '#3b82f6' },
  { glyph: 'Nx', name: 'Next.js', meta: 'Fast, modern websites', g1: '#0f172a', g2: '#64748b' },
  { glyph: 'Tw', name: 'Tailwind CSS', meta: 'Clean, responsive styling', g1: '#06b6d4', g2: '#7c3aed' },
  { glyph: 'Vc', name: 'Vercel', meta: 'Reliable launches', g1: '#0f172a', g2: '#94a3b8' },
]

function ToolGrid({ tools }: { tools: Tool[] }) {
  return (
    <div className="tools-2x2">
      {tools.map((tool) => (
        <div key={tool.name} className="tool">
          <div className="glyph" style={{ ['--g1' as string]: tool.g1, ['--g2' as string]: tool.g2 }}>
            {tool.glyph}
          </div>
          <div>
            <div className="name">{tool.name}</div>
            <div className="meta">{tool.meta}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function Tools() {
  return (
    <section className="tools" id="tools">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Tools & skills</Eyebrow>
          <h2>The tools behind thoughtful digital experiences.</h2>
          <p className="lead">
            From early sketches to launch, we use proven tools to design with clarity, build with care, and deliver
            products your customers can use with confidence.
          </p>
        </Reveal>

        <div className="tools-grid">
          <Reveal className="tools-col">
            <h3>
              Design &amp; UX <span className="pill">how we plan</span>
            </h3>
            <ToolGrid tools={designTools} />
          </Reveal>

          <Reveal className="tools-col">
            <h3>
              Build &amp; launch <span className="pill">how we ship</span>
            </h3>
            <ToolGrid tools={buildTools} />
          </Reveal>
        </div>

        <Reveal className="tools-tag" style={{ marginTop: 48 }}>
          — <b>Trusted tools for design you can see and experiences that feel right.</b> —
        </Reveal>
      </div>
    </section>
  )
}
