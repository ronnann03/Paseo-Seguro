import type { AppNotification, Screen } from '../types'

interface Props {
  notifications: AppNotification[]
  onMarkRead: (id: string) => void
  onMarkAllRead: () => void
  go: (s: Screen) => void
  onBack: () => void
}

const TYPE_CONFIG = {
  calm:        { icon: '😌', bg: '#E0F2FE', border: '#BAE6FD', dot: '#06B6D4', label: 'Zona de Calma' },
  tip:         { icon: '💡', bg: '#FFFBEB', border: '#FDE68A', dot: '#F59E0B', label: 'Consejo' },
  warning:     { icon: '⚠️', bg: '#FEF2F2', border: '#FECACA', dot: '#EF4444', label: 'Alerta' },
  achievement: { icon: '🏆', bg: '#FAF5FF', border: '#E9D5FF', dot: '#C026D3', label: 'Logro' },
}

export default function Notifications({ notifications, onMarkRead, onMarkAllRead, go: _go, onBack }: Props) {
  const unread = notifications.filter(n => !n.read).length

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeInUp 0.3s ease' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #F3E8FF', background: '#fff', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: '50%', background: '#F9F9F9', border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
          <div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#111827' }}>Notificaciones</p>
            {unread > 0 && <p style={{ margin: 0, fontSize: 11, color: '#C026D3' }}>{unread} sin leer</p>}
          </div>
        </div>
        {unread > 0 && (
          <button onClick={onMarkAllRead} style={{ background: '#FAF5FF', border: '1.5px solid #E9D5FF', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 700, color: '#C026D3', cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
            Marcar todas leídas
          </button>
        )}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px' }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 24px' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔔</div>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#4B5563', margin: '0 0 8px' }}>Sin notificaciones</p>
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>Las alertas y consejos de tus visitas aparecerán aquí</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {notifications.map(n => {
              const cfg = TYPE_CONFIG[n.type]
              return (
                <div
                  key={n.id}
                  onClick={() => onMarkRead(n.id)}
                  style={{ display: 'flex', gap: 12, padding: '14px 14px', borderRadius: 16, background: n.read ? '#FAFAFA' : cfg.bg, border: `1.5px solid ${n.read ? '#F3F4F6' : cfg.border}`, cursor: 'pointer', transition: 'all 0.2s', opacity: n.read ? 0.7 : 1 }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: n.read ? '#F3F4F6' : `${cfg.dot}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, border: `1px solid ${n.read ? '#E5E7EB' : cfg.border}` }}>
                    {cfg.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: n.read ? '#6B7280' : '#111827', lineHeight: 1.3 }}>{n.title}</p>
                      {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot, flexShrink: 0, marginTop: 3 }} />}
                    </div>
                    <p style={{ margin: '4px 0 6px', fontSize: 12, color: n.read ? '#9CA3AF' : '#4B5563', lineHeight: 1.6 }}>{n.body}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 9, fontWeight: 700, color: n.read ? '#D1D5DB' : cfg.dot, background: n.read ? '#F9F9F9' : `${cfg.dot}15`, padding: '3px 8px', borderRadius: 20 }}>{cfg.label}</span>
                      <span style={{ fontSize: 11, color: '#9CA3AF' }}>{n.time}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
