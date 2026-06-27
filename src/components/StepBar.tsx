interface Props {
  title: string
  step: number
  total: number
  onBack: () => void
}

export default function StepBar({ title, step, total, onBack }: Props) {
  return (
    <div style={{ padding: '14px 18px 12px', borderBottom: '1px solid #F3F4F6', flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <button onClick={onBack} style={{ width: 34, height: 34, borderRadius: '50%', background: '#F9F9F9', border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>🛡️</div>
          <span style={{ fontSize: 14, fontWeight: 800, color: '#111827' }}>Paseo Seguro</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#C026D3', background: '#FAF5FF', padding: '4px 10px', borderRadius: 20 }}>{step}/{total}</span>
      </div>
      <h2 style={{ margin: '0 0 10px', fontSize: 17, fontWeight: 800, color: '#111827' }}>{title}</h2>
      <div style={{ display: 'flex', gap: 5 }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < step ? '#C026D3' : '#F3E8FF', transition: 'background 0.3s' }} />
        ))}
      </div>
    </div>
  )
}
