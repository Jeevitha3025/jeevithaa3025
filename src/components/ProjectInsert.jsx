import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { X } from './Icons.jsx'
import { ProjectArt, PhotoSlot, Rule } from './Decorations.jsx'
import { ProjectLinks } from './ProjectSpread.jsx'

// A loose leaf that unfolds over the book with the full project story.
export default function ProjectInsert({ project, onClose, reduced }) {
  const sheet = useRef(null)

  useEffect(() => {
    const before = document.activeElement
    sheet.current.focus()
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.from(sheet.current, { rotateX: -70, y: -40, autoAlpha: 0, duration: 0.7, ease: 'power3.out', transformOrigin: 'top center' })
      gsap.from('[data-ins]', { autoAlpha: 0, y: 10, stagger: 0.06, delay: 0.25 })
    }, sheet)
    return () => {
      ctx.revert()
      before?.focus?.()
    }
  }, [project, reduced])

  // Keep Tab inside the insert while it is open.
  const trap = (e) => {
    if (e.key !== 'Tab') return
    const f = sheet.current.querySelectorAll('a, button')
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet.current)) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  return (
    <div className="veil" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="insert parchment" role="dialog" aria-modal="true" aria-label={project.name} tabIndex={-1} ref={sheet} onKeyDown={trap}>
        <button type="button" className="close" onClick={onClose} aria-label="Fold the insert away"><X size={20} /></button>
        <div className="insert-scroll">
          <header data-ins>
            <p className="eyebrow">{project.kind}</p>
            <h2>{project.name}</h2>
            <Rule />
          </header>
          <div className="insert-grid">
            <div>
              <div className="plate" data-ins><ProjectArt id={project.id} /></div>
              <PhotoSlot name={project.photo} caption={`${project.name}, as built`} className="wide" tilt={-1} />
              <ul className="tags" data-ins>{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <div data-ins><ProjectLinks project={project} /></div>
            </div>
            <div>
              <p className="prose" data-ins>{project.short}</p>
              <p className="problem" data-ins><span>The knot:</span> {project.problem}</p>
              <h4 data-ins>{project.roleTitle}</h4>
              <p className="prose" data-ins>{project.role}</p>
              <h4 data-ins>Features &amp; impact</h4>
              <ul className="leaf-list">{project.features.map((f) => <li key={f} data-ins>{f}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
