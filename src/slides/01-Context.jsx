import { Waves, Minimize2, BadgeCheck } from 'lucide-react'
import StepReveal from '../components/StepReveal.jsx'

export default function Context() {
  return (
    <>
      <div className="eyebrow anim">O problema</div>
      <h2 className="title anim">
        Áudio bruto é <span className="accent-2">grande</span> e{' '}
        <span className="accent-2">redundante</span>
      </h2>
      <p className="lead anim">
        Um segundo de fala a 16&nbsp;kHz são 16.000 amostras. O modelo não
        precisa de tudo isso — precisa das <span className="accent">características</span>{' '}
        que realmente distinguem os sons.
      </p>

      <div className="cards" style={{ maxWidth: 980 }}>
        <StepReveal at={1} className="card glass" style={{ '--accent': 'var(--cyan)' }}>
          <span className="chip" style={{ '--accent': 'var(--cyan)' }}>
            <Waves size={22} />
          </span>
          <h4>Sinal cru</h4>
          <p>Milhares de amostras por segundo, sensíveis a volume, ruído e timbre.</p>
        </StepReveal>
        <StepReveal at={2} className="card glass" style={{ '--accent': 'var(--violet)' }}>
          <span className="chip" style={{ '--accent': 'var(--violet)' }}>
            <Minimize2 size={22} />
          </span>
          <h4>Extração de features</h4>
          <p>Comprime o sinal em poucos números que capturam o conteúdo sonoro.</p>
        </StepReveal>
        <StepReveal at={3} className="card glass" style={{ '--accent': 'var(--magenta)' }}>
          <span className="chip" style={{ '--accent': 'var(--magenta)' }}>
            <BadgeCheck size={22} />
          </span>
          <h4>MFCC: o padrão</h4>
          <p>Há décadas, a feature mais usada em reconhecimento de fala e de locutor.</p>
        </StepReveal>
      </div>
    </>
  )
}
