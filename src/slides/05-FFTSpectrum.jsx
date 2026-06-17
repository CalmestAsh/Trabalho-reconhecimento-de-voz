import { useLayoutEffect, useRef, useMemo } from 'react'
import gsap from 'gsap'
import StepReveal from '../components/StepReveal.jsx'

export default function FFTSpectrum() {
  const ref = useRef(null)
  const heights = useMemo(() => {
    const n = 48
    const arr = []
    for (let i = 0; i < n; i++) {
      const f = i / n
      // two formant-like bumps + decay
      const h =
        Math.exp(-Math.pow((f - 0.12) * 6, 2)) * 1.0 +
        Math.exp(-Math.pow((f - 0.32) * 7, 2)) * 0.7 +
        Math.exp(-Math.pow((f - 0.55) * 9, 2)) * 0.4 +
        (1 - f) * 0.12
      arr.push(Math.max(0.04, h))
    }
    return arr
  }, [])

  useLayoutEffect(() => {
    const bars = ref.current.querySelectorAll('.bar')
    gsap.fromTo(
      bars,
      { scaleY: 0 },
      { scaleY: 1, duration: 0.9, ease: 'power3.out', stagger: 0.012, delay: 0.2 }
    )
  }, [])

  return (
    <>
      <div className="eyebrow anim">Etapa 3</div>
      <h2 className="title anim">
        FFT → <span className="accent">espectro de potência</span>
      </h2>
      <p className="lead anim">
        Cada quadro vira um espectro: quanta energia existe em cada frequência.
        Os picos são as <span className="accent-2">formantes</span> — o que
        distingue as vogais.
      </p>

      <div className="bars" ref={ref}>
        {heights.map((h, i) => (
          <div key={i} className="bar" style={{ height: `${h * 100}%` }} />
        ))}
      </div>

      <StepReveal at={1} className="lead" style={{ marginTop: '1.4rem', fontSize: '1rem' }}>
        Mas o espectro cru ainda é detalhado demais — é hora de agrupá-lo como o
        ouvido faz. →
      </StepReveal>
    </>
  )
}
