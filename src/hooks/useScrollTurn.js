import { useEffect, useRef } from 'react'

// Can the page under the pointer still scroll this way? (only on small screens)
export const canScroll = (target, dir) => {
  const el = target.closest?.('.page-body, .insert-scroll')
  if (!el) return false
  return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2
}

// One scroll gesture turns one page.
export function useScrollTurn({ next, prev, disabled }) {
  const latest = useRef({})
  latest.current = { next, prev, disabled }

  useEffect(() => {
    let total = 0
    let turnedAt = 0
    let lastEvent = 0
    let locked = false
    const onWheel = (e) => {
      if (e.ctrlKey || latest.current.disabled) return
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const delta = e.deltaMode === 1 ? raw * 32 : raw
      if (!delta || canScroll(e.target, Math.sign(delta))) return
      e.preventDefault()
      const now = performance.now()
      const quiet = now - lastEvent > 220
      lastEvent = now
      // Trackpads keep sending momentum, so wait for a pause before the next turn.
      if (locked && (quiet || (now - turnedAt > 1400 && Math.abs(delta) > 40))) locked = false
      if (locked) return
      total = quiet || Math.sign(delta) !== Math.sign(total) ? delta : total + delta
      if (Math.abs(total) < 40) return
      locked = true
      turnedAt = now
      latest.current[total > 0 ? 'next' : 'prev']()
      total = 0
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [])
}
