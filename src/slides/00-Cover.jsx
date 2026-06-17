import { AudioLines } from 'lucide-react'
import StepReveal from '../components/StepReveal.jsx'

export default function Cover() {
  return (
    <>
      <div className="eyebrow anim">
        <AudioLines size={15} /> Reconhecimento de Voz
      </div>
      <h1 className="title anim" style={{ textAlign: 'center' }}>
        <span className="gradient-text">MFCCs</span>
        <br />
        Mel-Frequency Cepstral Coefficients
      </h1>
      <p className="lead anim" style={{ textAlign: 'center', margin: '1.6rem auto 0' }}>
        O que são, como funcionam e onde são usados — a representação de áudio
        que ensina máquinas a <span className="accent">ouvir como nós</span>.
      </p>

      <StepReveal at={1} className="cover-names">
        <span>Renan Morellato</span>
        <span>Enzo Bido</span>
        <span>Bruno Camisa</span>
        <span>Jean</span>
      </StepReveal>
    </>
  )
}
