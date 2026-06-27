import { useState, useEffect } from 'react'
import BottomNav from '../components/BottomNav'
import NoiseBadge from '../components/NoiseBadge'
import { MUSEUMS, ROOMS } from '../data'
import type { Screen } from '../types'

interface Props {
  museumIdx: number
  profileName: string
  roomIdx: number
  isAudioPlaying: boolean
  roomsDone: number[]
  setRoomIdx: (idx: number) => void
  setAudioPlaying: (v: boolean) => void
  setRoomDone: (id: number) => void
  go: (s: Screen) => void
  onBack: () => void
  unreadNotifs: number
}

export default function Tour({ museumIdx, profileName, roomIdx, isAudioPlaying, roomsDone, setRoomIdx, setAudioPlaying, setRoomDone, go, onBack, unreadNotifs }: Props) {
  const m = MUSEUMS[museumIdx] ?? MUSEUMS[0]
  const rooms = ROOMS
  const currentRoom = rooms[roomIdx] ?? rooms[1]
  const progress = Math.round((roomIdx / (rooms.length - 1)) * 100)
  const screen = 'tour' as Screen
  const [showSOS, setShowSOS] = useState(false)
  const [timeLeft, setTimeLeft] = useState(parseInt(currentRoom.dur) || 15)

  useEffect(() => {
    const mins = parseInt(currentRoom.dur) || 15
    setTimeLeft(mins * 60)
  }, [roomIdx, currentRoom.dur])

  useEffect(() => {
    if (timeLeft <= 0) return
    const t = setInterval(() => setTimeLeft(n => Math.max(0, n - 1)), 1000)
    return () => clearInterval(t)
  }, [timeLeft])

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60
  const timerColor = timeLeft < 120 ? '#EF4444' : timeLeft < 300 ? '#F59E0B' : '#22C55E'

  const markDone = () => {
    setRoomDone(currentRoom.id)
    if (roomIdx < rooms.length - 1) setRoomIdx(roomIdx + 1)
    else go('complete')
  }

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease', position: 'relative' }}>
      {/* SOS Modal */}
      {showSOS && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 300, display: 'flex', alignItems: 'flex-end', animation: 'fadeIn 0.2s ease' }}>
          <div style={{ background: '#fff', borderRadius: '24px 24px 0 0', padding: '28px 22px 36px', width: '100%', boxSizing: 'border-box', animation: 'fadeInUp 0.25s ease' }}>
            <div style={{ width: 48, height: 5, background: '#E5E7EB', borderRadius: 3, margin: '0 auto 24px' }} />
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#EF4444,#F97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(239,68,68,0.4)' }}>🆘</div>
            <h3 style={{ textAlign: 'center', fontSize: 20, fontWeight: 900, color: '#111827', margin: '0 0 8px' }}>¿Necesitas un descanso?</h3>
            <p style={{ textAlign: 'center', fontSize: 13, color: '#4B5563', margin: '0 0 24px', lineHeight: 1.6 }}>No te preocupes. La Zona de Calma está a <strong>20 metros</strong> de tu posición actual.</p>

            <div style={{ background: '#DBEAFE', borderRadius: 16, padding: 16, marginBottom: 16, border: '1px solid #BAE6FD', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>😌</span>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 800, color: '#0C4A6E' }}>Zona de Calma · Sala de Textiles</p>
                <p style={{ margin: 0, fontSize: 12, color: '#0369A1', lineHeight: 1.5 }}>Auriculares de cancelación disponibles · Luz regulable · Sin ruido · Acceso libre</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button onClick={() => { setShowSOS(false); go('map') }} style={{ width: '100%', padding: 15, background: 'linear-gradient(135deg,#06B6D4,#0284C7)', color: '#fff', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 16px rgba(6,182,212,0.4)' }}>
                🗺️ Ver ruta a Zona de Calma
              </button>
              <button style={{ width: '100%', padding: 13, background: '#FEF2F2', color: '#B91C1C', border: '2px solid #FECACA', borderRadius: 16, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
                📞 Llamar al personal de apoyo
              </button>
              <button onClick={() => setShowSOS(false)} style={{ width: '100%', padding: 12, background: 'none', color: '#9CA3AF', border: '2px solid #F3F4F6', borderRadius: 16, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>
                Estoy bien, continuar
              </button>
            </div>
          </div>
        </div>
      )}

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
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {/* Timer */}
            <div style={{ background: `${timerColor}18`, border: `1.5px solid ${timerColor}40`, borderRadius: 20, padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontSize: 11 }}>⏱️</span>
              <span style={{ fontSize: 12, fontWeight: 800, color: timerColor, fontVariantNumeric: 'tabular-nums' }}>
                {mins}:{secs.toString().padStart(2, '0')}
              </span>
            </div>
            {/* SOS button */}
            <button onClick={() => setShowSOS(true)} style={{ background: '#FEF2F2', border: '2px solid #FECACA', borderRadius: 20, padding: '5px 12px', fontSize: 12, fontWeight: 800, color: '#DC2626', cursor: 'pointer', fontFamily: 'Nunito,sans-serif', display: 'flex', alignItems: 'center', gap: 4 }}>
              🆘 SOS
            </button>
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
                <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>Toca para escuchar la guía adaptada</p>
              )}
            </div>
          </div>

          {/* Mark done */}
          <div style={{ background: '#fff', padding: '12px 15px' }}>
            <button
              onClick={markDone}
              disabled={roomsDone.includes(currentRoom.id)}
              style={{ width: '100%', padding: '11px 0', borderRadius: 14, border: roomsDone.includes(currentRoom.id) ? '2px solid #BBF7D0' : '2px dashed #C026D3', background: roomsDone.includes(currentRoom.id) ? '#F0FDF4' : '#FAF5FF', color: roomsDone.includes(currentRoom.id) ? '#15803D' : '#C026D3', fontSize: 13, fontWeight: 700, cursor: roomsDone.includes(currentRoom.id) ? 'default' : 'pointer', fontFamily: 'Nunito,sans-serif', transition: 'all 0.2s' }}
            >
              {roomsDone.includes(currentRoom.id) ? '✓ Sala completada' : '☑️ Marcar como visitada'}
            </button>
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

        {/* Rooms list */}
        <p style={{ margin: '0 0 9px', fontSize: 11, fontWeight: 800, color: '#4B5563', letterSpacing: '0.5px' }}>TODAS LAS SALAS</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 16 }}>
          {rooms.map((room, i) => {
            const isDone = roomsDone.includes(room.id)
            const isCurrent = i === roomIdx
            return (
              <div key={room.id} onClick={() => setRoomIdx(i)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 13px', borderRadius: 12, background: isCurrent ? '#FAF5FF' : room.isCalm ? '#E0F2FE' : isDone ? '#F0FDF4' : '#FAFAFA', border: '1px solid', borderColor: isCurrent ? '#C026D3' : room.isCalm ? '#BAE6FD' : isDone ? '#BBF7D0' : '#F3F4F6', cursor: 'pointer', transition: 'all 0.15s' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: isCurrent ? '#C026D3' : room.isCalm ? '#06B6D4' : isDone ? '#22C55E' : '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isDone ? 16 : 18, flexShrink: 0 }}>
                  {isDone ? '✓' : room.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: isCurrent ? 800 : 700, color: isCurrent ? '#C026D3' : isDone ? '#15803D' : '#111827' }}>{room.name}</p>
                  <p style={{ margin: 0, fontSize: 11, color: '#9CA3AF' }}>⏱️ {room.dur}</p>
                </div>
                {isCurrent && <span style={{ background: '#C026D3', color: '#fff', padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>Aquí</span>}
                {!isCurrent && room.isCalm && <span style={{ background: '#06B6D4', color: '#fff', padding: '4px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700 }}>😌 Calma</span>}
              </div>
            )
          })}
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

      <BottomNav screen={screen} go={go} unreadNotifs={unreadNotifs} />
    </div>
  )
}
