import StepBar from '../components/StepBar'
import type { CertMuseum } from '../types'

interface Props {
  certMuseum: CertMuseum
  onChange: (p: Partial<CertMuseum>) => void
  onBack: () => void
  onHome: () => void
}

const FEAT_LABELS: Record<string, string> = {
  'calm-zone':     '😌 Zona de Calma',
  'headphones':    '🎧 Auriculares',
  'visual-guides': '🗺️ Guías visuales',
  'quiet-hours':   '🌙 Horarios tranquilos',
  'trained-staff': '👥 Personal capacitado',
  'sensory-map':   '📍 Mapa sensorial',
  'dim-lighting':  '💡 Iluminación regulable',
  'no-flash':      '📵 Sin destellos',
}

export default function CertReg4({ certMuseum: cm, onChange, onBack, onHome }: Props) {
  return (
    <div style={{ height: '100%', background: '#F9F5FF', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      <StepBar title="Vista Previa · Publicar" step={4} total={4} onBack={onBack} />

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 14px 20px' }}>
        <p style={{ margin: '0 0 12px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>ASÍ VERÁN TU ESPACIO LAS FAMILIAS</p>

        {/* Preview card */}
        <div style={{ borderRadius: 22, overflow: 'hidden', boxShadow: '0 12px 36px rgba(192,38,211,0.18)', marginBottom: 16, border: '1px solid rgba(192,38,211,0.12)' }}>
          <div style={{ background: 'linear-gradient(140deg,#0C4A6E 0%,#0284C7 60%,#06B6D4 100%)', padding: '18px 18px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.7)', margin: '0 0 2px', fontSize: 10, fontWeight: 700, letterSpacing: '1px' }}>TARJETA CERTIFICADA · PASEO SEGURO</p>
                <h3 style={{ color: '#fff', margin: 0, fontSize: 20, fontWeight: 900 }}>{cm.name}</h3>
              </div>
              <div style={{ background: '#22C55E', color: '#fff', padding: '6px 12px', borderRadius: 20, fontSize: 13, fontWeight: 900 }}>✓ CERT</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>📍 {cm.city}</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>🕐 {cm.hours}</span>
            </div>
          </div>

          <div style={{ background: '#fff', padding: '15px 16px' }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 13 }}>
              {[{ icon: '🏛️', label: 'Salas', val: cm.rooms.length }, { icon: '😌', label: 'Servicios', val: cm.features.length }, { icon: '🌙', label: 'Días quiet', val: cm.quietDays.length }].map(({ icon, label, val }) => (
                <div key={label} style={{ flex: 1, background: '#FAFAFA', borderRadius: 12, padding: '10px 6px', textAlign: 'center', border: '1px solid #F3E8FF' }}>
                  <p style={{ fontSize: 20, margin: '0 0 3px' }}>{icon}</p>
                  <p style={{ margin: 0, fontSize: 16, fontWeight: 900, color: '#111827' }}>{val}</p>
                  <p style={{ margin: 0, fontSize: 10, color: '#9CA3AF' }}>{label}</p>
                </div>
              ))}
            </div>

            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>SERVICIOS INCLUSIVOS</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {cm.features.map(f => <span key={f} style={{ padding: '5px 11px', borderRadius: 20, background: '#FAF5FF', color: '#7E22CE', fontSize: 11, fontWeight: 700 }}>{FEAT_LABELS[f] ?? f}</span>)}
            </div>

            <div style={{ background: 'linear-gradient(135deg,#F0FDF4,#ECFDF5)', borderRadius: 12, padding: '11px 12px', border: '1px solid #BBF7D0' }}>
              <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 800, color: '#15803D' }}>💬 Consejos del espacio</p>
              <p style={{ margin: 0, fontSize: 12, color: '#166534', lineHeight: 1.6 }}>{cm.tips || 'Sin consejos aún.'}</p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background: '#fff', borderRadius: 16, padding: '15px 16px', border: '1px solid #F3E8FF', marginBottom: 4 }}>
          <h4 style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 800, color: '#111827' }}>📊 Notificaciones Personalizadas</h4>
          <p style={{ margin: '0 0 10px', fontSize: 12, color: '#4B5563', lineHeight: 1.6 }}>Las familias recibirán alertas adaptadas al perfil sensorial de su hijo/a cuando visiten tu espacio.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {[
              { icon: '🔔', txt: 'Aviso si el ruido sube de nivel' },
              { icon: '😌', txt: 'Ubicación de Zona de Calma más cercana' },
              { icon: '🗺️', txt: 'Ruta óptima para el perfil del niño/a' },
              { icon: '⭐', txt: 'Valoración de la experiencia al salir' },
            ].map(({ icon, txt }) => (
              <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 10, background: '#FAFAFA' }}>
                <span style={{ fontSize: 16 }}>{icon}</span>
                <span style={{ fontSize: 12, color: '#4B5563', fontWeight: 600 }}>{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      {cm.published ? (
        <div style={{ padding: '12px 14px', borderTop: '1px solid #F3F4F6', background: '#fff', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ background: 'linear-gradient(135deg,#F0FDF4,#ECFDF5)', borderRadius: 14, padding: '13px 16px', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>🎉</span>
            <div>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#15803D' }}>¡Espacio Publicado!</p>
              <p style={{ margin: 0, fontSize: 12, color: '#166534' }}>Ya apareces en la red Paseo Seguro</p>
            </div>
          </div>
          <button onClick={onHome} style={{ width: '100%', padding: 13, border: 'none', borderRadius: 14, background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>← Volver al inicio</button>
        </div>
      ) : (
        <div style={{ padding: '12px 14px', borderTop: '1px solid #F3F4F6', background: '#fff', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button onClick={() => onChange({ published: true })} style={{ width: '100%', padding: 16, border: 'none', borderRadius: 16, background: 'linear-gradient(135deg,#7C3AED 0%,#C026D3 100%)', color: '#fff', fontSize: 15, fontWeight: 900, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 6px 24px rgba(192,38,211,0.45)' }}>🚀 Publicar y Certificar</button>
          <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF', textAlign: 'center' }}>Gratis · Verificación en 24h · Certificación oficial</p>
        </div>
      )}
    </div>
  )
}
