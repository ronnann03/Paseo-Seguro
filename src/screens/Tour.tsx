import BottomNav from '../components/BottomNav'
import NoiseBadge from '../components/NoiseBadge'
import { MUSEUMS, ROOMS } from '../data'
import type { Screen } from '../types'

interface Props {
  museumIdx: number
  profileName: string
  roomIdx: number
  isAudioPlaying: boolean
  setRoomIdx: (idx: number) => void
  setAudioPlaying: (v: boolean) => void
  go: (s: Screen) => void
  onBack: () => void
}

export default function Tour({ museumIdx, profileName, roomIdx, isAudioPlaying, setRoomIdx, setAudioPlaying, go, onBack }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]
  const rooms = ROOMS
  const currentRoom = rooms[roomIdx] ?? rooms[1]
  const progress = Math.round((roomIdx / (rooms.length - 1)) * 100)
  const screen = 'tour' as Screen

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      {/* Header */}
      <div style={{ background: '#fff', padding: '12px 16px', borderBottom: '1px solid #F3F4F6', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={onBack} style={{ width: 32, height: 32, borderRadius: '50%', background: '#F9F9F9', border: 'none', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444', animation: 'pulse 1.5s ease-in-out infinite' }} />
                <span style={{ fontSize: 13, fontWeight: 800, color: '#111827' }}>En vivo · {m.name}</span>
              </div>
              <p style={{ margin: 0, fontSize: 11, color: '#4B5563' }}>Sala {roomIdx + 1} de {rooms.length} · {progress}% completado</p>
            </div>
          </div>
          <div style={{ background: '#FAF5FF', borderRadius: 20, padding: '5px 11px' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#C026D3' }}>🦁 {profileName}</span>
          </div>
        </div>
        <div style={{ background: '#F3E8FF', borderRadius: 4, height: 6, overflow: 'hidden' }}>
          <div style={{ height: '100%', borderRadius: 4, background: 'linear-gradient(90deg,#C026D3,#E879F9)', width: `${progress}%`, transition: 'width 0.5s ease' }} />
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 80px' }}>
        {/* Current room card */}
        <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 24px rgba(192,38,211,0.15)', marginBottom: 14, border: '1px solid #F3E8FF' }}>
          <div style={{ height: 116, background: 'linear-gradient(135deg,#581C87,#C026D3)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '13px 15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '4px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>📍 AQUÍ AHORA</span>
              <NoiseBadge level={1} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 24 }}>{currentRoom.icon}</span>
              <div>
                <h3 style={{ color: '#fff', margin: 0, fontSize: 18, fontWeight: 800 }}>{currentRoom.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: 12 }}>Duración estimada: {currentRoom.dur}</p>
              </div>
            </div>
          </div>

          {/* Audio player */}
          <div style={{ background: '#FAF5FF', padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #F3E8FF' }}>
            <button onClick={() => setAudioPlaying(!isAudioPlaying)} style={{ width: 44, height: 44, borderRadius: '50%', background: isAudioPlaying ? '#C026D3' : '#fff', border: '2px solid #C026D3', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, flexShrink: 0, transition: 'all 0.2s', boxShadow: isAudioPlaying ? '0 4px 12px rgba(192,38,211,0.4)' : 'none' }}>
              {isAudioPlaying ? '⏸️' : '▶️'}
            </button>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#7E22CE' }}>🎧 Guía de Audio · {currentRoom.name}</p>
              {isAudioPlaying ? (
                <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', marginTop: 4, height: 16 }}>
                  {Array.from({ length: 18 }, (_, i) => (
                    <div key={i} style={{ width: 3, borderRadius: 2, background: '#C026D3', height: `${4 + Math.abs(Math.sin(i * 0.9)) * 10}px`, animation: `bounce ${0.5 + (i % 3) * 0.2}s ease-in-out ${i * 0.04}s infinite` }} />
                  ))}
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>Toca para escuchar la guía</p>
              )}
            </div>
          </div>
        </div>

        {/* Tip */}
        {currentRoom.tip && (
          <div style={{ background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', borderRadius: 14, padding: 13, border: '1px solid #BBF7D0', marginBottom: 13 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>💡</span>
              <div>
                <p style={{ margin: '0 0 3px', fontSize: 13, fontWeight: 800, color: '#15803D' }}>Consejo para esta sala</p>
                <p style={{ margin: 0, fontSize: 12, color: '#166534', lineHeight: 1.6 }}>{currentRoom.tip}</p>
              </div>
            </div>
          </div>
        )}

        {/* Warning */}
        {currentRoom.warn && (
          <div style={{ background: 'linear-gradient(135deg,#FFFBEB,#FEF9C3)', borderRadius: 14, padding: 13, border: '1px solid #FDE68A', marginBottom: 13 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
              <p style={{ margin: 0, fontSize: 12, color: '#92400E', lineHeight: 1.6 }}>{currentRoom.warn}</p>
            </div>
          </div>
        )}

        {/* Upcoming rooms */}
        <p style={{ margin: '0 0 9px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>PRÓXIMAS SALAS</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 16 }}>
          {rooms.filter((_, i) => i > roomIdx && i <= roomIdx + 3).map(room => (
            <div key={room.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', borderRadius: 12, background: room.isCalm ? '#E0F2FE' : '#FAFAFA', border: '1px solid', borderColor: room.isCalm ? '#BAE6FD' : '#F3F4F6' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: room.isCalm ? '#06B6D4' : '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{room.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#111827' }}>{room.name}</p>
                <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>⏱️ {room.dur}</p>
              </div>
              {room.isCalm && <span style={{ background: '#06B6D4', color: '#fff', padding: '4px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>😌 Calma</span>}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: 9 }}>
          {roomIdx > 0 && (
            <button onClick={() => setRoomIdx(Math.max(0, roomIdx - 1))} style={{ flex: 1, padding: 12, border: '2px solid #F3E8FF', borderRadius: 14, background: '#fff', color: '#C026D3', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>← Sala anterior</button>
          )}
          {roomIdx < rooms.length - 1 ? (
            <button onClick={() => setRoomIdx(Math.min(rooms.length - 1, roomIdx + 1))} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 14, background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Siguiente sala →</button>
          ) : (
            <button onClick={() => go('complete')} style={{ flex: 1, padding: 12, border: 'none', borderRadius: 14, background: 'linear-gradient(135deg,#22C55E,#16A34A)', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>🎉 Finalizar Visita</button>
          )}
        </div>
      </div>

      <BottomNav screen={screen} go={go} />
    </div>
  )
}
