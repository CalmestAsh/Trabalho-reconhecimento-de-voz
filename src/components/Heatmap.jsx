import { useEffect, useRef } from 'react'

// Viridis-ish ramp for the MFCC heatmap.
function color(v) {
  // v in 0..1 -> [r,g,b]
  const stops = [
    [13, 8, 80],
    [60, 30, 140],
    [40, 110, 180],
    [30, 180, 150],
    [120, 210, 80],
    [250, 230, 60],
  ]
  const x = Math.max(0, Math.min(1, v)) * (stops.length - 1)
  const i = Math.floor(x)
  const f = x - i
  const a = stops[i]
  const b = stops[Math.min(stops.length - 1, i + 1)]
  return [
    Math.round(a[0] + (b[0] - a[0]) * f),
    Math.round(a[1] + (b[1] - a[1]) * f),
    Math.round(a[2] + (b[2] - a[2]) * f),
  ]
}

/**
 * Draws a synthetic MFCC matrix (rows = coefficients, cols = time frames).
 * `progress` 0..1 reveals columns left-to-right for an "appearing" effect.
 */
export default function Heatmap({ rows = 13, cols = 60, progress = 1, seed = 7 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = cols
    canvas.height = rows
    let rnd = seed
    const rand = () => {
      rnd = (rnd * 9301 + 49297) % 233280
      return rnd / 233280
    }
    const visibleCols = Math.round(cols * progress)
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        let v
        if (x >= visibleCols) {
          v = 0.02
        } else {
          // first coeff (energy) strong, higher coeffs oscillate & fade
          const base = y === 0 ? 0.85 : 0.5 / (1 + y * 0.25)
          const wobble =
            Math.sin(x * 0.3 + y) * 0.18 +
            Math.sin(x * 0.08 + y * 1.7) * 0.12 +
            (rand() - 0.5) * 0.18
          v = base + wobble
        }
        const [r, g, b] = color(v)
        ctx.fillStyle = `rgb(${r},${g},${b})`
        ctx.fillRect(x, rows - 1 - y, 1, 1)
      }
    }
  }, [rows, cols, progress, seed])

  return <canvas ref={ref} className="heatmap-canvas" />
}
