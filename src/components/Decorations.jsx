// Small botanical and stationery ornaments, drawn as inline SVG.
import { useState } from 'react'
import { photos } from '../data/content.js'

const hues = { '#8d9fb8': 'hue-rotate(245deg)', '#c7a45a': 'hue-rotate(55deg) saturate(1.3)' }

export function PressedFlower({ hue, size = 64, className = '', style }) {
  return <img className={`pressed ${className}`} style={{ filter: hues[hue], ...style }} width={size} height={size * 1.5} src="/art/flower.webp" alt="" />
}

export function Sprig({ className = '', flip }) {
  return (
    <svg className={className} width="110" height="26" viewBox="0 0 110 26" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M2 18 C30 4 70 24 108 8" fill="none" stroke="#7d8759" strokeWidth="1.2" />
      {[14, 30, 48, 66, 84].map((x, i) => (
        <ellipse key={x} cx={x} cy={i % 2 ? 18 : 9} rx="7" ry="3" fill="#8a9a6b" opacity=".8" transform={`rotate(${i % 2 ? 32 : -32} ${x} ${i % 2 ? 18 : 9})`} />
      ))}
      <circle cx="104" cy="9" r="3.5" fill="#c08b86" />
    </svg>
  )
}

export const Rule = () => (
  <div className="rule" aria-hidden="true">
    <span /> ❦ <span />
  </div>
)

// A flower or stamp that reveals a little note on hover, focus or tap.
export function HoverNote({ note, children, className = '', side = 'left' }) {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      className={`hover-note ${side} ${on ? 'on' : ''} ${className}`}
      onClick={() => setOn((v) => !v)}
      onBlur={() => setOn(false)}
      aria-label={note}
    >
      {children}
      <span className="hover-note-text" aria-hidden="true">{note}</span>
    </button>
  )
}

export function Stamp({ top, bottom, tone = 'olive', className = '' }) {
  return (
    <span className={`stamp ${tone} ${className}`}>
      <b>{top}</b>
      {bottom && <small>{bottom}</small>}
    </span>
  )
}

export function WaxSeal({ label, size = 58 }) {
  return (
    <span className="seal" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/art/seal.webp" alt="" />
      <b>{label}</b>
    </span>
  )
}

export function PhotoSlot({ name, caption, className = '', tilt = -2, eager }) {
  const src = photos[name]
  return (
    <figure className={`photo ${className}`} style={{ rotate: `${tilt}deg` }}>
      <span className="tape" aria-hidden="true" />
      {src ? (
        <img src={src} alt={caption} loading={eager ? 'eager' : 'lazy'} />
      ) : (
        <div className="photo-empty">
          <PressedFlower size={28} />
          <span>photograph to be pasted here</span>
        </div>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export function ProjectArt({ id, className = '' }) {
  return <img className={`art ${className}`} src={`/art/${id}.webp`} alt="" loading="lazy" />
}
