import { useDeckState } from '../deck/DeckContext.jsx'

export default function KeyHint() {
  const { steps, step, next, prev, goto } = useDeckState()
  return (
    <>
      <div className="key-hint">
        <button
          type="button"
          className="kbd kbd-btn"
          onClick={prev}
          aria-label="Voltar"
        >
          ←
        </button>
        <span>voltar</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>avançar</span>
        <button
          type="button"
          className="kbd kbd-btn pulse"
          onClick={next}
          aria-label="Avançar"
        >
          →
        </button>
      </div>
      {steps > 1 && (
        <div className="step-dots">
          {Array.from({ length: steps }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`dot${i <= step ? ' on' : ''}`}
              onClick={() => goto(i)}
              aria-label={`Ir para o passo ${i + 1}`}
              aria-current={i === step ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </>
  )
}
