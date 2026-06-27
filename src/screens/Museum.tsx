import { useState } from 'react'
import BottomNav from '../components/BottomNav'
import { MUSEUMS, REVIEWS } from '../data'
import type { Screen } from '../types'

interface Props {
  museumIdx: number
  profileName: string
  go: (s: Screen) => void
  onBack: () => void
  favorites: string[]
  onToggleFavorite: (id: string) => void
  unreadNotifs: number
}

export default function Museum({ museumIdx, profileName, go, onBack, favorites, onToggleFavorite, unreadNotifs }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]
  const screen = 'museum' as Screen
  const reviews = REVIEWS[m.id] ?? []
  const isFav = favorites.includes(m.id)
  const [tab, setTab] = useState<'info' | 'reviews'>('info')

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      {/* Hero */}
      <div style={{ background: m.grad, padding: '46px 18px 18px', flexShrink: 0, position: 'relative' }}>
        <button onClick={onBack} style={{ position: 'absolute', top: 12, left: 14, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, color: '#fff' }}>←</button>
        <button onClick={() => onToggleFavorite(m.id)} style={{ position: 'absolute', top: 12, right: m.cert ? 118 : 14, width: 36, height: 36, borderRadius: '50%', background: isFav ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: isFav ? '1.5px solid rgba(239,68,68,0.5)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18 }}>
          {isFav ? '❤️' : '🤍'}
        </button>
        {m.cert && <span style={{ position: 'absolute', top: 12, right: 14, background: '#22C55E', color: '#fff', padding: '5px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700 }}>✓ CERTIFICADO</span>}
        <h2 style={{ color: '#fff', margin: '0 0 3px', fontSize: 24, fontWeight: 900 }}>{m.name}</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 8px', fontSize: 13 }}>{m.sub}</p>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>📍 {m.loc}</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
          <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}>🕐 {m.hours}</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #F3E8FF', flexShrink: 0 }}>
        {[['info', `ℹ️ Información`], ['reviews', `⭐ Reseñas (${reviews.length})`]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id as 'info' | 'reviews')} style={{ flex: 1, padding: '12px 0', background: 'none', border: 'none', borderBottom: tab === id ? '3px solid #C026D3' : '3px solid transparent', color: tab === id ? '#C026D3' : '#6B7280', fontWeight: tab === id ? 800 : 600, fontSize: 13, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', transition: 'color 0.15s' }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px 100px' }}>
        {tab === 'info' ? (
          <>
            {/* Compat */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', borderRadius: 16, padding: 16, marginBottom: 16, border: '1px solid #E9D5FF' }}>
              <div style={{ width: 62, height: 62, borderRadius: '50%', background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: '#fff', fontSize: 18, fontWeight: 900 }}>{m.compat}%</span>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#111827' }}>Compatibilidad con {profileName}</p>
                <p style={{ margin: 0, fontSize: 12, color: '#4B5563', lineHeight: 1.5 }}>Espacio recomendado según el perfil sensorial</p>
              </div>
            </div>

            {/* Metrics */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {[
                { icon: '🔇', label: 'Ruido',       value: ['', 'Muy bajo', 'Bajo', 'Moderado', 'Alto'][m.noise], color: m.noise <= 2 ? '#22C55E' : '#F59E0B' },
                { icon: '💡', label: 'Iluminación', value: ['', 'Tenue', 'Moderada', 'Intensa'][m.light],         color: m.light <= 2 ? '#06B6D4' : '#F59E0B' },
                { icon: '😌', label: 'Zonas Calma', value: `${m.calm} disponibles`,                               color: '#C026D3' },
              ].map(({ icon, label, value, color }) => (
                <div key={label} style={{ flex: 1, minWidth: 90, background: '#FAFAFA', borderRadius: 14, padding: '12px 8px', border: '1px solid #F3F4F6', textAlign: 'center' }}>
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                  <p style={{ margin: 0, fontSize: 10, color: '#9CA3AF', fontWeight: 600 }}>{label}</p>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 800, color }}>{value}</p>
                </div>
              ))}
            </div>

            {/* Reasons */}
            <h4 style={{ margin: '0 0 10px', fontSize: 14, fontWeight: 800, color: '#111827' }}>💜 ¿Por qué es ideal para {profileName}?</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {m.reasons.map(({ i, t }) => (
                <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: 12, borderRadius: 12, background: '#FAFAFA', border: '1px solid #F3E8FF' }}>
                  <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{i}</span>
                  <span style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.5, fontWeight: 600 }}>{t}</span>
                </div>
              ))}
            </div>

            {/* Cert */}
            {m.cert && (
              <div style={{ background: 'linear-gradient(135deg,#F0FDF4,#ECFDF5)', borderRadius: 16, padding: 16, border: '1px solid #BBF7D0' }}>
                <h4 style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 800, color: '#15803D' }}>✓ Certificación Inclusiva Verificada</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {['Mapa sensorial', 'Personal capacitado', 'Zona de calma', 'Guías adaptadas', 'Señalización accesible'].map(item => (
                    <span key={item} style={{ padding: '4px 11px', borderRadius: 20, background: '#DCFCE7', color: '#15803D', fontSize: 11, fontWeight: 700 }}>✓ {item}</span>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Reviews */}
            {reviews.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 24px', color: '#9CA3AF' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>💬</div>
                <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Aún no hay reseñas para este espacio.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {reviews.map((r, i) => (
                  <div key={i} style={{ background: '#FAFAFA', borderRadius: 16, padding: 16, border: '1px solid #F3E8FF' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{r.avatar}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#111827' }}>{r.name}</p>
                        <p style={{ margin: '2px 0 0', fontSize: 11, color: '#9CA3AF' }}>{r.child}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: 2 }}>
                          {Array.from({ length: 5 }, (_, j) => <span key={j} style={{ fontSize: 12, color: j < r.stars ? '#FBBF24' : '#E5E7EB' }}>★</span>)}
                        </div>
                        <p style={{ margin: '2px 0 0', fontSize: 10, color: '#9CA3AF' }}>{r.date}</p>
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: '#4B5563', lineHeight: 1.7, fontStyle: 'italic' }}>"{r.text}"</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <div style={{ padding: '12px 14px', borderTop: '1px solid #F3F4F6', display: 'flex', gap: 10, background: '#fff', flexShrink: 0 }}>
        <button onClick={() => go('card')} style={{ flex: 1, padding: 13, border: '2px solid #C026D3', borderRadius: 14, background: '#fff', color: '#C026D3', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>🎫 Tarjeta Inclusiva</button>
        <button onClick={() => go('map')} style={{ flex: 1, padding: 13, border: 'none', borderRadius: 14, background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 16px rgba(192,38,211,0.4)' }}>🗺️ Mapa Sensorial</button>
      </div>

      <BottomNav screen={screen} go={go} unreadNotifs={unreadNotifs} />
    </div>
  )
}
