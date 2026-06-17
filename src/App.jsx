import { DeckContext } from './deck/DeckContext.jsx'
import { useDeck } from './deck/useDeck.js'
import { slides } from './deck/slides.js'
import Background3D from './components/Background3D.jsx'
import SlideShell from './components/SlideShell.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import KeyHint from './components/KeyHint.jsx'
import SpeakerNotes from './components/SpeakerNotes.jsx'

export default function App() {
  const deck = useDeck(slides)
  const current = slides[deck.slideIndex]
  const SlideComp = current.component

  return (
    <DeckContext.Provider value={deck}>
      {/* persistent morphing 3D background — mounted once, never remounts */}
      <Background3D target={current.bg} drift={current.drift} />
      <div className="bg-vignette" />
      <div className="bg-scrim" />

      <div className="deck">
        {/* key={slideIndex} remounts the slide -> entrance animation runs */}
        <SlideShell
          key={deck.slideIndex}
          center={current.id === 'cover' || current.id === 'team'}
          className={current.id === 'team' ? 'slide--team' : ''}
          direction={deck.direction}
        >
          <SlideComp />
        </SlideShell>
      </div>

      <ProgressBar />
      <KeyHint />
      <SpeakerNotes />
    </DeckContext.Provider>
  )
}
