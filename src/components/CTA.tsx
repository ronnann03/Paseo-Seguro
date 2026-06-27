interface Props {
  label: string
  onClick: () => void
  primary?: boolean
  icon?: string
}

export default function CTA({ label, onClick, primary = false, icon = '' }: Props) {
  return (
    <div style={{ padding: '12px 18px', borderTop: '1px solid #F3F4F6', flexShrink: 0 }}>
      <button onClick={onClick} style={{ width: '100%', padding: '15px 24px', border: 'none', borderRadius: 16, fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', letterSpacing: '-0.2px', background: primary ? 'linear-gradient(135deg,#7C3AED 0%,#C026D3 100%)' : '#C026D3', color: '#fff', boxShadow: primary ? '0 4px 20px rgba(124,58,237,0.4)' : '0 4px 16px rgba(192,38,211,0.3)' }}>
        {icon ? `${icon} ` : ''}{label}
      </button>
    </div>
  )
}
