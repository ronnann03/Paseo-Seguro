interface Props {
  showBack?: boolean
  onBack: () => void
}

export default function AppBar({ showBack = true, onBack }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid #F3F4F6', background: '#fff', flexShrink: 0 }}>
      {showBack && (
        <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: '50%', background: '#F9F9F9', border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>←</button>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🛡️</div>
        <span style={{ fontSize: 15, fontWeight: 800, color: '#111827', letterSpacing: '-0.3px' }}>Paseo Seguro</span>
      </div>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🦁</div>
    </div>
  )
}
