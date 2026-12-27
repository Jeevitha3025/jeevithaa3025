import { useEffect, useRef } from 'react'
import { X } from './Icons.jsx'
import { Contents } from '../pages/front.jsx'

export default function TableOfContents({ onClose, goToChapter }) {
  const sheet = useRef(null)
  useEffect(() => {
    const before = document.activeElement
    sheet.current.focus()
    return () => before?.focus?.()
  }, [])
  return (
    <div className="veil" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="insert toc-insert parchment" role="dialog" aria-modal="true" aria-label="Table of contents" tabIndex={-1} ref={sheet}>
        <button type="button" className="close" onClick={onClose} aria-label="Close contents"><X size={20} /></button>
        <div className="insert-scroll"><Contents goToChapter={goToChapter} /></div>
      </div>
    </div>
  )
}
