import StepBar from '../components/StepBar'
import CTA from '../components/CTA'
import type { CertMuseum } from '../types'

interface Props {
  certMuseum: CertMuseum
  onChange: (p: Partial<CertMuseum>) => void
  onBack: () => void
  onNext: () => void
}

const FEATURES = [
  { id: 'calm-zone',     icon: '😌', label: 'Zona de Calma señalizada' },
  { id: 'headphones',    icon: '🎧', label: 'Auriculares disponibles' },
  { id: 'visual-guides', icon: '🗺️', label: 'Guías visuales' },
  { id: 'quiet-hours',   icon: '🌙', label: 'Horarios tranquilos' },
  { id: 'trained-staff', icon: '👥', label: 'Personal capacitado' },
  { id: 'sensory-map',   icon: '📍', label: 'Mapa sensorial impreso' },
  { id: 'dim-lighting',  icon: '💡', label: 'Iluminación regulable' },
  { id: 'no-flash',      icon: '📵', label: 'Sin destellos' },
]

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

export default function CertReg3({ certMuseum: cm, onChange, onBack, onNext }: Props) {
  const toggleFeature = (id: string) => {
    const features = cm.features.includes(id)
      ? cm.features.filter(f => f !== id)
      : [...cm.features, id]
    onChange({ features })
  }

  const toggleDay = (day: string) => {
    const quietDays = cm.quietDays.includes(day)
      ? cm.quietDays.filter(d => d !== day)
      : [...cm.quietDays, day]
    onChange({ quietDays })
  }

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Zonas de Calma y Consejos" step={3} total={4} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 20px' }}>
        {/* Features */}
        <div style={{ marginBottom: 20 }}>
          <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>SERVICIOS INCLUSIVOS DISPONIBLES</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {FEATURES.map(({ id, icon, label }) => {
              const active = cm.features.includes(id)
              return (
                <div key={id} onClick={() => toggleFeature(id)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 11px', borderRadius: 12, border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', background: active ? '#FAF5FF' : '#fff', cursor: 'pointer' }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: active ? '#C026D3' : '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>{icon}</div>
                  <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, color: active ? '#7E22CE' : '#4B5563', lineHeight: 1.3 }}>{label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quiet days */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>DÍAS MÁS TRANQUILOS</p>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {DAYS.map(day => {
              const active = cm.quietDays.includes(day)
              return <button key={day} onClick={() => toggleDay(day)} style={{ padding: '7px 13px', borderRadius: 20, border: '2px solid', borderColor: active ? '#C026D3' : '#F3E8FF', background: active ? '#FAF5FF' : '#fff', color: active ? '#C026D3' : '#4B5563', fontWeight: active ? 800 : 600, fontSize: 12, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>{day}</button>
            })}
          </div>
        </div>

        {/* Tips */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: '0 0 7px', fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '0.8px' }}>CONSEJOS PARA FAMILIAS</p>
          <textarea value={cm.tips} onChange={ev => onChange({ tips: ev.target.value })} rows={4} style={{ width: '100%', border: '2px solid #F3E8FF', borderRadius: 14, padding: '13px 14px', fontSize: 13, color: '#111827', outline: 'none', fontFamily: 'Nunito,sans-serif', resize: 'none', lineHeight: 1.6, boxSizing: 'border-box' }} onFocus={ev => (ev.target.style.borderColor = '#C026D3')} onBlur={ev => (ev.target.style.borderColor = '#F3E8FF')} />
        </div>
      </div>

      <CTA label="Siguiente: Vista Previa →" onClick={onNext} />
    </div>
  )
}
