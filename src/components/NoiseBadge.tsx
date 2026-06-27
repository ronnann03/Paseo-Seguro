const CFG = [
  { label: 'Muy silencioso', color: '#15803D', bg: '#DCFCE7', icon: '🔇' },
  { label: 'Silencioso',     color: '#15803D', bg: '#DCFCE7', icon: '🔈' },
  { label: 'Moderado',       color: '#92400E', bg: '#FEF9C3', icon: '🔉' },
  { label: 'Alto',           color: '#991B1B', bg: '#FEE2E2', icon: '🔊' },
]

export default function NoiseBadge({ level }: { level: number }) {
  const c = CFG[level - 1] ?? CFG[1]
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 20, background: c.bg, color: c.color, fontSize: 11, fontWeight: 700 }}>
      {c.icon} {c.label}
    </span>
  )
}
