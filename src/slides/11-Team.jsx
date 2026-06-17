import StepReveal from '../components/StepReveal.jsx'

const MEMBERS = [
  { name: 'Renan Morellato', initials: 'RM' },
  { name: 'Enzo Bido', initials: 'EB' },
  { name: 'Bruno Camisa', initials: 'BC' },
  { name: 'Jean', initials: 'J' },
]

export default function Team() {
  return (
    <div className="team-slide">
      <h1 className="title gradient-text anim">Obrigado!</h1>
      <p className="lead anim team-lead">
        Perguntas? Vamos conversar sobre <span className="accent-3">MFCCs</span> e
        reconhecimento de voz.
      </p>

      <div className="team-grid">
        {MEMBERS.map((m, i) => (
          <div key={m.name} className="member glass anim">
            <div className="avatar">{m.initials}</div>
            <h4>{m.name}</h4>
            <span>Integrante {i + 1}</span>
          </div>
        ))}
      </div>

      <StepReveal at={1} className="team-footer">
        FECAP · Reconhecimento de Voz · 2026
      </StepReveal>
    </div>
  )
}
