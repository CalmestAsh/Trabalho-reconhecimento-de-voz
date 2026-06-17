import { useDeckState } from '../deck/DeckContext.jsx'
import StepReveal from '../components/StepReveal.jsx'
import Heatmap from '../components/Heatmap.jsx'

export default function LogDCT() {
  const { step } = useDeckState()
  return (
    <>
      <div className="eyebrow anim">Etapas 5 · 6</div>
      <h2 className="title anim">
        <span className="accent">Log</span> + <span className="accent-2">DCT</span> ={' '}
        os coeficientes
      </h2>

      <div className="cols" style={{ maxWidth: 1040 }}>
        <div className="anim">
          <StepReveal at={1} className="col-box glass" style={{ marginBottom: '1.1rem' }}>
            <h4 className="accent">1 · Logaritmo</h4>
            <ul>
              <li>Aplica log nas energias mel — percebemos volume de forma logarítmica.</li>
              <li>Comprime a faixa dinâmica e aproxima a percepção humana.</li>
            </ul>
          </StepReveal>
          <StepReveal at={2} className="col-box glass">
            <h4 className="accent-2">2 · DCT</h4>
            <ul>
              <li>A Transformada Discreta do Cosseno descorrelaciona as bandas.</li>
              <li>Mantém só os <span className="accent-3">12–13 primeiros</span> coeficientes: compacto e informativo.</li>
            </ul>
          </StepReveal>
        </div>

        <div className="heatmap-box glass anim">
          <h5>MFCC (coeficientes × tempo)</h5>
          <Heatmap rows={13} cols={64} progress={step >= 2 ? 1 : step >= 1 ? 0.5 : 0.12} />
          <div className="heatmap-axis">
            <span>tempo →</span>
            <span>13 coef.</span>
          </div>
        </div>
      </div>
    </>
  )
}
