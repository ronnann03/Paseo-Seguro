import StepBar from '../components/StepBar'
import CTA from '../components/CTA'
import type { CertMuseum } from '../types'

interface Props {
  certMuseum: CertMuseum
  onChange: (p: Partial<CertMuseum>) => void
  onBack: () => void
  onNext: () => void
}

const TYPES = [
  { id: 'museo',   icon: '🏛️', label: 'Museo' },
  { id: 'galeria', icon: '🖼️', label: 'Galería' },
  { id: 'centro',  icon: '🎭', label: 'Centro Cultural' },
  { id: 'parque',  icon: '🌿', label: 'Parque/Jardín' },
]

const CITIES = ['Lima', 'Cusco', 'Arequipa', 'Trujillo', 'Otro']
const HOURS  = ['8:00 - 17:00', '9:00 - 18:00', '10:00 - 18:00', '10:00 - 20:00']

export default function CertReg1({ certMuseum: cm, onChange, onBack, onNext }: Props) {
  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Certifica tu Espacio" step={1} total={4} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 20px' }}>
        <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', borderRadius: 14, padding: '13px 14px', marginBottom: 20, border: '1px solid #E9D5FF', display: 'flex', gap: 10 }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>✨</span>
          <p style={{ margin: 0, fontSize: 13, color: '#4B5563', lineHeight: 1.6 }}>Sube los datos sensoriales de tu espacio para ayudar a familias en toda la red Paseo Seguro.</p>
        </div>

        {/* Name */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>NOMBRE DEL ESPACIO</p>
          <input type="text" value={cm.name} onChange={ev => onChange({ name: ev.target.value })} style={{ width: '100%', border: '2px solid #F3E8FF', borderRadius: 14, padding: '13px 16px', fontSize: 15, fontWeight: 700, color: '#111827', outline: 'none', fontFamily: 'Nunito,sans-serif', boxSizing: 'border-box' }} onFocus={ev => (ev.target.style.borderColor = '#C026D3')} onBlur={ev => (ev.target.style.borderColor = '#F3E8FF')} />
        </div>

        {/* Type */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>TIPO DE ESPACIO</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {TYPES.map(({ id, icon, label }) => {
              const active = cm.type === id
              return (
                <div key={id} onClick={() => onChange({ type: id })} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '11px 12px', borderRadius: 12, border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', background: active ? '#FAF5FF' : '#fff', cursor: 'pointer' }}>
                  <span style={{ fontSize: 18 }}>{icon}</span>
                  <span style={{ fontSize: 13, fontWeight: active ? 800 : 600, color: active ? '#C026D3' : '#111827' }}>{label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* City */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>CIUDAD</p>
          <div style={{ display: 'flex', gap: 7 }}>
            {CITIES.map(city => {
              const active = cm.city === city
              return <button key={city} onClick={() => onChange({ city })} style={{ flex: 1, padding: '10px 0', border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', borderRadius: 10, background: active ? '#FAF5FF' : '#fff', color: active ? '#C026D3' : '#4B5563', fontWeight: active ? 800 : 600, fontSize: 11, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>{city}</button>
            })}
          </div>
        </div>

        {/* Hours */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>HORARIO DE ATENCIÓN</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {HOURS.map(h => {
              const active = cm.hours === h
              return <button key={h} onClick={() => onChange({ hours: h })} style={{ flex: 1, padding: '10px 4px', border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', borderRadius: 10, background: active ? '#FAF5FF' : '#fff', color: active ? '#C026D3' : '#4B5563', fontWeight: active ? 800 : 600, fontSize: 10, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>{h}</button>
            })}
          </div>
        </div>

        {/* Photo upload */}
        <div style={{ background: '#FAFAFA', borderRadius: 14, border: '2px dashed #E9D5FF', padding: '18px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <span style={{ fontSize: 28 }}>📸</span>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#7E22CE' }}>Sube fotos del espacio</p>
          <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>JPG, PNG · Máximo 10 fotos</p>
        </div>
      </div>

      <CTA label="Siguiente: Recorrido Sensorial →" onClick={onNext} />
    </div>
  )
}
