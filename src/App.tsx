import Landing from './Landing'
import { useAppState } from './useAppState'
import type { Screen } from './types'

import Splash from './screens/Splash'
import Home from './screens/Home'
import Profile1 from './screens/Profile1'
import Profile2 from './screens/Profile2'
import Profile3 from './screens/Profile3'
import MatchAnim from './screens/MatchAnim'
import MuseumList from './screens/MuseumList'
import Museum from './screens/Museum'
import Card from './screens/Card'
import Map from './screens/Map'
import Tour from './screens/Tour'
import Complete from './screens/Complete'
import Notifications from './screens/Notifications'
import CertReg1 from './screens/CertReg1'
import CertReg2 from './screens/CertReg2'
import CertReg3 from './screens/CertReg3'
import CertReg4 from './screens/CertReg4'

const NAV_STEPS: { id: Screen; label: string }[] = [
  { id: 'splash',        label: '🏠 Splash' },
  { id: 'home',          label: '🏡 Home' },
  { id: 'profileStep1',  label: '👤 Perfil 1' },
  { id: 'profileStep2',  label: '👁️ Perfil 2' },
  { id: 'profileStep3',  label: '🎯 Perfil 3' },
  { id: 'match',         label: '💜 Match' },
  { id: 'museum',        label: '🏛️ Museo' },
  { id: 'card',          label: '🎫 Tarjeta' },
  { id: 'map',           label: '🗺️ Mapa' },
  { id: 'tour',          label: '🚶 Recorrido' },
  { id: 'complete',      label: '🎉 Fin' },
  { id: 'notifications', label: '🔔 Alertas' },
  { id: 'certReg1',      label: '🏢 Cert 1' },
  { id: 'certReg2',      label: '🗺️ Cert 2' },
  { id: 'certReg3',      label: '😌 Cert 3' },
  { id: 'certReg4',      label: '🚀 Cert 4' },
]

