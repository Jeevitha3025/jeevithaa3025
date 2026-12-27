import { author } from '../data/content.js'

const Corner = ({ pos }) => (
  <svg className={`corner ${pos}`} viewBox="0 0 60 60" aria-hidden="true">
    <path d="M4 56V4h52M10 40V10h30M10 24c8 0 14-6 14-14M16 34c12 0 18-8 18-18" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="16" cy="16" r="2.5" fill="currentColor" />
  </svg>
)

// The front board of the closed book.
export default function BookCover({ onOpen, disabled }) {
  return (
    <button type="button" className="cover leather" onClick={onOpen} disabled={disabled} aria-label={`Open the story of ${author.name}`}>
      <span className="cover-spine" />
      <span className="cover-frame">
        <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />
        <span className="cover-small">The Story of</span>
        <span className="cover-title">{author.name}</span>
        <svg className="cover-emblem" viewBox="0 0 120 60" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M60 52V22M60 40c-14 0-24-8-28-18 14 0 24 6 28 18ZM60 40c14 0 24-8 28-18-14 0-24 6-28 18ZM22 52c20-6 56-6 76 0" />
            <circle cx="60" cy="14" r="7" /><circle cx="60" cy="14" r="2" />
          </g>
        </svg>
        <span className="cover-tagline">{author.tagline}</span>
        <span className="cover-sub">{author.subtitle}</span>
        <span className="cover-hint">Open to begin the story</span>
      </span>
    </button>
  )
}
