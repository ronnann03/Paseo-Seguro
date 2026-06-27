import AppBar from '../components/AppBar'
import { MUSEUMS } from '../data'
import type { Profile, Screen } from '../types'

interface Props {
  profile: Profile
  museumIdx: number
  go: (s: Screen) => void
  onBack: () => void
}

const NEED_LABELS: Record<string, string> = {
  'calm-zones': '😌 Zonas de calma',
  'visual-guides': '🗺️ Guías visuales',
  'predictable-routes': '📍 Rutas predecibles',
  'low-crowds': '👥 Baja afluencia',
  'no-flash': '📵 Sin destellos',
  'quiet-hours': '🌙 Horarios tranquilos',
}

const LEVEL_LABELS = ['Muy baja', 'Baja', 'Moderada', 'Alta', 'Muy alta']
const CLRS = ['#22C55E', '#84CC16', '#F59E0B', '#F97316', '#EF4444']

export default function Card({ profile, museumIdx, go, onBack }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]

  return (
    <div style={{ height: '100%', background: '#F9F5FF', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      <AppBar onBack={onBack} go={go} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 80px' }}>
        {/* Card */}
        <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 48px rgba(192,38,211,0.22)', marginBottom: 16, border: '1px solid rgba(192,38,211,0.1)' }}>
          {/* Header */}
          <div style={{ background: m.grad, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 2px', fontSize: 10, fontWeight: 700, letterSpacing: '1px' }}>TARJETA INCLUSIVA DIGITAL</p>
                <h3 style={{ color: '#fff', margin: 0, fontSize: 20, fontWeight: 900 }}>{m.name}</h3>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: 12, padding: '8px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ color: '#fff', fontSize: 18, fontWeight: 900 }}>{m.compat}%</span>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 9, fontWeight: 700 }}>MATCH</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, border: '3px solid rgba(255,255,255,0.4)', flexShrink: 0 }}>🦁</div>
              <div>
                <p style={{ color: '#fff', margin: '0 0 2px', fontSize: 19, fontWeight: 900 }}>{profile.name || 'Leo'}</p>
                <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: 12 }}>{profile.age} años · Visitante</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ background: '#fff', padding: '18px 18px 16px' }}>
            <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>PERFIL SENSORIAL</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {[{ label: 'Sens. Auditiva', value: profile.auditoryLevel }, { label: 'Sens. Visual', value: profile.visualLevel }].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#4B5563', width: 120, flexShrink: 0 }}>{label}</span>
                  <div style={{ display: 'flex', gap: 3, flex: 1 }}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: i < value ? CLRS[value - 1] : '#F3F4F6' }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#9CA3AF' }}>{LEVEL_LABELS[value - 1]}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FAF5FF', borderRadius: 12, padding: '10px 12px', marginBottom: 14, border: '1px solid #E9D5FF' }}>
              <span style={{ fontSize: 18 }}>{{ full: '🟢', partial: '🟡', assisted: '🟠', dependent: '🔴' }[profile.autonomy] ?? '🟡'}</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#111827' }}>Autonomía: {{ full: 'Alta', partial: 'Parcial', assisted: 'Asistida', dependent: 'Dependiente' }[profile.autonomy] ?? 'Parcial'}</p>
                <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>Comunicación: {['', 'No verbal', 'Mínima', 'Funcional', 'Fluida'][profile.verbalFluency]}</p>
              </div>
            </div>

            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>APOYOS SENSORIALES</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
              {(profile.needs ?? ['calm-zones', 'visual-guides']).map(n => (
                <span key={n} style={{ padding: '5px 11px', borderRadius: 20, background: '#FAF5FF', color: '#7E22CE', fontSize: 11, fontWeight: 700 }}>{NEED_LABELS[n] ?? n}</span>
              ))}
            </div>

            <div style={{ background: 'linear-gradient(135deg,#F0FDF4,#ECFDF5)', borderRadius: 12, padding: 12, border: '1px solid #BBF7D0' }}>
              <p style={{ margin: '0 0 5px', fontSize: 12, fontWeight: 800, color: '#15803D' }}>✓ Recomendaciones del Espacio para {profile.name || 'Leo'}</p>
              <p style={{ margin: 0, fontSize: 12, color: '#166534', lineHeight: 1.7 }}>{'• Pide auriculares en recepción\n• Salas de oro y textiles son más tranquilas\n• Zona de Calma junto al Jardín Principal'}</p>
            </div>
          </div>
        </div>

        {/* QR */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #F3E8FF' }}>
          <svg width={80} height={80} viewBox="0 0 80 80">
            <rect x={0} y={0} width={80} height={80} fill="#FAF5FF" rx={8} />
            {[0,1,2,3,4,5].flatMap(r => [0,1,2,3,4,5].map(c =>
              (r + c) % 2 === 0 ? <rect key={`${r}-${c}`} x={10+c*10} y={10+r*10} width={8} height={8} rx={1} fill="#C026D3" /> : null
            ))}
            <rect x={10} y={10} width={20} height={20} rx={3} fill="none" stroke="#C026D3" strokeWidth={2} />
            <rect x={50} y={10} width={20} height={20} rx={3} fill="none" stroke="#C026D3" strokeWidth={2} />
            <rect x={10} y={50} width={20} height={20} rx={3} fill="none" stroke="#C026D3" strokeWidth={2} />
          </svg>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: '#4B5563' }}>Muestra esta tarjeta al ingresar</p>
          <p style={{ margin: 0, fontSize: 10, color: '#9CA3AF' }}>El personal podrá ver el perfil completo</p>
        </div>
      </div>

      <div style={{ padding: '12px 14px', borderTop: '1px solid #F3F4F6', background: '#fff', flexShrink: 0 }}>
        <button onClick={() => go('map')} style={{ width: '100%', padding: 14, border: 'none', borderRadius: 14, background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 16px rgba(192,38,211,0.4)' }}>🗺️ Ver Mapa Sensorial →</button>
      </div>
    </div>
  )
}
