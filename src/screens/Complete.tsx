import { MUSEUMS } from '../data'

interface Props {
  museumIdx: number
  profileName: string
  onExplore: () => void
  onHome: () => void
}

export default function Complete({ museumIdx, profileName, onExplore, onHome }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]

  return (
    <div style={{ height: '100%', overflow: 'hidden', background: 'linear-gradient(160deg,#3B0080 0%,#7C3AED 50%,#C026D3 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '36px 28px 48px', gap: 20, animation: 'fadeIn 0.5s ease', overflowY: 'auto' }}>
      <div style={{ position: 'relative', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', animation: 'pulse 2s ease-in-out infinite' }} />
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, animation: 'bounce 2s ease-in-out infinite', border: '3px solid rgba(255,255,255,0.3)' }}>🎉</div>
      </div>

      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h1 style={{ color: '#fff', fontSize: 28, fontWeight: 900, margin: 0, letterSpacing: '-0.5px' }}>¡Visita Completada!</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, margin: 0, lineHeight: 1.6, maxWidth: 260 }}>
          {profileName} completó el recorrido en el {m.name} con éxito 🌟
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '100%' }}>
        {[
          { icon: '🏛️', n: '5', label: 'Salas\nrecorridas' },
          { icon: '⏱️', n: '55 min', label: 'Duración\ndel recorrido' },
          { icon: '😌', n: '2', label: 'Pausas en\nZona de Calma' },
          { icon: '⭐', n: '5/5', label: 'Experiencia\nvalorada' },
        ].map(({ icon, n, label }) => (
          <div key={label} style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: 16, textAlign: 'center', backdropFilter: 'blur(10px)' }}>
            <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
            <p style={{ color: '#fff', fontSize: 20, fontWeight: 900, margin: '0 0 2px' }}>{n}</p>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 10, fontWeight: 600, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: 16, backdropFilter: 'blur(10px)', width: '100%', border: '1px solid rgba(255,255,255,0.2)' }}>
        <p style={{ color: '#fff', margin: 0, fontSize: 13, lineHeight: 1.7, textAlign: 'center', fontStyle: 'italic' }}>
          "{profileName} disfrutó especialmente la Sala de Cerámica. Se recomienda visitar la Zona de Calma del Jardín antes del almuerzo en próximas visitas."
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, width: '100%' }}>
        <button onClick={onExplore} style={{ width: '100%', padding: 15, background: '#fff', color: '#C026D3', border: 'none', borderRadius: 16, fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>🔍 Explorar Más Espacios</button>
        <button onClick={onHome} style={{ width: '100%', padding: 13, background: 'rgba(255,255,255,0.15)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 16, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', backdropFilter: 'blur(8px)' }}>← Volver al inicio</button>
      </div>
    </div>
  )
}
