import StepBar from '../components/StepBar'
import SensScale from '../components/SensScale'
import CTA from '../components/CTA'
import type { Profile } from '../types'

interface Props {
  profile: Profile
  onChange: (p: Partial<Profile>) => void
  onBack: () => void
  onNext: () => void
}

export default function Profile2({ profile, onChange, onBack, onNext }: Props) {
  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Perfil Sensorial" step={2} total={3} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px' }}>
        <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', borderRadius: 14, padding: '13px 14px', marginBottom: 20, borderLeft: '4px solid #C026D3' }}>
          <p style={{ margin: 0, fontSize: 13, color: '#4B5563', lineHeight: 1.6 }}>
            💜 Esta información nos ayuda a encontrar los espacios más cómodos para{' '}
            <strong style={{ color: '#C026D3' }}>{profile.name || 'tu guerrero/a'}</strong>.
          </p>
        </div>

        <SensScale
          title="🔊 Sensibilidad Auditiva"
          desc="Los ruidos fuertes o inesperados generan incomodidad"
          value={profile.auditoryLevel}
          onChange={v => onChange({ auditoryLevel: v })}
          labels={['Muy baja', 'Baja', 'Moderada', 'Alta', 'Muy alta']}
        />
        <SensScale
          title="✨ Sensibilidad Visual"
          desc="Las luces intensas o parpadeantes generan malestar"
          value={profile.visualLevel}
          onChange={v => onChange({ visualLevel: v })}
          labels={['Muy baja', 'Baja', 'Moderada', 'Alta', 'Muy alta']}
        />
        <SensScale
          title="🤚 Sensibilidad Táctil"
          desc="Texturas o contactos inesperados generan incomodidad"
          value={profile.tactileLevel}
          onChange={v => onChange({ tactileLevel: v })}
          labels={['Muy baja', 'Baja', 'Moderada', 'Alta', 'Muy alta']}
        />
      </div>

      <CTA label="Siguiente: Autonomía →" onClick={onNext} />
    </div>
  )
}
