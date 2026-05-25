import { useState } from 'react'
import { ArrowRight } from './Icons'

export function BigCta() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="bigcta" id="cta">
      <div className="wrap">

        <h2 style={{ marginTop: 6 }}>Ready to transform your business?</h2>
        <p>
          Elevate your user experience with stunning UI design and lightning-fast performance. Let us build interfaces that not only look beautiful but perform flawlessly.
        </p>
        <div className="bigcta-ctas" style={{ flexDirection: 'column', alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={() => setIsOpen(!isOpen)} style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
            Contact us
            <span style={{ display: 'inline-flex', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>
              <ArrowRight />
            </span>
          </button>
          
          {isOpen && (
            <div style={{ marginTop: '24px', padding: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 8px 0', color: '#f8fafc', fontSize: '1.1rem' }}>anushka.shrivastavaa@gmail.com</p>
              <p style={{ margin: '0', color: '#94a3b8' }}>+91 966 084 8639</p>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}
