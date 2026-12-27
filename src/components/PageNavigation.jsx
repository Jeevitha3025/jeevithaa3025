import { ChevronLeft, ChevronRight } from './Icons.jsx'

export default function PageNavigation({ onPrev, onNext, canPrev, canNext, prevLabel }) {
  return (
    <>
      <button type="button" className="arrow prev" onClick={onPrev} disabled={!canPrev} aria-label={prevLabel}>
        <ChevronLeft size={28} strokeWidth={1.4} />
      </button>
      <button type="button" className="arrow next" onClick={onNext} disabled={!canNext} aria-label="Next page">
        <ChevronRight size={28} strokeWidth={1.4} />
      </button>
    </>
  )
}
