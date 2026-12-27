import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLayout, useMediaQuery } from './hooks/useMedia.js'
import { useScrollTurn, canScroll } from './hooks/useScrollTurn.js'
import { pages, chapterStart } from './pages/index.js'
import { projects } from './data/content.js'
import MeadowEnvironment from './components/MeadowEnvironment.jsx'
import Book from './components/Book.jsx'
import PageNavigation from './components/PageNavigation.jsx'
import ChapterIndicator, { Ribbon } from './components/ChapterIndicator.jsx'
import TableOfContents from './components/TableOfContents.jsx'
import ProjectInsert from './components/ProjectInsert.jsx'
import ButterflyCursor from './components/ButterflyCursor.jsx'
import FallingLeaves from './components/FallingLeaves.jsx'
import { List } from './components/Icons.jsx'

export default function App() {
  const layout = useLayout()
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const finePointer = useMediaQuery('(pointer: fine)')
  const { single } = layout

  const [cover, setCover] = useState('closed') // closed | opening | open | closing
  const [page, setPage] = useState(0)
  const [flip, setFlip] = useState(null)
  const [tocOpen, setTocOpen] = useState(false)
  const [projectId, setProjectId] = useState(null)

  const step = single ? 1 : 2
  const base = single ? page : page - (page % 2)
  const canNext = cover === 'closed' || (cover === 'open' && base + step < pages.length)
  const canPrev = cover === 'open'
  const busy = !!flip || cover === 'opening' || cover === 'closing'
  const modal = tocOpen || !!projectId

  const turnTo = useCallback(
    (target) => {
      const to = single ? target : target - (target % 2)
      if (flip || cover !== 'open' || to === base || to < 0 || to >= pages.length) return
      const scrollTop = single ? document.querySelector('.slot-base .page-body')?.scrollTop : 0
      setFlip({ from: base, to, dir: to > base ? 1 : -1, scrollTop })
    },
    [single, flip, cover, base],
  )

  const open = useCallback(() => setCover('opening'), [])
  const next = () => {
    if (cover === 'closed') open()
    else turnTo(base + step)
  }
  const closeBook = useCallback(() => {
    setFlip(null)
    setPage(0)
    setCover('closing')
  }, [])
  const prev = () => {
    if (cover !== 'open' || flip) return
    if (base === 0) closeBook()
    else turnTo(base - step)
  }

  const flipRef = useRef(flip)
  flipRef.current = flip
  const onFlipDone = useCallback(() => {
    if (flipRef.current) setPage(flipRef.current.to)
    setFlip(null)
  }, [])
  // A resize that changes layout mid-turn finishes the turn at once.
  useEffect(() => onFlipDone(), [single, onFlipDone])

  const goToChapter = useCallback(
    (id) => {
      setTocOpen(false)
      turnTo(chapterStart(id))
    },
    [turnTo],
  )
  // Pages receive stable callbacks so they are not re-rendered during a turn.
  const goRef = useRef(goToChapter)
  goRef.current = goToChapter
  const actions = useMemo(
    () => ({ goToChapter: (id) => goRef.current(id), openProject: setProjectId, closeBook }),
    [closeBook],
  )

  const nav = useRef({})
  nav.current = { next, prev, modal }
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') {
        setTocOpen(false)
        setProjectId(null)
      }
      if (nav.current.modal) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') nav.current.next()
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') nav.current.prev()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  useScrollTurn({ next, prev, disabled: modal })

  // Swipe on touch screens: sideways always, up and down once a page has no more to scroll.
  const touch = useRef(null)
  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return (touch.current = null)
    const { clientX: x, clientY: y } = e.touches[0]
    touch.current = { x, y, more: canScroll(e.target, 1), less: canScroll(e.target, -1) }
  }
  const onTouchEnd = (e) => {
    const start = touch.current
    if (!start) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    touch.current = null
    if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next()
      else prev()
    } else if (Math.abs(dy) >= 70 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      if (dy < 0 && !start.more) next()
      if (dy > 0 && !start.less) prev()
    }
  }

  const chapterId = pages[flip ? flip.to : page].chapter
  const project = projects.find((p) => p.id === projectId)

  return (
    <div className={`app ${single ? 'single-mode' : ''}`}>
      <MeadowEnvironment />

      <main className="table" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} inert={modal}>
        <h1 className="sr-only">Jeevitha A — The Art of Figuring Things Out</h1>
        <Book
          layout={layout}
          page={page}
          flip={flip}
          cover={cover}
          reduced={reduced}
          actions={actions}
          onOpen={open}
          onFlipDone={onFlipDone}
          onCoverDone={setCover}
          ribbon={<Ribbon chapterId={chapterId} onClick={() => setTocOpen(true)} />}
        />
        <PageNavigation onPrev={prev} onNext={next} canPrev={canPrev && !busy} canNext={canNext && !busy} prevLabel={base === 0 ? 'Close the book' : 'Previous page'} />
        {cover === 'open' && (
          <>
            <button type="button" className="contents-tab" onClick={() => setTocOpen(true)}>
              <List size={14} /> Contents
            </button>
            <ChapterIndicator chapterId={chapterId} onJump={goToChapter} />
          </>
        )}
      </main>

      {tocOpen && <TableOfContents onClose={() => setTocOpen(false)} goToChapter={goToChapter} />}
      {project && <ProjectInsert project={project} onClose={() => setProjectId(null)} reduced={reduced} />}

      {!reduced && <FallingLeaves count={single ? 3 : 4} />}
      {!reduced && finePointer && <ButterflyCursor />}
    </div>
  )
}
