interface Props {
  onStartProfile: () => void
  onStartCert: () => void
}

export default function Splash({ onStartProfile, onStartCert }: Props) {
  return (
    <div style={{ height: '100%', overflow: 'hidden', background: 'linear-gradient(160deg,#3B0080 0%,#6D0EA8 30%,#C026D3 70%,#E879F9 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 28px 48px', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <div style={{ position: 'relative', width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', animation: 'pulse 3s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ width: 84, height: 84, borderRadius: 24, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3),inset 0 1px 0 rgba(255,255,255,0.4)', animation: 'bounce 3.5s ease-in-out infinite' }}>🛡️</div>
        </div>

        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <h1 style={{ color: '#fff', fontSize: 30, fontWeight: 900, margin: 0, letterSpacing: '-1px', textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>Paseo Seguro</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 1.6, margin: 0, maxWidth: 220, textAlign: 'center' }}>Espacios culturales inclusivos para familias con niños neurodiversos</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
          {[
            { icon: '🎯', text: 'Match con espacios culturales' },
            { icon: '🗺️', text: 'Mapas sensoriales interactivos' },
            { icon: '💜', text: 'Perfil adaptado para tu hijo/a' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.12)', padding: '12px 14px', borderRadius: 14, backdropFilter: 'blur(10px)' }}>
              <span style={{ fontSize: 18 }}>{icon}</span>
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: '100%' }}>
        <button onClick={onStartProfile} style={{ width: '100%', padding: '16px 24px', background: '#fff', color: '#C026D3', border: 'none', borderRadius: 18, fontSize: 16, fontWeight: 800, cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.25)', fontFamily: 'Nunito,sans-serif', letterSpacing: '-0.3px' }}>
          ✨ Crear Perfil de mi Hijo/a
        </button>
        <button onClick={onStartCert} style={{ width: '100%', padding: '13px 24px', background: 'rgba(255,255,255,0.14)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 18, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', backdropFilter: 'blur(8px)', marginTop: 8 }}>
          🎭 Soy un Espacio Cultural · Certifica tu Espacio
        </button>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, textAlign: 'center', margin: '10px 0 0' }}>Gratis · Sin publicidad · 100% privado</p>
      </div>
    </div>
  )
}
