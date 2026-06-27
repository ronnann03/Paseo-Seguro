import { MUSEUMS } from '../data'

interface Props {
  museumIdx: number
  profileName: string
  visitRating: number
  setVisitRating: (n: number) => void
  onExplore: () => void
  onHome: () => void
}

export default function Complete({ museumIdx, profileName, visitRating, setVisitRating, onExplore, onHome }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]

  return (
    <div style={{ height: '100%', overflow: 'hidden', background: 'linear-gradient(160deg,#3B0080 0%,#7C3AED 50%,#C026D3 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 24px 44px', gap: 18, animation: 'fadeIn 0.5s ease', overflowY: 'auto' }}>
      <div style={{ position: 'relative', width: 110, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', animation: 'pulse 2s ease-in-out infinite' }} />
        <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, animation: 'bounce 2s ease-in-out infinite', border: '3px solid rgba(255,255,255,0.3)' }}>🎉</div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: 26, fontWeight: 900, margin: '0 0 8px', letterSpacing: '-0.5px' }}>¡Visita Completada!</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, margin: 0, lineHeight: 1.6, maxWidth: 240 }}>
          {profileName} completó el recorrido en {m.name} 🌟
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, width: '100%' }}>
        {[
          { icon: '🏛️', n: '6', label: 'Salas\nrecorridas' },
          { icon: '⏱️', n: '57 min', label: 'Duración\ndel recorrido' },
          { icon: '😌', n: '2', label: 'Pausas en\nZona de Calma' },
          { icon: '🎧', n: '100%', label: 'Guía de audio\ncompletada' },
        ].map(({ icon, n, label }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: '14px 12px', textAlign: 'center', backdropFilter: 'blur(10px)' }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
            <p style={{ color: '#fff', fontSize: 18, fontWeight: 900, margin: '0 0 2px' }}>{n}</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 10, fontWeight: 600, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Star rating */}
      <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 18, padding: '18px 20px', backdropFilter: 'blur(10px)', width: '100%', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', boxSizing: 'border-box' }}>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 700, margin: '0 0 14px' }}>¿Cómo fue la experiencia de {profileName}?</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 10 }}>
          {[1, 2, 3, 4, 5].map(s => (
            <button key={s} onClick={() => setVisitRating(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: visitRating >= s ? 32 : 28, transition: 'all 0.15s', transform: visitRating >= s ? 'scale(1.15)' : 'scale(1)', filter: visitRating >= s ? 'none' : 'grayscale(1) brightness(0.6)' }}>
              ⭐
            </button>
          ))}
        </div>
        {visitRating > 0 && (
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, margin: 0, animation: 'fadeIn 0.3s ease' }}>
            {['', '😓 Fue difícil', '😐 Fue regular', '🙂 Estuvo bien', '😊 Muy buena', '🤩 ¡Excelente!'][visitRating]}
          </p>
        )}
      </div>

      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: '13px 16px', backdropFilter: 'blur(10px)', width: '100%', border: '1px solid rgba(255,255,255,0.15)', boxSizing: 'border-box' }}>
        <p style={{ color: 'rgba(255,255,255,0.75)', margin: 0, fontSize: 12, lineHeight: 1.7, textAlign: 'center', fontStyle: 'italic' }}>
          "Se recomienda visitar la Zona de Calma del Jardín antes del almuerzo en próximas visitas a {m.name}."
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, width: '100%' }}>
        <button onClick={onExplore} style={{ width: '100%', padding: 14, background: '#fff', color: '#C026D3', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>🔍 Explorar Más Espacios</button>
        <button style={{ width: '100%', padding: 12, background: 'rgba(255,255,255,0.15)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 16, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', backdropFilter: 'blur(8px)' }}>📤 Compartir este logro</button>
        <button onClick={onHome} style={{ width: '100%', padding: 11, background: 'none', color: 'rgba(255,255,255,0.6)', border: 'none', borderRadius: 16, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>← Volver al inicio</button>
      </div>
    </div>
  )
}
