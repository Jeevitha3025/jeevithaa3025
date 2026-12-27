import { chapters } from '../data/content.js'

// The silk ribbon that marks the current chapter.
export function Ribbon({ chapterId, onClick }) {
  const c = chapters.find((x) => x.id === chapterId)
  return (
    <button type="button" className="ribbon" onClick={onClick} aria-label={`Bookmark: ${c.title}. Open the table of contents`}>
      <span>{c.no || '❦'}</span>
    </button>
  )
}

export default function ChapterIndicator({ chapterId, onJump }) {
  const current = chapters.findIndex((c) => c.id === chapterId)
  const c = chapters[current]
  return (
    <div className="indicator">
      <ol>
        {chapters.map((x, i) => (
          <li key={x.id}>
            <button type="button" className={i === current ? 'on' : i < current ? 'read' : ''} onClick={() => onJump(x.id)} aria-label={x.title} aria-current={i === current ? 'step' : undefined} title={x.title} />
          </li>
        ))}
      </ol>
      <p aria-live="polite">{c.no && c.no !== '✦' ? `Chapter ${c.no} · ` : ''}{c.title}</p>
    </div>
  )
}
