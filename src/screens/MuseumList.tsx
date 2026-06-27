import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import NoiseBadge from '../components/NoiseBadge'
import { MUSEUMS } from '../data'
import type { Screen } from '../types'

interface Props {
  profileName: string
  onBack: () => void
  go: (s: Screen) => void
  onSelectMuseum: (idx: number) => void
}

export default function MuseumList({ profileName, onBack, go, onSelectMuseum }: Props) {
  const screen = 'match' as Screen

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      <AppBar showBack={false} onBack={onBack} />

      <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', padding: '14px 18px', borderBottom: '1px solid #F3E8FF', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>🦁</div>
        <div>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#111827' }}>¡Espacios para {profileName || 'Leo'}! 🎉</p>
          <p style={{ margin: 0, fontSize: 12, color: '#4B5563' }}>Basado en tu perfil sensorial · 3 espacios culturales compatibles</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 80px' }}>
        {MUSEUMS.map((m, i) => (
          <div key={m.id} onClick={() => { onSelectMuseum(i); go('museum') }} style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 14, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #F3E8FF', cursor: 'pointer' }}>
            <div style={{ height: 118, background: m.grad, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                {m.cert && <span style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>✓ CERTIFICADO INCLUSIVO</span>}
                <div style={{ background: '#22C55E', color: '#fff', padding: '6px 12px', borderRadius: 24, fontSize: 14, fontWeight: 900, boxShadow: '0 2px 8px rgba(0,0,0,0.2)', marginLeft: 'auto' }}>{m.compat}% Match</div>
              </div>
              <div>
                <h3 style={{ color: '#fff', margin: '0 0 2px', fontSize: 18, fontWeight: 800 }}>{m.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: 12 }}>{m.sub}</p>
              </div>
            </div>

            <div style={{ padding: '13px 14px 12px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                <span style={{ fontSize: 12 }}>📍</span>
                <span style={{ fontSize: 12, color: '#4B5563', fontWeight: 600 }}>{m.loc}</span>
              </div>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 10 }}>
                {m.tags.map(tag => <span key={tag} style={{ padding: '3px 9px', borderRadius: 20, background: '#FAF5FF', color: '#7E22CE', fontSize: 11, fontWeight: 700 }}>{tag}</span>)}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <NoiseBadge level={m.noise} />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 20, background: '#E0F2FE', color: '#0369A1', fontSize: 11, fontWeight: 700 }}>😌 {m.calm} zonas</span>
                </div>
                <button onClick={ev => { ev.stopPropagation(); onSelectMuseum(i); go('museum') }} style={{ background: '#C026D3', color: '#fff', border: 'none', borderRadius: 10, padding: '7px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Ver más →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav screen={screen} go={go} />
    </div>
  )
}
