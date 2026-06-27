import type { Screen } from '../types'

interface Props {
  screen: Screen
  go: (s: Screen) => void
}

const ITEMS = [
  { id: 'match' as Screen, icon: '🏠', label: 'Inicio' },
  { id: 'museum' as Screen, icon: '🎭', label: 'Espacios' },
  { id: 'map' as Screen, icon: '🗺️', label: 'Mapas' },
  { id: 'profileStep1' as Screen, icon: '👤', label: 'Perfil' },
]

export default function BottomNav({ screen, go }: Props) {
  const activeTab =
    screen === 'museum' || screen === 'card' ? 'museum' :
    screen === 'map' || screen === 'tour' ? 'map' :
    screen === 'match' ? 'match' : null

  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 68, background: '#fff', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 8px 14px', boxShadow: '0 -4px 16px rgba(0,0,0,0.06)', zIndex: 10 }}>
      {ITEMS.map(({ id, icon, label }) => {
        const active = activeTab === id
        return (
          <button key={id} onClick={() => go(id)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: 'none', border: 'none', cursor: 'pointer', padding: '6px 14px', borderRadius: 12 }}>
            <span style={{ fontSize: active ? 22 : 20, lineHeight: 1, filter: active ? 'none' : 'grayscale(0.4)' }}>{icon}</span>
            <span style={{ fontSize: 10, fontWeight: active ? 800 : 500, color: active ? '#C026D3' : '#9CA3AF', transition: 'color 0.15s' }}>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