export default function App() {
  const { state, setState, go, back } = useAppState()
  const { screen, matchAnimShown, profile, selectedMuseumIdx, activeMapZone, tourRoomIdx, isAudioPlaying, certMuseum, favorites, roomsDone, visitRating, notifications } = state
  const isDemo = new URLSearchParams(window.location.search).get('demo') === 'true'

  const unreadNotifs = notifications.filter(n => !n.read).length

  const updateProfile = (patch: Partial<typeof profile>) =>
    setState(s => ({ ...s, profile: { ...s.profile, ...patch } }))

  const updateCert = (patch: Partial<typeof certMuseum>) =>
    setState(s => ({ ...s, certMuseum: { ...s.certMuseum, ...patch } }))

  const toggleFavorite = (id: string) =>
    setState(s => ({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter(f => f !== id) : [...s.favorites, id] }))

  const markRoomDone = (id: number) =>
    setState(s => ({ ...s, roomsDone: s.roomsDone.includes(id) ? s.roomsDone : [...s.roomsDone, id] }))

  const markNotifRead = (id: string) =>
    setState(s => ({ ...s, notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n) }))

  const markAllNotifsRead = () =>
    setState(s => ({ ...s, notifications: s.notifications.map(n => ({ ...n, read: true })) }))

  function renderScreen() {
    switch (screen) {
      case 'splash':
        return <Splash onStartProfile={() => go('profileStep1')} onStartCert={() => go('certReg1')} />

      case 'home':
        return <Home profile={profile} go={go} favorites={favorites} unreadNotifs={unreadNotifs} visitCount={roomsDone.filter(id => id >= 5).length} />

      case 'profileStep1':
        return <Profile1 profile={profile} onChange={updateProfile} onBack={back} onNext={() => go('profileStep2')} />

      case 'profileStep2':
        return <Profile2 profile={profile} onChange={updateProfile} onBack={back} onNext={() => go('profileStep3')} />

      case 'profileStep3':
        return <Profile3 profile={profile} onChange={updateProfile} onBack={back} onNext={() => go('match')} />

      case 'match':
        return matchAnimShown
          ? <MuseumList profileName={profile.name} profileAvatar={profile.avatar} onBack={back} go={go} onSelectMuseum={i => setState(s => ({ ...s, selectedMuseumIdx: i }))} favorites={favorites} onToggleFavorite={toggleFavorite} unreadNotifs={unreadNotifs} />
          : <MatchAnim name={profile.name} />

      case 'museum':
        return <Museum museumIdx={selectedMuseumIdx} profileName={profile.name} go={go} onBack={back} favorites={favorites} onToggleFavorite={toggleFavorite} unreadNotifs={unreadNotifs} />

      case 'card':
        return <Card profile={profile} museumIdx={selectedMuseumIdx} go={go} onBack={back} />

      case 'map':
        return <Map museumIdx={selectedMuseumIdx} profileName={profile.name} activeZone={activeMapZone} setActiveZone={z => setState(s => ({ ...s, activeMapZone: z }))} go={go} onBack={back} />

      case 'tour':
        return <Tour
          museumIdx={selectedMuseumIdx}
          profileName={profile.name}
          roomIdx={tourRoomIdx}
          isAudioPlaying={isAudioPlaying}
          roomsDone={roomsDone}
          setRoomIdx={i => setState(s => ({ ...s, tourRoomIdx: i }))}
          setAudioPlaying={v => setState(s => ({ ...s, isAudioPlaying: v }))}
          setRoomDone={markRoomDone}
          go={go}
          onBack={back}
          unreadNotifs={unreadNotifs}
        />

      case 'complete':
        return <Complete museumIdx={selectedMuseumIdx} profileName={profile.name} visitRating={visitRating} setVisitRating={r => setState(s => ({ ...s, visitRating: r }))} onExplore={() => go('match')} onHome={() => go('home')} />

      case 'notifications':
        return <Notifications notifications={notifications} onMarkRead={markNotifRead} onMarkAllRead={markAllNotifsRead} go={go} onBack={back} />

      case 'certReg1':
        return <CertReg1 certMuseum={certMuseum} onChange={updateCert} onBack={back} onNext={() => go('certReg2')} />

      case 'certReg2':
        return <CertReg2 certMuseum={certMuseum} onChange={updateCert} onBack={back} onNext={() => go('certReg3')} />

      case 'certReg3':
        return <CertReg3 certMuseum={certMuseum} onChange={updateCert} onBack={back} onNext={() => go('certReg4')} />

      case 'certReg4':
        return <CertReg4 certMuseum={certMuseum} onChange={updateCert} onBack={back} onHome={() => go('home')} />

      default:
        return <Splash onStartProfile={() => go('profileStep1')} onStartCert={() => go('certReg1')} />
    }
  }

  const demoSlot = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Phone frame */}
      <div style={{ position: 'relative', width: 390, height: 844, background: '#fff', borderRadius: 52, boxShadow: '0 50px 100px rgba(0,0,0,0.7),0 0 0 10px #1c1c1e,0 0 0 12px #3a3a3c', overflow: 'hidden', flexShrink: 0 }}>
        {/* Dynamic island */}
        <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 126, height: 37, background: '#1c1c1e', borderRadius: 20, zIndex: 100 }} />

        {/* Status bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 52, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 30px 8px', zIndex: 99, pointerEvents: 'none' }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: '#111827', letterSpacing: '-0.5px' }}>9:41</span>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            <svg width={17} height={12} viewBox="0 0 17 12" fill="none">
              <rect x={0} y={7} width={3} height={5} rx={1} fill="#111827" />
              <rect x={4.5} y={4.5} width={3} height={7.5} rx={1} fill="#111827" />
              <rect x={9} y={2} width={3} height={10} rx={1} fill="#111827" />
              <rect x={13.5} y={0} width={3} height={12} rx={1} fill="#111827" />
            </svg>
            <svg width={15} height={11} viewBox="0 0 15 11" fill="none">
              <circle cx={7.5} cy={9.5} r={1.5} fill="#111827" />
              <path d="M4.5 6.8C5.6 5.6 6.5 5 7.5 5s1.9.6 3 1.8" stroke="#111827" strokeWidth={1.5} strokeLinecap="round" />
              <path d="M1.5 3.8C3.2 2 5.2 1 7.5 1S11.8 2 13.5 3.8" stroke="#111827" strokeWidth={1.5} strokeLinecap="round" />
            </svg>
            <svg width={25} height={12} viewBox="0 0 25 12" fill="none">
              <rect x={0.5} y={0.5} width={21} height={11} rx={3} stroke="#111827" strokeWidth={1} />
              <rect x={22} y={3.5} width={2.5} height={5} rx={1.25} fill="#111827" />
              <rect x={2} y={2} width={17} height={8} rx={2} fill="#111827" />
            </svg>
          </div>
        </div>

        {/* Screen area */}
        <div style={{ position: 'absolute', top: 52, left: 0, right: 0, bottom: 0, overflow: 'hidden', background: '#fff' }}>
          {renderScreen()}
        </div>

        {/* Home indicator */}
        <div style={{ position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, background: 'rgba(17,24,39,0.18)', borderRadius: 3, zIndex: 200, pointerEvents: 'none' }} />
      </div>

      {/* Demo nav */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'center', marginTop: 18, maxWidth: 500 }}>
        {NAV_STEPS.map(({ id, label }) => (
          <button key={id} onClick={() => setState(s => ({ ...s, screen: id, sk: s.sk + 1, matchAnimShown: id === 'match' ? true : s.matchAnimShown }))} style={{ padding: '5px 12px', borderRadius: 20, border: 'none', background: screen === id ? '#C026D3' : 'rgba(255,255,255,0.13)', color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', backdropFilter: 'blur(4px)', transition: 'all 0.2s', boxShadow: screen === id ? '0 2px 8px rgba(192,38,211,0.5)' : 'none', fontFamily: 'Nunito,sans-serif' }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#C026D3', animation: 'pulse 2s ease-in-out infinite' }} />
        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontWeight: 600, letterSpacing: '0.8px' }}>PASEO SEGURO · DEMO INTERACTIVA · Toca las pantallas para navegar</span>
      </div>
    </div>
  )

  if (isDemo) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0D001F 0%,#2D0060 50%,#0D001F 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '48px 20px 60px', boxSizing: 'border-box', fontFamily: 'Nunito, sans-serif' }}>
        <div style={{ marginBottom: 44, textAlign: 'center' }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 20 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, boxShadow: '0 4px 14px rgba(192,38,211,0.4)' }}>{'\u{1F6E1}️'}</div>
            <span style={{ fontSize: 22, fontWeight: 900, color: '#fff', letterSpacing: '-0.5px' }}>Paseo Seguro</span>
          </a>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', borderRadius: 22, padding: '7px 18px', border: '1px solid rgba(255,255,255,0.12)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C026D3', display: 'block', animation: 'pulse 2s ease-in-out infinite', flexShrink: 0 }} />
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 700 }}>Demo Interactivo · 16 pantallas para explorar</span>
          </div>
        </div>
        {demoSlot}
        <a href="/" style={{ marginTop: 36, display: 'inline-flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.45)', fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)' }}>
          ← Volver a la landing
        </a>
      </div>
    )
  }

  return <Landing demoSlot={demoSlot} />
}
