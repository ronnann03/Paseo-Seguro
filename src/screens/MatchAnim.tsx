interface Props { name: string }

export default function MatchAnim({ name }: Props) {
  return (
    <div style={{ height: '100%', overflow: 'hidden', background: 'linear-gradient(160deg,#4C0099 0%,#9333EA 50%,#C026D3 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 28px', gap: 22, animation: 'fadeIn 0.5s ease' }}>
      <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, animation: 'bounce 1.8s ease-in-out infinite', boxShadow: '0 16px 40px rgba(0,0,0,0.2)' }}>💜</div>

      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h1 style={{ color: '#fff', fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: '-1px', textShadow: '0 2px 8px rgba(0,0,0,0.3)', animation: 'scaleIn 0.4s ease 0.2s both' }}>¡Hicimos Match!</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, margin: 0, lineHeight: 1.6, maxWidth: 260, textAlign: 'center', animation: 'fadeInUp 0.4s ease 0.4s both' }}>
          Encontramos espacios culturales perfectamente adaptados para <strong>{name || 'tu guerrero/a'}</strong>
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12, animation: 'fadeInUp 0.4s ease 0.6s both' }}>
        {[{ n: '3', label: 'Museos\ncompatibles' }, { n: '93%', label: 'Match\nmáximo' }, { n: '4', label: 'Zonas\nde calma' }].map(({ n, label }) => (
          <div key={n} style={{ flex: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: '16px 8px', textAlign: 'center', backdropFilter: 'blur(10px)' }}>
            <p style={{ color: '#fff', fontSize: 22, fontWeight: 900, margin: '0 0 4px' }}>{n}</p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: 600, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 18, height: 18, border: '3px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 600 }}>Preparando tus recomendaciones...</span>
      </div>
    </div>
  )
}
