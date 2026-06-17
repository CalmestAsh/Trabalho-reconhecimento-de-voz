import { useDeckState } from '../deck/DeckContext.jsx'
import { Volume2, RectangleHorizontal, Activity, Filter, ScrollText, Grid3x3 } from 'lucide-react'

const STAGES = [
  { icon: Volume2, name: 'Pré-ênfase', desc: 'Realça as altas frequências, mais fracas na fala.' },
  { icon: RectangleHorizontal, name: 'Janelamento', desc: 'Divide em quadros de ~25 ms (janela de Hamming).' },
  { icon: Activity, name: 'FFT', desc: 'Espectro de potência de cada quadro.' },
  { icon: Filter, name: 'Mel filterbank', desc: 'Filtros triangulares na escala mel.' },
  { icon: ScrollText, name: 'Log', desc: 'Logaritmo das energias (como percebemos volume).' },
  { icon: Grid3x3, name: 'DCT', desc: 'Descorrelaciona → 12–13 coeficientes.' },
]

export default function Pipeline() {
  const { step } = useDeckState()
  return (
    <>
      <div className="eyebrow anim">Como se calcula</div>
      <h2 className="title anim">
        O pipeline em <span className="accent">6 etapas</span>
      </h2>
      <p className="lead anim">
        Do sinal cru aos coeficientes finais — seis transformações em sequência.
      </p>

      <div className="pipeline">
        {STAGES.map((s, i) => {
          const Icon = s.icon
          const active = step >= i
          return (
            <div key={s.name} className={`pipe-step${active ? ' active' : ''}`}>
              <span className="num">{i + 1}</span>
              <span className="chip">
                <Icon size={20} />
              </span>
              <h4>{s.name}</h4>
              <p>{s.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="takeaway anim">
        Sinal cru <b>→ 6 etapas →</b> 12–13 números por quadro
      </div>
    </>
  )
}
