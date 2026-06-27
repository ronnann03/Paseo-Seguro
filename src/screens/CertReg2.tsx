import StepBar from '../components/StepBar'
import CTA from '../components/CTA'
import type { CertMuseum, CertRoom } from '../types'

interface Props {
  certMuseum: CertMuseum
  onChange: (p: Partial<CertMuseum>) => void
  onBack: () => void
  onNext: () => void
}

const NOISE_LABELS = ['', 'Muy sil.', 'Silenc.', 'Moderado', 'Alto']
const LIGHT_LABELS = ['', 'Tenue', 'Mod.', 'Intensa', 'Muy int.']

function updateRoom(rooms: CertRoom[], id: number, patch: Partial<CertRoom>): CertRoom[] {
  return rooms.map(r => r.id === id ? { ...r, ...patch } : r)
}

export default function CertReg2({ certMuseum: cm, onChange, onBack, onNext }: Props) {
  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Recorrido Sensorial" step={2} total={4} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 20px' }}>
        <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', borderRadius: 14, padding: '13px 14px', marginBottom: 18, border: '1px solid #E9D5FF', display: 'flex', gap: 10 }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>🗺️</span>
          <p style={{ margin: 0, fontSize: 13, color: '#4B5563', lineHeight: 1.6 }}>Describe el recorrido sala por sala para que las familias sepan qué esperar en cada espacio.</p>
        </div>

        <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>SALAS DEL RECORRIDO</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
          {cm.rooms.map((room, i) => (
            <div key={room.id} style={{ borderRadius: 14, border: '1px solid #F3E8FF', overflow: 'hidden' }}>
              <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#fff)', padding: '11px 13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F3E8FF' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: '#C026D3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{room.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 600 }}>⏱ {room.dur}</span>
                  <button onClick={() => onChange({ rooms: cm.rooms.filter(r => r.id !== room.id) })} style={{ width: 22, height: 22, borderRadius: '50%', background: '#FEE2E2', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>✕</button>
                </div>
              </div>
              <div style={{ padding: '10px 13px 12px', display: 'flex', gap: 10 }}>
                {/* Noise */}
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 5px', fontSize: 10, fontWeight: 700, color: '#9CA3AF' }}>🔊 RUIDO</p>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[1, 2, 3, 4].map(v => (
                      <button key={v} onClick={() => onChange({ rooms: updateRoom(cm.rooms, room.id, { noise: v }) })} style={{ flex: 1, padding: '5px 0', borderRadius: 6, border: '2px solid', borderColor: room.noise === v ? '#C026D3' : '#F3E8FF', background: room.noise === v ? '#C026D3' : '#fff', color: room.noise === v ? '#fff' : '#4B5563', fontSize: 9, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
                        {NOISE_LABELS[v]}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Light */}
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 5px', fontSize: 10, fontWeight: 700, color: '#9CA3AF' }}>💡 LUZ</p>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[1, 2, 3, 4].map(v => (
                      <button key={v} onClick={() => onChange({ rooms: updateRoom(cm.rooms, room.id, { light: v }) })} style={{ flex: 1, padding: '5px 0', borderRadius: 6, border: '2px solid', borderColor: room.light === v ? '#7C3AED' : '#F3E8FF', background: room.light === v ? '#7C3AED' : '#fff', color: room.light === v ? '#fff' : '#4B5563', fontSize: 9, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
                        {LIGHT_LABELS[v]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => {
          const id = Date.now()
          onChange({ rooms: [...cm.rooms, { id, name: 'Nueva Sala', noise: 1, light: 2, dur: '10 min', added: true }] })
        }} style={{ width: '100%', padding: 12, border: '2px dashed #E9D5FF', borderRadius: 14, background: '#FAF5FF', color: '#C026D3', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          + Agregar otra sala
        </button>
      </div>

      <CTA label="Siguiente: Zonas de Calma →" onClick={onNext} />
    </div>
  )
}
