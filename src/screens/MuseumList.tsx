import { useState } from 'react'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import NoiseBadge from '../components/NoiseBadge'
import { MUSEUMS } from '../data'
import type { Screen } from '../types'

interface Props {
  profileName: string
  profileAvatar: string
  onBack: () => void
  go: (s: Screen) => void
  onSelectMuseum: (idx: number) => void
  favorites: string[]
  onToggleFavorite: (id: string) => void
  unreadNotifs: number
}

type Filter = 'all' | 'cert' | 'quiet' | 'favs'

export default function MuseumList({ profileName, profileAvatar, onBack, go, onSelectMuseum, favorites, onToggleFavorite, unreadNotifs }: Props) {
  const screen = 'match' as Screen
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = MUSEUMS.filter(m => {
    const q = search.toLowerCase()
    const matchSearch = !q || m.name.toLowerCase().includes(q) || m.loc.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q)
    const matchFilter =
      filter === 'cert' ? m.cert :
      filter === 'quiet' ? m.noise === 1 :
      filter === 'favs' ? favorites.includes(m.id) :
      true
    return matchSearch && matchFilter
  })

  return (
    <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease' }}>
      <AppBar showBack={false} onBack={onBack} notifCount={unreadNotifs} go={go} />

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#FAF5FF,#F0FFFE)', padding: '12px 16px', borderBottom: '1px solid #F3E8FF', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#E879F9,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{profileAvatar}</div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: '#111827' }}>¡Espacios para {profileName || 'Leo'}! 🎉</p>
            <p style={{ margin: 0, fontSize: 11, color: '#4B5563' }}>{MUSEUMS.length} espacios compatibles · Basado en tu perfil sensorial</p>
          </div>
        </div>

        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, padding: '9px 14px', border: '1.5px solid #E9D5FF' }}>
          <span style={{ fontSize: 15, color: '#9CA3AF' }}>🔍</span>
          <input
            type="text"
            placeholder="Buscar por nombre, ciudad..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, border: 'none', background: 'none', outline: 'none', fontSize: 13, fontFamily: 'Nunito,sans-serif', color: '#111827', fontWeight: 600 }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: '#9CA3AF', padding: 0 }}>✕</button>
          )}
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 7, padding: '10px 14px', overflowX: 'auto', flexShrink: 0, borderBottom: '1px solid #F9F5FF' }}>
        {([['all', '✨ Todos'], ['cert', '✅ Certificado'], ['quiet', '🔇 Silencioso'], ['favs', '❤️ Favoritos']] as [Filter, string][]).map(([id, label]) => (
          <button key={id} onClick={() => setFilter(id)} style={{ padding: '6px 14px', borderRadius: 20, border: '2px solid', borderColor: filter === id ? '#C026D3' : '#F3E8FF', background: filter === id ? '#FAF5FF' : '#fff', color: filter === id ? '#C026D3' : '#4B5563', fontWeight: filter === id ? 800 : 600, fontSize: 12, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', flexShrink: 0, transition: 'all 0.15s' }}>
            {label}
          </button>
        ))}
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px 80px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#4B5563', margin: '0 0 8px' }}>Sin resultados</p>
            <p style={{ fontSize: 13, color: '#9CA3AF', margin: 0 }}>Prueba con otro filtro o búsqueda</p>
          </div>
        ) : (
          filtered.map((m) => {
            const idx = MUSEUMS.indexOf(m)
            const isFav = favorites.includes(m.id)
            return (
              <div key={m.id} onClick={() => { onSelectMuseum(idx); go('museum') }} style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 14, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: `1.5px solid ${isFav ? '#FECDD3' : '#F3E8FF'}`, cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(0,0,0,0.13)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}>
                <div style={{ height: 118, background: m.grad, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px 14px', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
                      {m.cert && <span style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>✓ CERTIFICADO</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
                      <button
                        onClick={ev => { ev.stopPropagation(); onToggleFavorite(m.id) }}
                        style={{ width: 32, height: 32, borderRadius: '50%', background: isFav ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)', border: isFav ? '1.5px solid rgba(239,68,68,0.5)' : '1.5px solid rgba(255,255,255,0.3)', fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0 }}
                      >
                        {isFav ? '❤️' : '🤍'}
                      </button>
                      <div style={{ background: '#22C55E', color: '#fff', padding: '6px 12px', borderRadius: 24, fontSize: 14, fontWeight: 900, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>{m.compat}% Match</div>
                    </div>
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', margin: '0 0 2px', fontSize: 18, fontWeight: 800 }}>{m.name}</h3>
                    <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0, fontSize: 12 }}>{m.sub}</p>
                  </div>
                </div>

                <div style={{ padding: '13px 14px 12px', background: '#fff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                    <span style={{ fontSize: 12 }}>📍</span>
                    <span style={{ fontSize: 12, color: '#4B5563', fontWeight: 600 }}>{m.loc}</span>
                    <span style={{ color: '#D1D5DB', marginLeft: 4 }}>·</span>
                    <span style={{ fontSize: 12, color: '#9CA3AF' }}>🕐 {m.hours}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 10 }}>
                    {m.tags.map(tag => <span key={tag} style={{ padding: '3px 9px', borderRadius: 20, background: '#FAF5FF', color: '#7E22CE', fontSize: 11, fontWeight: 700 }}>{tag}</span>)}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <NoiseBadge level={m.noise} />
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 20, background: '#E0F2FE', color: '#0369A1', fontSize: 11, fontWeight: 700 }}>😌 {m.calm} zonas</span>
                    </div>
                    <button onClick={ev => { ev.stopPropagation(); onSelectMuseum(idx); go('museum') }} style={{ background: '#C026D3', color: '#fff', border: 'none', borderRadius: 10, padding: '7px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Ver más →</button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      <BottomNav screen={screen} go={go} unreadNotifs={unreadNotifs} />
    </div>
  )
}
