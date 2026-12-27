import { author } from '../data/content.js'

// The front board of the closed book: gilded leather with the monogram.
export default function BookCover({ onOpen, disabled }) {
  return (
    <button type="button" className="cover" onClick={onOpen} disabled={disabled} aria-label={`Open the story of ${author.name}`}>
      <span className="cover-panel">
        <img className="cover-logo" src="/art/logo.webp" alt="" />
        <span className="cover-title">{author.name}</span>
        <span className="cover-tagline">{author.tagline}</span>
        <span className="cover-sub">{author.subtitle}</span>
        <span className="cover-hint">Open to begin the story</span>
      </span>
    </button>
  )
}
