const tones = ['#a3a860', '#c39a55', '#8a9a6b', '#b7744f', '#97a86f']

export default function FallingLeaves({ count = 9 }) {
  return (
    <div className="leaves" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" style={{ left: `${(i * 37 + 4) % 100}%`, width: 14 + (i % 3) * 5, animationDuration: `${17 + (i % 5) * 4}s`, animationDelay: `${-i * 3.3}s` }}>
          <path d="M3 21C3 9 11 3 22 2 21 14 14 21 3 21Z" fill={tones[i % tones.length]} />
          <path d="M3 21C9 15 14 10 19 5" stroke="#6b5a30" strokeWidth=".8" fill="none" />
        </svg>
      ))}
      {Array.from({ length: count }, (_, i) => (
        <span key={`m${i}`} className="mote" style={{ left: `${(i * 53 + 11) % 100}%`, top: `${(i * 29 + 7) % 100}%`, animationDelay: `${-i * 1.9}s` }} />
      ))}
    </div>
  )
}
