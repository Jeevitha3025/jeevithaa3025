// Wildflowers, clovers and grass tufts around the picnic blanket.
const Daisy = () => (
  <g>
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse key={i} cx="0" cy="-10" rx="3.4" ry="9" fill="#f6efdc" transform={`rotate(${i * 36})`} />
    ))}
    <circle r="5" fill="#d6ab45" />
  </g>
)
const Clover = () => (
  <g fill="#7f9355">
    {[0, 120, 240].map((r) => (
      <path key={r} d="M0 0C-12-4-12-17-4-17c3 0 4 2 4 4 0-2 1-4 4-4 8 0 8 13-4 17Z" transform={`rotate(${r})`} />
    ))}
  </g>
)
const Bloom = ({ fill }) => (
  <g fill={fill}>
    {[0, 72, 144, 216, 288].map((r) => <circle key={r} cy="-7" r="6" transform={`rotate(${r})`} />)}
    <circle r="3.5" fill="#f0d88c" />
  </g>
)

const Tuft = () => (
  <g fill="none" strokeLinecap="round" strokeWidth="3">
    <path d="M0 40C-4 20-14 8-26 0" stroke="#5f7040" /><path d="M2 40C0 18 2 2 6-14" stroke="#78894f" />
    <path d="M6 40C10 22 20 10 32 4" stroke="#6a7b45" /><path d="M-4 40C-12 28-22 22-34 20" stroke="#87985c" />
  </g>
)

const Patch = ({ className, delay }) => (
  <svg className={`patch ${className}`} viewBox="-70 -70 140 140" aria-hidden="true">
    <g className="sway" style={{ animationDelay: delay }}>
      <g transform="translate(-6 6) scale(1.3)"><Tuft /></g>
      <g transform="translate(-24 -8)"><Daisy /></g>
      <g transform="translate(20 -30) scale(.8)"><Bloom fill="#c99a96" /></g>
      <g transform="translate(30 14) scale(1.1)"><Clover /></g>
      <g transform="translate(-40 36) scale(.8)"><Clover /></g>
      <g transform="translate(6 30) scale(.7)"><Daisy /></g>
      <g transform="translate(-48 -34) scale(.6)"><Bloom fill="#a9a4c4" /></g>
    </g>
  </svg>
)

export default function BotanicalDecorations() {
  return (
    <>
      <Patch className="tl" delay="0s" />
      <Patch className="tr" delay="-2s" />
      <Patch className="bl" delay="-4s" />
      <Patch className="br" delay="-1s" />
      <Patch className="ml" delay="-3s" />
      <Patch className="mr" delay="-5s" />
    </>
  )
}
