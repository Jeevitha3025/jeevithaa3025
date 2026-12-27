// Small botanical and stationery ornaments, drawn as inline SVG.
import { useState } from 'react'
import { photos } from '../data/content.js'

export function PressedFlower({ hue = '#c08b86', size = 64, className = '', style }) {
  return (
    <svg className={`pressed ${className}`} style={style} width={size} height={size * 1.5} viewBox="0 0 60 90" aria-hidden="true">
      <path d="M30 34 C33 55 28 68 33 88" fill="none" stroke="#6f7a48" strokeWidth="1.6" />
      <path d="M31 62 C18 62 12 52 11 47 C24 47 30 53 31 62Z M31 74 C44 73 49 65 51 60 C39 59 32 66 31 74Z" fill="#8a9a6b" opacity=".85" />
      <g fill={hue} opacity=".82">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <path key={r} d="M30 26 C20 18 22 4 30 3 C38 4 40 18 30 26Z" transform={`rotate(${r} 30 26)`} />
        ))}
      </g>
      <circle cx="30" cy="26" r="5" fill="#b8954f" />
    </svg>
  )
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

export function WaxSeal({ label, size = 54 }) {
  return (
    <svg className="seal" width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M30 2c7 0 8 5 14 7s11 3 11 10-2 7 0 13-1 12-7 14-6 9-14 11-10-3-16-3-12-5-12-12-5-9-3-16 2-11 8-14S23 2 30 2Z" fill="#8e3f39" />
      <circle cx="30" cy="30" r="19" fill="none" stroke="#c9847a" strokeWidth="1.2" opacity=".8" />
      <text x="30" y="36" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="18" fontWeight="600" fill="#f0d5c4">{label}</text>
    </svg>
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

const artPaths = {
  maahyu: (
    <>
      <path d="M80 82c-30-14-42-34-30-48 9-10 23-7 30 4 7-11 21-14 30-4 12 14 0 34-30 48Z" fill="#e3b7ad" />
      <circle cx="80" cy="52" r="9" fill="#f3e9d2" />
      <path d="M68 66c6 9 18 9 24 0" />
      <path d="M30 84c18 10 30 12 50 2 20 10 32 8 50-2" />
    </>
  ),
  smartRcm: (
    <>
      <path d="M38 16h62v76H38z" fill="#efe2c2" />
      <path d="M48 30h42M48 40h42M48 50h26" />
      <path d="M48 80V68M60 80V60M72 80V72" strokeWidth="6" />
      <circle cx="108" cy="56" r="20" fill="#c3cdb0" fillOpacity=".7" />
      <path d="M122 72l18 18" strokeWidth="6" />
    </>
  ),
  documinc: (
    <>
      <path d="M26 24h44v58H26z" fill="#efe2c2" transform="rotate(-8 48 53)" />
      <path d="M34 20h44v58H34z" fill="#f7efdc" />
      <path d="M42 34h28M42 44h28M42 54h18" />
      <path d="M78 46l26-22M78 50h34M78 56l26 24" />
      <g fill="#c3cdb0"><circle cx="112" cy="20" r="10" /><circle cx="122" cy="50" r="10" /><circle cx="112" cy="82" r="10" /></g>
    </>
  ),
  prabha: (
    <>
      <path d="M46 70a34 34 0 0 1 68 0Z" fill="#e8c983" />
      <path d="M80 22V8M48 34L38 24M112 34l10-10M36 58H22M124 58h14" />
      <path d="M24 70h112M40 80h80M56 90h48" />
      <path d="M80 70V50M80 58c-12 0-17-7-17-13 10-1 17 4 17 13ZM80 53c11 0 16-7 16-12-10-1-16 4-16 12Z" fill="#9fae7e" />
    </>
  ),
  krishiverse: (
    <>
      {[58, 80, 102].map((x, i) => (
        <g key={x} transform={`rotate(${(i - 1) * 14} 80 90)`}>
          <path d={`M80 90V26`} />
          {[30, 42, 54].map((y) => (
            <path key={y} d={`M80 ${y + 8}c-10-1-13-8-12-14 8 1 12 6 12 14Zm0 0c10-1 13-8 12-14-8 1-12 6-12 14Z`} fill="#dcb866" />
          ))}
        </g>
      ))}
      <path d="M62 74h36" strokeWidth="6" stroke="#8e3f39" />
      <path d="M24 92h112" />
    </>
  ),
  rag: (
    <>
      <path d="M80 30C64 18 40 18 24 26v54c16-8 40-8 56 4 16-12 40-12 56-4V26c-16-8-40-8-56 4Z" fill="#f7efdc" />
      <path d="M80 30v54M36 40c10-3 22-2 32 3M36 52c10-3 22-2 32 3M92 43c10-5 22-6 32-3" />
      <circle cx="108" cy="58" r="14" fill="#c3cdb0" fillOpacity=".75" />
      <path d="M118 68l14 14" strokeWidth="5" />
    </>
  ),
}

export function ProjectArt({ id, className = '' }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 160 100" fill="none" stroke="#5a3e2b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {artPaths[id]}
    </svg>
  )
}
