import StepBar from '../components/StepBar'
import CTA from '../components/CTA'
import type { Profile } from '../types'

interface Props {
  profile: Profile
  onChange: (p: Partial<Profile>) => void
  onBack: () => void
  onNext: () => void
}

const AUTONOMY = [
  { id: 'full' as const,      icon: '🟢', label: 'Alta autonomía',       desc: 'Puede explorar de forma independiente' },
  { id: 'partial' as const,   icon: '🟡', label: 'Autonomía parcial',    desc: 'Necesita supervisión ocasional' },
  { id: 'assisted' as const,  icon: '🟠', label: 'Asistencia constante', desc: 'Requiere acompañamiento cercano' },
  { id: 'dependent' as const, icon: '🔴', label: 'Dependencia total',    desc: 'Necesita apoyo en cada momento' },
]

const NEEDS = [
  { id: 'calm-zones',        icon: '😌', label: 'Necesita zonas de calma' },
  { id: 'visual-guides',     icon: '🗺️', label: 'Prefiere guías visuales' },
  { id: 'predictable-routes',icon: '📍', label: 'Rutas predecibles y claras' },
  { id: 'low-crowds',        icon: '👥', label: 'Prefiere baja afluencia' },
  { id: 'no-flash',          icon: '📵', label: 'Evita luces de destello' },
  { id: 'quiet-hours',       icon: '🌙', label: 'Prefiere horarios tranquilos' },
]

export default function Profile3({ profile, onChange, onBack, onNext }: Props) {
  const toggleNeed = (id: string) => {
    const needs = profile.needs.includes(id)
      ? profile.needs.filter(n => n !== id)
      : [...profile.needs, id]
    onChange({ needs })
  }

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Autonomía y Necesidades" step={3} total={3} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 18px' }}>
        {/* Autonomy */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>
            ¿CÓMO SE DESPLAZA {(profile.name || 'TU GUERRERO/A').toUpperCase()} EN ESPACIOS NUEVOS?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {AUTONOMY.map(({ id, icon, label, desc }) => {
              const active = profile.autonomy === id
              return (
                <div key={id} onClick={() => onChange({ autonomy: id })} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 13px', borderRadius: 12, border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', background: active ? '#FAF5FF' : '#fff', cursor: 'pointer' }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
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

        {/* Needs */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>NECESIDADES ESPECÍFICAS</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {NEEDS.map(({ id, icon, label }) => {
              const checked = profile.needs.includes(id)
              return (
                <div key={id} onClick={() => toggleNeed(id)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: checked ? '#FAF5FF' : '#FAFAFA', border: '2px solid', borderColor: checked ? '#C026D3' : '#F3E8FF', cursor: 'pointer' }}>
                  <span style={{ fontSize: 16 }}>{icon}</span>
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: checked ? '#7E22CE' : '#111827' }}>{label}</span>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: checked ? '#C026D3' : '#fff', border: '2px solid', borderColor: checked ? '#C026D3' : '#D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {checked && <span style={{ color: '#fff', fontSize: 12, fontWeight: 800, lineHeight: 1 }}>✓</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <CTA label="✨ Ver mis Recomendaciones" onClick={onNext} primary />
    </div>
  )
}
