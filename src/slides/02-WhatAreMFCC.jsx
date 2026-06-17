import StepReveal from '../components/StepReveal.jsx'
import { useDeckState } from '../deck/DeckContext.jsx'

const mel = (f) => 2595 * Math.log10(1 + f / 700)
const FREQS = [200, 500, 1000, 2000, 4000, 8000]
const MAXHZ = 8000
const MAXMEL = mel(MAXHZ)

export default function WhatAreMFCC() {
  const { step } = useDeckState()
  return (
    <>
      <div className="eyebrow anim">O que são</div>
      <h2 className="title anim">
        Coeficientes que descrevem a{' '}
        <span className="accent">forma do espectro</span>
      </h2>
      <p className="lead anim">
        MFCCs medem a “textura” do som numa escala inspirada na audição humana —
        a <span className="accent-2">escala mel</span>. Ouvimos bem as diferenças
        em frequências baixas, e cada vez pior nas altas.
      </p>

      <StepReveal at={1} className="scale-compare">
        <div className="scale-row">
          <span className="lab">Hz (linear)</span>
          <div className="scale-track">
            {FREQS.map((f) => (
              <div
                key={f}
                className="scale-tick"
                style={{ left: `${(f / MAXHZ) * 100}%` }}
                title={`${f} Hz`}
              />
            ))}
          </div>
        </div>

        <div className="scale-row">
          <span className="lab" style={{ color: step >= 2 ? 'var(--cyan)' : undefined }}>
            Escala mel
          </span>
          <div className="scale-track">
            {FREQS.map((f) => (
              <div
                key={f}
                className="scale-tick"
                style={{
                  left: `${(step >= 2 ? mel(f) / MAXMEL : f / MAXHZ) * 100}%`,
                  background: step >= 2 ? 'var(--magenta)' : 'var(--cyan)',
                  boxShadow: `0 0 8px ${step >= 2 ? 'var(--magenta)' : 'var(--cyan)'}`,
                }}
              />
            ))}
          </div>
        </div>
        <p className="lead" style={{ marginTop: '0.4rem', fontSize: '0.95rem' }}>
          As mesmas frequências (200&nbsp;Hz → 8&nbsp;kHz) se{' '}
          <span className="accent-2">comprimem</span> nas altas quando passam para
          a escala mel — como o nosso ouvido faz.
        </p>
      </StepReveal>
    </>
  )
}
