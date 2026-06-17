import { MessageSquareText } from 'lucide-react'
import { useDeckState } from '../deck/DeckContext.jsx'

/**
 * Discreet presenter teleprompter. A tiny handle pinned to the left edge that,
 * on hover (or keyboard focus), expands a glass card with the speaking script
 * for the current slide. Notes come from `slides.js` via the deck context and
 * swap automatically as you navigate. Purely a support overlay — it never
 * affects navigation.
 */
export default function SpeakerNotes() {
  const { notes, slideIndex } = useDeckState()
  if (!notes) return null

  const paragraphs = Array.isArray(notes) ? notes : [notes]

  return (
    <div className="notes" tabIndex={0} aria-label="Falas do slide">
      <div className="notes-handle">
        <MessageSquareText size={13} />
      </div>
      <div className="notes-panel glass" role="note" key={slideIndex}>
        <div className="notes-head">Falas · slide {slideIndex + 1}</div>
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  )
}
