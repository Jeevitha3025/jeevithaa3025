import { chapters } from '../data/content.js'
import { Rule } from '../components/Decorations.jsx'

export const chapter = (id) => chapters.find((c) => c.id === id)

export function ChapterHead({ id }) {
  const c = chapter(id)
  return (
    <header className="chapter-head" data-reveal>
      <p className="eyebrow">Chapter {c.no} · {c.sub}</p>
      <h2>{c.title}</h2>
      <Rule />
    </header>
  )
}

export const Ext = ({ href, children, className = 'ink-link' }) => (
  <a className={className} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    {children}
  </a>
)
