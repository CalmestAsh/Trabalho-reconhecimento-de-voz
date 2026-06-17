import { useLayoutEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useDeckState } from '../deck/DeckContext.jsx'
import StepReveal from '../components/StepReveal.jsx'

const W = 820
const H = 170
const FRAMES = 6

/** Janela de Hamming: w(n) = 0.54 − 0.46·cos(2πn/(N−1)), com n normalizado em 0…1 */
function hamming(u) {
  return 0.54 - 0.46 * Math.cos(2 * Math.PI * u)
}

function hammingPath(x0, width) {
  const segments = 48
  let d = ''
  for (let i = 0; i <= segments; i++) {
    const u = i / segments
    const w = hamming(u)
    const x = x0 + u * width
    const y = H - 6 - w * (H - 20)
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `
  }
  return d
}

function buildWave() {
  const pts = []
  for (let x = 0; x <= W; x += 4) {
    const t = x / W
    const env = Math.sin(t * Math.PI)
    const y =
      H / 2 +
      env *
        (Math.sin(t * 60) * 26 +
          Math.sin(t * 23 + 1) * 16 +
          Math.sin(t * 130) * 8)
    pts.push(`${x},${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

export default function PreFraming() {
  const { step } = useDeckState()
  const wave = useMemo(buildWave, [])
  const fw = W / FRAMES
  const svgRef = useRef(null)
  const framesPlayed = useRef(false)
  const hammingPlayed = useRef(false)

  const hammingPaths = useMemo(
    () => Array.from({ length: FRAMES }, (_, fi) => hammingPath(fi * fw, fw)),
    [fw]
  )

  useLayoutEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const ctx = gsap.context(() => {
      const frameEls = svg.querySelectorAll('.frame-cell')
      const hamEls = svg.querySelectorAll('.hamming-curve')

      if (step >= 1 && frameEls.length) {
        if (!framesPlayed.current) {
          framesPlayed.current = true
          gsap.fromTo(
            frameEls,
            { opacity: 0, scale: 0.88, transformOrigin: 'center center' },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              stagger: 0.1,
              ease: 'power3.out',
            }
          )
        } else {
          gsap.set(frameEls, { opacity: 1, scale: 1 })
        }
      } else if (step < 1) {
        framesPlayed.current = false
        gsap.set(frameEls, { opacity: 0, scale: 0.88 })
      }

      if (step >= 2 && hamEls.length) {
        if (!hammingPlayed.current) {
          hammingPlayed.current = true
          const highlight = hamEls[1]
          const others = [...hamEls].filter((_, i) => i !== 1)

          if (highlight) {
            const len = highlight.getTotalLength()
            gsap.set(highlight, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 })
            gsap.to(highlight, {
              strokeDashoffset: 0,
              duration: 0.8,
              ease: 'power2.out',
              delay: 0.15,
            })
          }

          others.forEach((el, i) => {
            const len = el.getTotalLength()
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 })
            gsap.to(el, {
              strokeDashoffset: 0,
              opacity: 0.38,
              duration: 0.55,
              ease: 'power2.out',
              delay: 0.55 + i * 0.09,
            })
          })
        } else {
          hamEls.forEach((el, fi) => {
            gsap.set(el, {
              strokeDashoffset: 0,
              opacity: fi === 1 ? 1 : 0.38,
            })
          })
        }
      } else if (step < 2) {
        hammingPlayed.current = false
        gsap.set(hamEls, { opacity: 0, strokeDashoffset: 200 })
      }
    }, svg)

    return () => ctx.revert()
  }, [step])

  return (
    <>
      <div className="eyebrow anim">Etapa 1 · 2</div>
      <h2 className="title anim">
        Preparar o sinal: <span className="accent">pré-ênfase</span> +{' '}
        <span className="accent-2">janelamento</span>
      </h2>

      <div className="anim glass" style={{ padding: '1.2rem', marginTop: '2rem', maxWidth: W, width: '100%' }}>
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="xMidYMid meet">
          <polyline
            className="pre-wave"
            points={wave}
            fill="none"
            stroke="url(#wg)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {Array.from({ length: FRAMES }).map((_, i) => (
            <rect
              key={`frame-${i}`}
              className="frame-cell"
              x={i * fw + 2}
              y={4}
              width={fw - 4}
              height={H - 8}
              fill={i % 2 ? 'rgba(52,231,255,0.05)' : 'rgba(139,92,255,0.06)'}
              stroke="rgba(120,145,210,0.25)"
              strokeDasharray="3 4"
              rx="6"
              opacity={step >= 1 ? undefined : 0}
            />
          ))}

          {hammingPaths.map((d, fi) => (
            <path
              key={`hamming-${fi}`}
              className="hamming-curve"
              d={d}
              fill="none"
              stroke="var(--gold)"
              strokeWidth={fi === 1 ? 2.4 : 1.5}
              strokeLinecap="round"
              opacity={step >= 2 ? undefined : 0}
            />
          ))}

          <defs>
            <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--cyan)" />
              <stop offset="1" stopColor="var(--magenta)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="cards" style={{ maxWidth: W }}>
        <StepReveal at={1} className="card glass" style={{ '--accent': 'var(--cyan)' }}>
          <h4 className="accent">Quadros (framing)</h4>
          <p>~25&nbsp;ms por quadro, com passo de ~10&nbsp;ms. Em janelas tão curtas, a fala é praticamente estável.</p>
        </StepReveal>
        <StepReveal at={2} className="card glass" style={{ '--accent': 'var(--gold)' }}>
          <h4 className="accent-3">Janela de Hamming</h4>
          <p>Suaviza as bordas de cada quadro. Sem isso, o corte abrupto gera <em>vazamento espectral</em> — frequências falsas na FFT.</p>
        </StepReveal>
      </div>
    </>
  )
}
