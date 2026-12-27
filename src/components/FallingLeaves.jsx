export default function FallingLeaves({ count = 6 }) {
  return (
    <div className="leaves" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <img key={i} src="/art/leaf.webp" alt="" style={{ left: i % 2 ? `${95 + (i % 3)}%` : `${i % 3}%`, width: 16 + (i % 3) * 6, animationDuration: `${17 + (i % 5) * 4}s`, animationDelay: `${-i * 3.3}s` }} />
      ))}
      {Array.from({ length: count * 2 }, (_, i) => (
        <span key={`m${i}`} className="mote" style={{ left: `${(i * 53 + 11) % 100}%`, top: `${(i * 29 + 7) % 100}%`, animationDelay: `${-i * 1.9}s` }} />
      ))}
    </div>
  )
}
