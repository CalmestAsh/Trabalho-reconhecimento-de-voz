import { useMemo } from 'react'
import { useDeckState } from '../deck/DeckContext.jsx'
import StepReveal from '../components/StepReveal.jsx'

const W = 820
const H = 200
const mel = (f) => 2595 * Math.log10(1 + f / 700)
const imel = (m) => 700 * (Math.pow(10, m / 2595) - 1)
const SR = 8000
const NF = 9

export default function MelFilterbank() {
  const { step } = useDeckState()

  const filters = useMemo(() => {
    const mmax = mel(SR)
    const points = []
    for (let i = 0; i < NF + 2; i++) points.push(imel((i / (NF + 1)) * mmax))
    const tri = []
    for (let i = 1; i <= NF; i++) {
      const a = (points[i - 1] / SR) * W
      const c = (points[i] / SR) * W
      const b = (points[i + 1] / SR) * W
      tri.push({ a, c, b })
    }
    return tri
  }, [])

  const COLORS = ['#34e7ff', '#5ad1ff', '#8b9bff', '#b07cff', '#d96bf0', '#ff4fd8', '#ff6fb0', '#ffa36b', '#ffcf6b']

  return (
    <>
      <div className="eyebrow anim">Etapa 4</div>
      <h2 className="title anim">
        Mel <span className="accent">filterbank</span>
      </h2>
      <p className="lead anim">
        Filtros triangulares somam a energia em bandas — largas nas altas
        frequências, estreitas nas baixas. De ~256 valores para ~{NF}–40 bandas.
      </p>

      <div className="anim glass" style={{ padding: '1.1rem', marginTop: '1.8rem', maxWidth: W, width: '100%' }}>
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="xMidYMid meet">
          <line x1="0" y1={H - 18} x2={W} y2={H - 18} stroke="rgba(120,145,210,0.3)" />
          {step >= 1 &&
            filters.map((t, i) => (
              <polygon
                key={i}
                points={`${t.a},${H - 18} ${t.c},${20} ${t.b},${H - 18}`}
                fill={COLORS[i] + '22'}
                stroke={COLORS[i]}
                strokeWidth="1.6"
                style={{
                  transition: 'opacity 0.5s ease',
                  opacity: 1,
                }}
              >
                <animate attributeName="opacity" from="0" to="1" dur="0.4s" begin={`${i * 0.08}s`} fill="freeze" />
              </polygon>
            ))}
          {/* resulting mel energies */}
          {step >= 2 &&
            filters.map((t, i) => {
              const energy = [0.85, 0.7, 0.95, 0.6, 0.45, 0.5, 0.3, 0.22, 0.15][i]
              const bw = (t.b - t.a) * 0.5
              const bx = t.c - bw / 2
              return (
                <rect
                  key={'e' + i}
                  x={bx}
                  y={H - 18 - energy * (H - 50)}
                  width={bw}
                  height={energy * (H - 50)}
                  fill={COLORS[i]}
                  opacity="0.85"
                  rx="2"
                >
                  <animate attributeName="height" from="0" to={energy * (H - 50)} dur="0.5s" begin={`${i * 0.05}s`} fill="freeze" />
                  <animate attributeName="y" from={H - 18} to={H - 18 - energy * (H - 50)} dur="0.5s" begin={`${i * 0.05}s`} fill="freeze" />
                </rect>
              )
            })}
        </svg>
      </div>

      <StepReveal at={2} className="lead" style={{ marginTop: '1.2rem', fontSize: '1rem' }}>
        O resultado: a <span className="accent-2">energia por banda mel</span> —
        um resumo perceptual do espectro.
      </StepReveal>
    </>
  )
}
