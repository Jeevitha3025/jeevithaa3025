import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const flock = [
  { filter: 'none', size: 38, ease: 0.055, dx: 30, dy: 20 },
  { filter: 'hue-rotate(30deg) brightness(1.15)', size: 28, ease: 0.035, dx: -34, dy: 34 },
  { filter: 'hue-rotate(185deg) brightness(1.2)', size: 23, ease: 0.022, dx: 10, dy: -38 },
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
      <span className="fly" style={{ width: b.size, height: b.size, filter: b.filter }}>
        <i className="wing l" style={{ animationDelay: `${i * -0.13}s` }} />
        <i className="wing r" style={{ animationDelay: `${i * -0.13}s` }} />
      </span>
    </div>
  ))
}
