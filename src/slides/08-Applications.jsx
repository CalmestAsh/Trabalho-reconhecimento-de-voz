import StepReveal from '../components/StepReveal.jsx'
import { Mic, UserCheck, Smile, Music4, Users } from 'lucide-react'

const ACCENTS = ['var(--cyan)', 'var(--violet)', 'var(--magenta)', 'var(--gold)', 'var(--cyan)']

const APPS = [
  { icon: Mic, t: 'Reconhecimento de fala', d: 'Transcreve voz em texto em assistentes como Siri, Alexa e Google (ASR).' },
  { icon: UserCheck, t: 'Identificação de locutor', d: 'Verifica “quem está falando” — biometria de voz e segurança.' },
  { icon: Smile, t: 'Detecção de emoção', d: 'Infere o estado emocional pelo tom e pelo timbre da fala.' },
  { icon: Music4, t: 'Classificação de áudio', d: 'Reconhece gênero musical, instrumentos e sons de ambiente.' },
  { icon: Users, t: 'Diarização', d: 'Separa e rotula trechos por falante em reuniões e podcasts.' },
]

export default function Applications() {
  return (
    <>
      <div className="eyebrow anim">Onde se usa</div>
      <h2 className="title anim">
        MFCCs estão em <span className="accent">todo lugar</span> que ouve
      </h2>

      <div className="cards cards--5" style={{ maxWidth: 1080 }}>
        {APPS.map((a, i) => {
          const Icon = a.icon
          return (
            <StepReveal key={a.t} at={i + 1} className="card glass" style={{ '--accent': ACCENTS[i] }}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span className="chip" style={{ '--accent': ACCENTS[i] }}>
                <Icon size={22} />
              </span>
              <h4>{a.t}</h4>
              <p>{a.d}</p>
            </StepReveal>
          )
        })}
      </div>
    </>
  )
}
