import { Reveal } from './Reveal'
import { Eyebrow } from './Icons'

import anushkaImg from '../assets/team/anushka.png'
import amitImg from '../assets/team/amit.png'

const team = [
  {
    name: 'Anushka Shrivastava',
    role: 'Web Designer',
    bio: 'Shapes brand visuals, page layouts, and design systems that stay consistent as products grow.',
    initial: 'AS',
    image: anushkaImg,
    gradient: 'linear-gradient(135deg,#06b6d4,#22d3ee)',
    color: 'cyan' as const,
  },
  {
    name: 'Amit Suman',
    role: 'Backend Developer',
    bio: 'Maps user flows, runs research, and turns complex requirements into interfaces people understand quickly.',
    initial: 'AS',
    image: amitImg,
    gradient: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
    color: 'purple' as const,
  },
  {
    name: 'Amaan',
    role: 'AI Developer',
    bio: 'Specializes in integrating machine learning models, optimizing AI workflows, and building intelligent features.',
    initial: 'A',
    image: undefined,
    gradient: 'linear-gradient(135deg,#3b82f6,#06b6d4)',
    color: 'blue' as const,
  },
]

export function Team() {
  return (
    <section className="team" id="team">
      <div className="wrap">
        <Reveal className="section-head">
          <Eyebrow>Meet our team</Eyebrow>
          <h2>The people behind your project.</h2>
          <p className="lead">
            A small, experienced group — design, UX, development, and delivery — working together so you have one team from
            first sketch to launch.
          </p>
        </Reveal>

        <div className="team-grid">
          {team.map((member) => (
            <Reveal key={member.name} className="team-card" data-c={member.color}>
              <div className="team-av" style={{ background: member.gradient, overflow: 'hidden' }}>
                {member.image ? (
                  <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  member.initial
                )}
              </div>
              <h3>{member.name}</h3>
              <span className="team-role">{member.role}</span>
              <p>{member.bio}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
