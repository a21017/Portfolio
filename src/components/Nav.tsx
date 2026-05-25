import { useState } from 'react'
import { ArrowRight, BrandMark } from './Icons'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#tools', label: 'Tools' },
  { href: '#cases', label: 'Case studies' },
  { href: '#why', label: 'Why us' },
]

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#top" onClick={closeMenu}>
          <BrandMark /> CatalystAI
        </a>
        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <a className="btn btn-ghost btn-sm" href="#cta">
            Book a call
          </a>
          <a className="btn btn-primary btn-sm" href="#cta">
            Start free audit
            <ArrowRight />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
          </button>
        </div>
      </div>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a
          href="#cta"
          onClick={closeMenu}
          style={{ marginTop: 10, color: 'var(--cyan-500)', fontWeight: 500 }}
        >
          Book a call →
        </a>
      </div>
    </header>
  )
}
