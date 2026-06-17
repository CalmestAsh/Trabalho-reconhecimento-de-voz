import { useDeckState } from '../deck/DeckContext.jsx'

export default function ProgressBar() {
  const { slideIndex, step, steps, totalSlides } = useDeckState()
  // overall progress across slides + intra-slide steps
  const pct =
    ((slideIndex + (steps > 1 ? step / (steps - 1) : 1)) / totalSlides) * 100

  return (
    <>
      <div className="progress" style={{ width: `${Math.min(100, pct)}%` }} />
      <div className="deck-brand">FECAP · Reconhecimento de Voz</div>
      <div className="deck-meta">
        <b>{String(slideIndex + 1).padStart(2, '0')}</b>
        <span>/ {String(totalSlides).padStart(2, '0')}</span>
      </div>
    </>
  )
}
