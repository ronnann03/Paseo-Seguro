import StepBar from '../components/StepBar'
import CTA from '../components/CTA'
import type { Profile } from '../types'

interface Props {
  profile: Profile
  onChange: (p: Partial<Profile>) => void
  onBack: () => void
  onNext: () => void
}

const AVATARS = ['🦁', '🐯', '🦊', '🐸', '🐼', '🦄', '🦋', '🐶', '🐱', '🐰', '🦁', '🐻']
const AVATARS_UNIQUE = ['🦁', '🐯', '🦊', '🐸', '🐼', '🦄', '🦋', '🐶', '🐱', '🐰', '🐻', '🦖']

const FLUENCY = [
  { v: 1, label: 'No verbal',  desc: 'Usa gestos o dispositivos', icon: '🤐' },
  { v: 2, label: 'Mínima',     desc: 'Palabras aisladas',          icon: '✋' },
  { v: 3, label: 'Funcional',  desc: 'Frases cortas',              icon: '💬' },
  { v: 4, label: 'Fluida',     desc: 'Conversación completa',      icon: '🗣️' },
]

export default function Profile1({ profile, onChange, onBack, onNext }: Props) {
  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Perfil de mi Guerrero/a" step={1} total={3} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>

        {/* Avatar picker */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, boxShadow: '0 8px 24px rgba(192,38,211,0.3)', marginBottom: 10, transition: 'all 0.2s' }}>
            {profile.avatar || '🦁'}
          </div>
          <p style={{ color: '#4B5563', fontSize: 12, fontWeight: 700, margin: '0 0 10px' }}>Elige el avatar de tu guerrero/a</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {AVATARS_UNIQUE.map(av => (
              <button key={av} onClick={() => onChange({ avatar: av })} style={{ width: 42, height: 42, borderRadius: '50%', background: profile.avatar === av ? 'linear-gradient(135deg,#E879F9,#C026D3)' : '#F9F5FF', border: profile.avatar === av ? '2.5px solid #C026D3' : '2.5px solid #F3E8FF', fontSize: 20, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', transform: profile.avatar === av ? 'scale(1.15)' : 'scale(1)', flexShrink: 0 }}>
                {av}
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>NOMBRE DEL GUERRERO/A</p>
          <input
            type="text"
            value={profile.name}
            onChange={ev => onChange({ name: ev.target.value })}
            placeholder="Ej: Leo, Valentina, Sebastián..."
            style={{ width: '100%', border: '2px solid #F3E8FF', borderRadius: 14, padding: '13px 16px', fontSize: 16, fontWeight: 700, color: '#111827', outline: 'none', fontFamily: 'Nunito,sans-serif', boxSizing: 'border-box' }}
            onFocus={ev => (ev.target.style.borderColor = '#C026D3')}
            onBlur={ev => (ev.target.style.borderColor = '#F3E8FF')}
          />
        </div>

        {/* Age */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>EDAD</p>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(age => (
              <button key={age} onClick={() => onChange({ age })} style={{ padding: '10px 0', width: 44, border: '2px solid', borderColor: profile.age === age ? '#C026D3' : '#F3E8FF', borderRadius: 10, background: profile.age === age ? '#FAF5FF' : '#fff', color: profile.age === age ? '#C026D3' : '#4B5563', fontWeight: profile.age === age ? 800 : 600, fontSize: 13, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
                {age}
              </button>
            ))}
          </div>
        </div>

        {/* Verbal fluency */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>NIVEL DE COMUNICACIÓN</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {FLUENCY.map(({ v, label, desc, icon }) => {
              const active = profile.verbalFluency === v
              return (
                <div key={v} onClick={() => onChange({ verbalFluency: v })} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 13px', borderRadius: 12, border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', background: active ? '#FAF5FF' : '#fff', cursor: 'pointer' }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: active ? '#C026D3' : '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: active ? '#C026D3' : '#111827' }}>{label}</p>
                    <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>{desc}</p>
                  </div>
                  {active && <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#C026D3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#fff', fontSize: 11, fontWeight: 800 }}>✓</span></div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <CTA label="Siguiente: Perfil Sensorial →" onClick={onNext} />
    </div>
  )
}
