import type { ReactNode } from 'react'

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={size} height={size}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function BrandMark() {
  return <span className="brand-mark" />
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="dot" />
      {children}
    </span>
  )
}
