import type { Screen } from '../types'

interface Props {
  screen: Screen
  go: (s: Screen) => void
  unreadNotifs?: number
}

const ITEMS: { id: Screen; icon: string; label: string }[] = [
  { id: 'home',         icon: '🏠', label: 'Inicio' },
  { id: 'match',        icon: '🔍', label: 'Explorar' },
  { id: 'map',          icon: '🗺️', label: 'Mapas' },
  { id: 'notifications',icon: '🔔', label: 'Alertas' },
]

export default function BottomNav({ screen, go, unreadNotifs = 0 }: Props) {
  const activeTab =
    screen === 'home' ? 'home' :
    screen === 'match' || screen === 'museum' || screen === 'card' ? 'match' :
    screen === 'map' || screen === 'tour' ? 'map' :
    screen === 'notifications' ? 'notifications' : null

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 68, background: '#fff', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 8px 14px', boxShadow: '0 -4px 16px rgba(0,0,0,0.06)', zIndex: 10 }}>
      {ITEMS.map(({ id, icon, label }) => {
        const active = activeTab === id
        const badge = id === 'notifications' && unreadNotifs > 0
        return (
          <button key={id} onClick={() => go(id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: 'none', border: 'none', cursor: 'pointer', padding: '6px 14px', borderRadius: 12, position: 'relative' }}>
            <span style={{ fontSize: active ? 22 : 20, lineHeight: 1, filter: active ? 'none' : 'grayscale(0.4)' }}>{icon}</span>
            {badge && (
              <span style={{ position: 'absolute', top: 2, right: 10, width: 14, height: 14, borderRadius: '50%', background: '#EF4444', color: '#fff', fontSize: 8, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
                {unreadNotifs > 9 ? '9+' : unreadNotifs}
              </span>
            )}
            <span style={{ fontSize: 10, fontWeight: active ? 800 : 500, color: active ? '#C026D3' : '#9CA3AF', transition: 'color 0.15s' }}>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
