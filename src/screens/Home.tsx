import BottomNav from '../components/BottomNav'
import { MUSEUMS } from '../data'
import type { Profile, Screen } from '../types'

interface Props {
  profile: Profile
  go: (s: Screen) => void
  favorites: string[]
  unreadNotifs: number
  visitCount: number
}

export default function Home({ profile, go, favorites, unreadNotifs, visitCount }: Props) {
  const screen = 'home' as Screen
  const hour = new Date().getHours()
  const greeting = hour < 12 ? '¡Buenos días' : hour < 18 ? '¡Buenas tardes' : '¡Buenas noches'
  const recommended = MUSEUMS.slice(0, 2)

  return (
    <div style={{ height: '100%', background: '#F9F5FF', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#2D0060,#7C3AED,#C026D3)', padding: '46px 18px 22px', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: '0 0 4px', fontWeight: 600 }}>{greeting}!</p>
            <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 900, margin: '0 0 6px', letterSpacing: '-0.5px' }}>
              {profile.avatar} {profile.name || 'Familia'}
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 20, padding: '5px 12px', backdropFilter: 'blur(8px)' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ADE80', display: 'block', animation: 'pulse 2s ease-in-out infinite' }} />
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: 700 }}>Todo listo para explorar</span>
            </div>
          </div>
          <button onClick={() => go('notifications')} style={{ position: 'relative', width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 20 }}>
            🔔
            {unreadNotifs > 0 && (
              <span style={{ position: 'absolute', top: 4, right: 4, width: 16, height: 16, borderRadius: '50%', background: '#EF4444', color: '#fff', fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.2)' }}>{unreadNotifs}</span>
            )}
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          {[
            { n: String(visitCount), label: 'Visitas', icon: '🏛️' },
            { n: String(favorites.length), label: 'Favoritos', icon: '❤️' },
            { n: `${MUSEUMS[0].compat}%`, label: 'Mejor match', icon: '🎯' },
          ].map(({ n, label, icon }) => (
            <div key={label} style={{ flex: 1, background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', borderRadius: 14, padding: '10px 8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.15)' }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <p style={{ color: '#fff', fontSize: 17, fontWeight: 900, margin: '3px 0 2px' }}>{n}</p>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 10, fontWeight: 600, margin: 0 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 16px 80px' }}>
        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
          {[
            { icon: '🔍', label: 'Buscar Espacios', sub: `${MUSEUMS.length} disponibles`, action: () => go('match'), color: '#FAF5FF', border: '#E9D5FF', iconBg: 'linear-gradient(135deg,#7C3AED,#C026D3)' },
            { icon: '🎫', label: 'Tarjeta Inclusiva', sub: `Perfil de ${profile.name || 'Leo'}`, action: () => go('card'), color: '#F0FDF4', border: '#BBF7D0', iconBg: 'linear-gradient(135deg,#22C55E,#16A34A)' },
            { icon: '🗺️', label: 'Mapa Sensorial', sub: 'Último: Museo Larco', action: () => go('map'), color: '#E0F2FE', border: '#BAE6FD', iconBg: 'linear-gradient(135deg,#06B6D4,#0284C7)' },
            { icon: '👤', label: 'Editar Perfil', sub: `${profile.age} años · ${['', 'No verbal', 'Mínima', 'Funcional', 'Fluida'][profile.verbalFluency]}`, action: () => go('profileStep1'), color: '#FEF9C3', border: '#FDE68A', iconBg: 'linear-gradient(135deg,#F59E0B,#D97706)' },
          ].map(({ icon, label, sub, action, color, border, iconBg }) => (
            <button key={label} onClick={action} style={{ background: color, border: `1.5px solid ${border}`, borderRadius: 18, padding: '14px 12px', textAlign: 'left', cursor: 'pointer', fontFamily: 'Nunito,sans-serif', display: 'flex', flexDirection: 'column', gap: 8, transition: 'all 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = '' }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{icon}</div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: '#111827' }}>{label}</p>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#6B7280', fontWeight: 600 }}>{sub}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Recommended */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#111827' }}>🌟 Recomendados para hoy</h3>
          <button onClick={() => go('match')} style={{ background: 'none', border: 'none', color: '#C026D3', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Ver todos →</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {recommended.map((m, i) => (
            <div key={m.id} onClick={() => { go('match') }} style={{ borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', border: '1px solid #F3E8FF', cursor: 'pointer', display: 'flex', height: 88 }}>
              <div style={{ width: 88, background: m.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 32 }}>{['🏛️', '🎨', '🖼️', '🏺', '🎭'][i] || '🏛️'}</span>
              </div>
              <div style={{ flex: 1, padding: '12px 14px', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#111827' }}>{m.name}</p>
                  <span style={{ background: '#DCFCE7', color: '#15803D', padding: '3px 8px', borderRadius: 20, fontSize: 11, fontWeight: 800 }}>{m.compat}%</span>
                </div>
                <p style={{ margin: '3px 0 0', fontSize: 11, color: '#9CA3AF' }}>📍 {m.loc} · 🕐 {m.hours}</p>
                {m.cert && <span style={{ marginTop: 5, fontSize: 10, fontWeight: 700, color: '#15803D' }}>✅ Certificado Inclusivo</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Cert CTA */}
        <div style={{ marginTop: 18, background: 'linear-gradient(135deg,#1A003A,#2D006A)', borderRadius: 18, padding: '18px 16px', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>🎭</div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 800, color: '#fff' }}>¿Tienes un espacio cultural?</p>
            <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>Certifícalo y aparece en el buscador de familias</p>
          </div>
          <button onClick={() => go('certReg1')} style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: 14, padding: '8px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', flexShrink: 0 }}>Certificar →</button>
        </div>
      </div>

      <BottomNav screen={screen} go={go} unreadNotifs={unreadNotifs} />
    </div>
  )
}
