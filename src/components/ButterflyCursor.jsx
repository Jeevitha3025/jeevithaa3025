import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const flock = [
  { color: '#c08b86', size: 26, ease: 0.055, dx: 26, dy: 18 },
  { color: '#d6b25e', size: 19, ease: 0.035, dx: -30, dy: 30 },
  { color: '#e9e0c6', size: 15, ease: 0.022, dx: 10, dy: -32 },
]

// Three butterflies that drift after the cursor, each a little lazier than the last.
export default function ButterflyCursor() {
  const refs = useRef([])

  useEffect(() => {
    const mouse = { x: -100, y: -100 }
    const state = flock.map(() => ({ x: -100, y: -100 }))
    let seen = false
    const move = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!seen) {
        seen = true
        state.forEach((s) => Object.assign(s, mouse))
        gsap.to(refs.current, { autoAlpha: 0.92, duration: 0.6 })
      }
    }
    const tick = (time) => {
      if (!seen) return
      flock.forEach((b, i) => {
        const s = state[i]
        const tx = mouse.x + b.dx + Math.sin(time * 1.7 + i * 2) * 14
        const ty = mouse.y + b.dy + Math.cos(time * 2.3 + i) * 11
        const k = 1 - Math.pow(1 - b.ease, gsap.ticker.deltaRatio())
        const vx = (tx - s.x) * k
        s.x += vx
        s.y += (ty - s.y) * k
        const el = refs.current[i]
        if (el) el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${Math.max(-28, Math.min(28, vx * 5))}deg)`
      })
    }
    window.addEventListener('pointermove', move)
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      gsap.ticker.remove(tick)
    }
  }, [])

  return flock.map((b, i) => (
    <div key={i} className="butterfly" ref={(el) => (refs.current[i] = el)} aria-hidden="true">
      <svg width={b.size} height={b.size} viewBox="0 0 40 40" style={{ animationDelay: `${i * -0.13}s` }}>
        <g className="wings" fill={b.color} stroke="#5a3e2b" strokeWidth=".9">
          <path d="M20 19C12 4 2 6 4 14c1 6 9 7 16 6ZM20 19c8-15 18-13 16-5-1 6-9 7-16 6Z" />
          <path d="M20 21c-9 0-14 5-11 11 4 5 10-1 11-11Zm0 0c9 0 14 5 11 11-4 5-10-1-11-11Z" opacity=".85" />
        </g>
        <path d="M20 14v18M20 15l-4-6M20 15l4-6" stroke="#4a3325" strokeWidth="1.4" fill="none" />
      </svg>
    </div>
  ))
}
