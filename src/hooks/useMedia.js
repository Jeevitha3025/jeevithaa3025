import { useEffect, useState } from 'react'

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const PAGE_H = 700
const BOARD = 12

// Desktop pages are drawn at a fixed size and scaled to fill the window,
// so text never reflows. Small or tall screens get a fluid single page.
function measure() {
  const vw = document.documentElement.clientWidth
  const vh = window.innerHeight
  const single = vw < 820 || vw / vh < 1.05
  if (single) {
    const pageW = Math.min(vw - 20, 620)
    const pageH = Math.max(360, Math.min(vh - 124, 900))
    return { single, pageW, pageH, scale: 1, board: 6 }
  }
  const availW = vw - 152
  const availH = vh - 84
  const pageW = Math.round(Math.min(660, Math.max(500, ((availW / availH) * PAGE_H) / 2)))
  const scale = Math.min(availW / (pageW * 2 + BOARD * 2), availH / (PAGE_H + BOARD * 2))
  return { single, pageW, pageH: PAGE_H, scale, board: BOARD }
}

export function useLayout() {
  const [layout, setLayout] = useState(measure)
  useEffect(() => {
    const on = () => setLayout(measure())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return layout
}
