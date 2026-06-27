import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import { MUSEUMS, ZONES } from '../data'
import type { Screen } from '../types'

interface Props {
  museumIdx: number
  profileName: string
  activeZone: string | null
  setActiveZone: (id: string | null) => void
  go: (s: Screen) => void
  onBack: () => void
}

export default function Map({ museumIdx, profileName, activeZone, setActiveZone, go, onBack }: Props & { unreadNotifs?: number }) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]
  const screen = 'map' as Screen

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      <AppBar onBack={onBack} go={go} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#111827' }}>Mapa Sensorial de {profileName}</h3>
            <p style={{ margin: 0, fontSize: 12, color: '#4B5563' }}>{m.name} · {m.loc}</p>
          </div>
          <span style={{ background: '#FAF5FF', color: '#C026D3', padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Planta Baja</span>
        </div>

        {/* SVG Map */}
        <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #F3E8FF', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', marginBottom: 14, background: '#F9F9F9' }}>
          <svg viewBox="0 0 320 255" style={{ width: '100%', display: 'block' }}>
            <rect x={0} y={0} width={320} height={255} fill="#F4F4F4" />
            <rect x={8} y={8} width={304} height={238} fill="#FAFAFA" rx={8} stroke="#E5E7EB" strokeWidth={1} />
            <line x1={148} y1={8} x2={148} y2={192} stroke="#D1D5DB" strokeWidth={1} />
            <line x1={8} y1={98} x2={312} y2={98} stroke="#D1D5DB" strokeWidth={1} />
            <line x1={8} y1={192} x2={312} y2={192} stroke="#D1D5DB" strokeWidth={1} />
            {ZONES.map(z => (
              <g key={z.id} onClick={() => setActiveZone(activeZone === z.id ? null : z.id)} style={{ cursor: 'pointer' }}>
                <rect x={z.x} y={z.y} width={z.w} height={z.h} fill={z.color} stroke={z.stroke} strokeWidth={z.isCurrent ? 2.5 : 1.5} rx={6} />
                <text x={z.x + z.w / 2} y={z.y + z.h / 2 - 7} textAnchor="middle" fontSize={9} fill={z.tc} fontWeight="700" fontFamily="Nunito,sans-serif">{z.label}</text>
                <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 8} textAnchor="middle" fontSize={8} fill={z.tc} fontFamily="Nunito,sans-serif">{z.level}</text>
              </g>
            ))}
            <circle cx={232} cy={50} r={6} fill="#C026D3" />
            <circle cx={232} cy={50} r={13} fill="none" stroke="#C026D3" strokeWidth={2} opacity={0.35} />
            <g>
              <circle cx={298} cy={236} r={13} fill="#fff" stroke="#E5E7EB" strokeWidth={1} />
              <text x={298} y={232} textAnchor="middle" fontSize={8} fill="#6B7280" fontWeight="700" fontFamily="Nunito,sans-serif">N</text>
              <text x={298} y={243} textAnchor="middle" fontSize={9} fill="#6B7280">↑</text>
            </g>
          </svg>
        </div>

        {/* Active zone info */}
        {activeZone && (() => {
          const z = ZONES.find(z => z.id === activeZone)
          if (!z) return null
          return (
            <div style={{ background: '#FAF5FF', borderRadius: 14, padding: '13px 14px', border: '1px solid #E9D5FF', marginBottom: 14, animation: 'fadeInUp 0.2s ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <h4 style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#7E22CE' }}>{z.label}</h4>
                <span style={{ fontSize: 11, color: z.tc, background: z.color, padding: '3px 8px', borderRadius: 20, fontWeight: 700, border: `1px solid ${z.stroke}` }}>{z.level}</span>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: '#6B7280', lineHeight: 1.6 }}>{z.info}</p>
            </div>
          )
        })()}

        {/* Legend */}
        <div style={{ background: '#FAFAFA', borderRadius: 14, padding: '13px 14px', border: '1px solid #F3F4F6', marginBottom: 14 }}>
          <p style={{ margin: '0 0 9px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>LEYENDA</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {[{ color: '#22C55E', label: 'Zona Tranquila' }, { color: '#06B6D4', label: 'Zona de Calma' }, { color: '#F59E0B', label: 'Ruido Moderado' }, { color: '#C026D3', label: 'Ubicación actual' }].map(({ color, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 14, height: 14, borderRadius: 4, background: color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: '#4B5563', fontWeight: 600 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Calm zone hint */}
        <div style={{ background: 'linear-gradient(135deg,#E0F2FE,#CFFAFE)', borderRadius: 14, padding: '13px 14px', border: '1px solid #BAE6FD' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 20, flexShrink: 0 }}>😌</span>
            <div>
              <p style={{ margin: '0 0 3px', fontSize: 13, fontWeight: 800, color: '#0C4A6E' }}>Zona de Calma a 30 metros</p>
              <p style={{ margin: 0, fontSize: 12, color: '#0369A1', lineHeight: 1.5 }}>Auriculares de cancelación disponibles. Iluminación regulable.</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 14px', borderTop: '1px solid #F3F4F6', background: '#fff', flexShrink: 0 }}>
        <button onClick={() => go('tour')} style={{ width: '100%', padding: 15, border: 'none', borderRadius: 16, background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 20px rgba(192,38,211,0.4)' }}>🚶 Iniciar Recorrido Seguro</button>
      </div>

      <BottomNav screen={screen} go={go} />
    </div>
  )
}
