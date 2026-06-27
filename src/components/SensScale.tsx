const CLRS = ['#22C55E', '#84CC16', '#F59E0B', '#F97316', '#EF4444']
const EMOJIS = ['😌', '🙂', '😐', '😬', '😰']

interface Props {
  title: string
  desc: string
  value: number
  onChange: (v: number) => void
  labels: string[]
}

export default function SensScale({ title, desc, value, onChange, labels }: Props) {
  return (
    <div style={{ marginBottom: 22 }}>
      <p style={{ margin: '0 0 2px', fontSize: 14, fontWeight: 700, color: '#111827' }}>{title}</p>
      <p style={{ margin: '0 0 10px', fontSize: 12, color: '#9CA3AF' }}>{desc}</p>
      <div style={{ display: 'flex', gap: 6 }}>
        {labels.map((label, i) => {
          const v = i + 1
          const active = value === v
          return (
            <div key={v} onClick={() => onChange(v)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
              <div style={{ width: '100%', height: 42, borderRadius: 10, background: active ? CLRS[i] : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: active ? 14 : 18, color: active ? '#fff' : undefined, fontWeight: 800, transition: 'all 0.15s', transform: active ? 'scale(1.05)' : 'scale(1)', border: active ? `2px solid ${CLRS[i]}` : '2px solid transparent' }}>
                {active ? '✓' : EMOJIS[i]}
              </div>
              <span style={{ fontSize: 9, fontWeight: active ? 700 : 500, color: active ? CLRS[i] : '#9CA3AF', textAlign: 'center', lineHeight: 1.2 }}>{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
