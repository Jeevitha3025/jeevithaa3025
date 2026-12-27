import { useMemo } from 'react'
import BotanicalDecorations from './BotanicalDecorations.jsx'

// A repeating tile of grass blades, generated once so no image has to load.
function grassTile() {
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tones = ['#66774a', '#8b9a68', '#97a570', '#5e6f43', '#a3ad76']
  let blades = ''
  for (let i = 0; i < 420; i++) {
    const x = rnd() * 260
    const y = 12 + rnd() * 236
    const lean = (rnd() - 0.5) * 12
    blades += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(lean / 3).toFixed(1)} -6 ${lean.toFixed(1)} -${(6 + rnd() * 9).toFixed(1)}" stroke="${tones[i % tones.length]}"/>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260" fill="none" stroke-width="1.3" stroke-linecap="round">${blades}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

export default function MeadowEnvironment() {
  const grass = useMemo(grassTile, [])
  return (
    <div className="meadow" aria-hidden="true">
      <div className="grass" style={{ backgroundImage: grass }} />
      <div className="blanket" />
      <BotanicalDecorations />
      <div className="sunlight" />
    </div>
  )
}
