import StepReveal from '../components/StepReveal.jsx'
import { Check, AlertTriangle, ThumbsUp, ShieldAlert } from 'lucide-react'

export default function ProsCons() {
  return (
    <>
      <div className="eyebrow anim">Balanço</div>
      <h2 className="title anim">
        Forças e <span className="accent-2">limitações</span>
      </h2>

      <div className="cols" style={{ maxWidth: 1000 }}>
        <div className="col-box glass anim">
          <h4 className="accent">
            <ThumbsUp size={20} /> Vantagens
          </h4>
          <ul>
            <StepReveal at={1} as="li">
              <Check size={16} color="var(--cyan)" /> Compacto: ~13 números por
              quadro, fácil de treinar e rápido.
            </StepReveal>
            <StepReveal at={2} as="li">
              <Check size={16} color="var(--cyan)" /> Perceptualmente motivado e
              padrão consolidado por décadas.
            </StepReveal>
          </ul>
        </div>

        <div className="col-box glass anim">
          <h4 className="accent-2">
            <ShieldAlert size={20} /> Limitações
          </h4>
          <ul>
            <StepReveal at={3} as="li">
              <AlertTriangle size={16} color="var(--magenta)" /> Sensível a ruído
              e a mudanças de canal/microfone.
            </StepReveal>
            <StepReveal at={4} as="li">
              <AlertTriangle size={16} color="var(--magenta)" /> Modelos{' '}
              <em>end-to-end</em> atuais preferem mel-espectrogramas crus.
            </StepReveal>
          </ul>
        </div>
      </div>
    </>
  )
}
