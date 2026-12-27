import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import BookPage from './BookPage.jsx'
import BookCover from './BookCover.jsx'
import BookSpine from './BookSpine.jsx'
import { pages } from '../pages/index.js'

const reveal = (tl, root, at) => {
  const items = root.querySelectorAll('[data-reveal]')
  if (items.length) tl.fromTo(items, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out', clearProps: 'opacity,visibility,transform' }, at)
}

// The physical book: boards, page block, the two visible pages and the turning leaf.
export default function Book({ layout, page, flip, cover, ribbon, actions, reduced, onFlipDone, onCoverDone, onOpen }) {
  const { single, pageW, pageH, board, scale } = layout
  const root = useRef(null)
  const book = useRef(null)
  const leaf = useRef(null)
  const coverLeaf = useRef(null)
  const width = (single ? pageW : pageW * 2) + board * 2
  const closedShift = single ? 0 : -pageW / 2
  const left = single ? page : page - (page % 2)

  // Turning a page: the leaf swings about the spine.
  useLayoutEffect(() => {
    if (!flip) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onFlipDone })
      if (reduced) {
        tl.fromTo(leaf.current, { autoAlpha: flip.dir > 0 ? 1 : 0 }, { autoAlpha: flip.dir > 0 ? 0 : 1, duration: 0.25 })
        return
      }
      const d = single ? 0.75 : 1.05
      const [from, to] = single ? (flip.dir > 0 ? [0, -180] : [-180, 0]) : [0, flip.dir > 0 ? -180 : 180]
      tl.fromTo(leaf.current, { rotationY: from }, { rotationY: to, duration: d, ease: 'power2.inOut' }, 0)
      tl.fromTo(leaf.current, { skewY: 0 }, { skewY: -1.4 * flip.dir, duration: d / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0)
      tl.fromTo('.shade', { opacity: 0 }, { opacity: 1, duration: d / 2, yoyo: true, repeat: 1, ease: 'sine.in' }, 0)
      if (single) {
        if (flip.dir > 0) reveal(tl, root.current.querySelector('.slot-base'), d * 0.45)
      } else {
        reveal(tl, root.current.querySelector(flip.dir > 0 ? '.slot-right' : '.slot-left'), d * 0.45)
        reveal(tl, leaf.current.querySelector('.face.back'), d * 0.55)
      }
    }, root)
    return () => ctx.revert()
  }, [flip, single, reduced, onFlipDone])

  // Opening and closing the front board.
  useLayoutEffect(() => {
    if (cover === 'open') return
    const el = coverLeaf.current
    if (cover === 'closed') {
      gsap.set(el, { rotationY: 0, autoAlpha: 1 })
      gsap.set(book.current, { x: closedShift })
      return
    }
    const opening = cover === 'opening'
    const d = reduced ? 0.01 : 1.5
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => onCoverDone(opening ? 'open' : 'closed') })
      tl.fromTo(el, { rotationY: opening ? 0 : -180 }, { rotationY: opening ? -180 : 0, duration: d, ease: 'power3.inOut' }, 0)
      tl.fromTo(book.current, { x: opening ? closedShift : 0 }, { x: opening ? 0 : closedShift, duration: d, ease: 'power3.inOut' }, 0)
      if (single) tl.fromTo(el, { autoAlpha: opening ? 1 : 0 }, { autoAlpha: opening ? 0 : 1, duration: d * 0.3 }, opening ? d * 0.65 : 0)
      if (opening && !reduced) reveal(tl, root.current, d * 0.6)
    }, root)
    // Keep the board where the tween left it; only kill the running timeline.
    return () => ctx.kill()
  }, [cover, closedShift, single, reduced, onCoverDone])

  const closed = cover === 'closed'
  const covered = cover !== 'open'
  const page_ = (index, side, extra) => <BookPage index={index} side={single ? 'single' : side} actions={actions} {...extra} />

  let under
  let turning = null
  if (single) {
    const baseIndex = flip ? (flip.dir > 0 ? flip.to : flip.from) : page
    under = <div className="slot slot-base" style={{ left: 0 }}>{page_(baseIndex, 'single')}</div>
    if (flip) {
      turning = {
        side: 'single',
        front: page_(flip.dir > 0 ? flip.from : flip.to, 'single', { scrollTop: flip.dir > 0 ? flip.scrollTop : 0 }),
        back: <div className="page parchment single" />,
      }
    }
  } else {
    const from = flip && flip.from - (flip.from % 2)
    const to = flip && flip.to - (flip.to % 2)
    const l = flip ? (flip.dir > 0 ? from : to) : left
    const r = flip ? (flip.dir > 0 ? to + 1 : from + 1) : left + 1
    under = (
      <>
        <div className="slot slot-left" style={{ left: 0, visibility: covered ? 'hidden' : 'visible' }}>{page_(l, 'left')}</div>
        <div className="slot slot-right" style={{ left: pageW }}>{page_(r, 'right')}</div>
      </>
    )
    if (flip) {
      turning = flip.dir > 0
        ? { side: 'right', front: page_(from + 1, 'right'), back: page_(to, 'left') }
        : { side: 'left', front: page_(from, 'left'), back: page_(to + 1, 'right') }
    }
  }

  const progress = left / (pages.length - 1)

  return (
    <div className="stage" style={{ width: width * scale, height: (pageH + board * 2) * scale }} ref={root}>
      <div className="scaler" style={{ width, height: pageH + board * 2, transform: `scale(${scale})` }}>
        <div className={`book ${single ? 'is-single' : ''} ${closed ? 'is-closed' : ''}`} ref={book} style={{ '--pw': `${pageW}px`, '--board': `${board}px` }}>
          <div className="boards leather" style={covered && !single ? { left: pageW } : undefined} />
          {!single && (
            <>
              <div className="block left" style={{ width: 3 + progress * 7, visibility: covered ? 'hidden' : 'visible' }} />
              <div className="block right" style={{ width: 3 + (1 - progress) * 7 }} />
            </>
          )}
          <div className="block bottom" style={covered && !single ? { left: pageW + board } : undefined} />
          <div className="pages" inert={closed || !!flip}>
            {under}
            {!single && !covered && <BookSpine />}
          </div>
          {turning && (
            <div className={`leaf ${turning.side}`} ref={leaf} inert>
              <div className="face front">{turning.front}<div className="shade" /></div>
              <div className="face back">{turning.back}<div className="shade" /></div>
            </div>
          )}
          {cover !== 'open' && (
            <div className="cover-leaf" ref={coverLeaf}>
              <div className="face front"><BookCover onOpen={onOpen} disabled={!closed} /></div>
              <div className="face back leather endboard">
                {!single && <div inert>{page_(left, 'left')}</div>}
              </div>
            </div>
          )}
          {!closed && cover === 'open' && ribbon}
        </div>
      </div>
    </div>
  )
}
