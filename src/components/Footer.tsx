import { useState } from 'react'
import type { FormEvent } from 'react'
import { BrandMark } from './Icons'

const quickLinks = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#tools', label: 'Tools' },
  { href: '#cases', label: 'Case studies' },
  { href: '#cta', label: 'Contact' },
]

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.querySelector('input')
    if (input instanceof HTMLInputElement) input.value = ''
    setSubscribed(true)
  }

  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <BrandMark /> CatalystAI
            </div>
            <p className="footer-blurb">
              Agentic AI & automation for small and medium businesses. Built with care, shipped with rigor.
            </p>
            <div className="socials" style={{ marginTop: 18 }}>
              <a href="#" aria-label="LinkedIn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.27 8h4.46v14H.27V8zm7.45 0h4.27v1.92h.06c.6-1.13 2.06-2.32 4.24-2.32 4.53 0 5.37 2.98 5.37 6.86V22h-4.46v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22H7.72V8z" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21.5l-7.5 8.57L23 22h-7.07l-5.54-7.24L4 22H.74l8.04-9.18L1 2h7.27l5.01 6.62L18.244 2zm-1.24 18h1.96L7.13 4H5.04l11.965 16z" />
                </svg>
              </a>
              <a href="#" aria-label="GitHub">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.73.5.66 5.58.66 11.84c0 5.01 3.24 9.27 7.74 10.78.57.1.78-.25.78-.55 0-.27-.01-.99-.02-1.94-3.15.68-3.81-1.52-3.81-1.52-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.66 1.23 3.31.94.1-.74.4-1.24.72-1.52-2.51-.29-5.16-1.26-5.16-5.6 0-1.24.44-2.25 1.16-3.04-.12-.29-.5-1.45.11-3.02 0 0 .95-.31 3.11 1.16a10.7 10.7 0 0 1 5.66 0c2.16-1.47 3.11-1.16 3.11-1.16.61 1.57.23 2.73.11 3.02.72.79 1.16 1.8 1.16 3.04 0 4.35-2.66 5.31-5.19 5.59.41.36.77 1.06.77 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55 4.5-1.51 7.74-5.77 7.74-10.78C23.34 5.58 18.27.5 12 .5z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h5>Quick links</h5>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>
                <a href="mailto:hello@catalystai.com">hello@catalystai.com</a>
              </li>
              <li>
                <a href="tel:+15555550199">+1 (555) 555-0199</a>
              </li>
              <li>Remote · Worldwide</li>
            </ul>
          </div>
          <div>
            <h5>Newsletter</h5>
            <p style={{ fontSize: 13.5, color: '#94a3b8', margin: 0 }}>Stay updated on AI automation trends.</p>
            <form className="newsletter" onSubmit={handleNewsletter}>
              <input type="email" placeholder="you@company.com" required />
              <button type="submit">{subscribed ? 'Subscribed ✓' : 'Subscribe'}</button>
            </form>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 CatalystAI. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 18 }}>
            <a href="#">Privacy policy</a>
            <a href="#">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
