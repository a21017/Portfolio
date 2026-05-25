import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

type Tool = { glyph: string; name: string; meta: string; g1: string; g2: string }

const agenticTools: Tool[] = [
  { glyph: 'AI', name: 'Claude API', meta: 'reasoning · tool-use', g1: '#d97757', g2: '#7c3aed' },
  { glyph: 'LC', name: 'LangChain', meta: 'orchestration', g1: '#10b981', g2: '#0ea5e9' },
  { glyph: 'AG', name: 'AutoGen', meta: 'multi-agent', g1: '#3b82f6', g2: '#06b6d4' },
  { glyph: 'CR', name: 'CrewAI', meta: 'role-based agents', g1: '#f97316', g2: '#7c3aed' },
]

const automationTools: Tool[] = [
  { glyph: 'n8', name: 'n8n', meta: 'self-hosted flows', g1: '#ea4b71', g2: '#0ea5e9' },
  { glyph: 'Zp', name: 'Zapier', meta: 'SaaS connectors', g1: '#ff7a59', g2: '#f59e0b' },
  { glyph: 'Mk', name: 'Make', meta: 'visual scenarios', g1: '#7c3aed', g2: '#3b82f6' },
  { glyph: '{ }', name: 'Custom Solutions', meta: 'your stack, your terms', g1: '#0f172a', g2: '#06b6d4' },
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
          <Eyebrow>Tools & technologies</Eyebrow>
          <h2>The frameworks and platforms we use, every day.</h2>
          <p className="lead">
            We pick boring infrastructure where it makes sense and the cutting edge where it earns its keep. Either way
            you get something that lasts.
          </p>
        </Reveal>

        <div className="tools-grid">
          <Reveal className="tools-col">
            <h3>
              Agentic AI Frameworks <span className="pill">we master</span>
            </h3>
            <ToolGrid tools={agenticTools} />
          </Reveal>

          <Reveal className="tools-col">
            <h3>
              Automation Platforms <span className="pill">we specialize in</span>
            </h3>
            <ToolGrid tools={automationTools} />
          </Reveal>
        </div>

        <Reveal className="tools-tag" style={{ marginTop: 48 }}>
          — <b>We master the tools that power modern AI automation.</b> —
        </Reveal>
      </div>
    </section>
  )
}
