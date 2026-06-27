import type { Screen } from '../types'

interface Props {
  showBack?: boolean
  onBack: () => void
  notifCount?: number
  go?: (s: Screen) => void
  avatar?: string
}

export default function AppBar({ showBack = true, onBack, notifCount = 0, go, avatar }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid #F3F4F6', background: '#fff', flexShrink: 0 }}>
      {showBack && (
        <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: '50%', background: '#F9F9F9', border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>←</button>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🛡️</div>
        <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', letterSpacing: '-0.3px' }}>Paseo Seguro</span>
      </div>
      {go && (
        <button onClick={() => go('notifications')} style={{ position: 'relative', width: 34, height: 34, borderRadius: '50%', background: '#F9F5FF', border: '1.5px solid #E9D5FF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>
          🔔
          {notifCount > 0 && (
            <span style={{ position: 'absolute', top: -2, right: -2, width: 16, height: 16, borderRadius: '50%', background: '#EF4444', color: '#fff', fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>{notifCount > 9 ? '9+' : notifCount}</span>
          )}
        </button>
      )}
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
        {avatar || '🦁'}
      </div>
    </div>
  )
}
