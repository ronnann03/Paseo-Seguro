import { useState, useEffect } from 'react'
import type { AppState, Screen } from './types'
import { DEFAULT_PROFILE, DEFAULT_CERT_MUSEUM } from './data'

const initialState: AppState = {
  screen: 'splash',
  sk: 0,
  history: [],
  matchAnimShown: false,
  profile: DEFAULT_PROFILE,
  selectedMuseumIdx: 0,
  activeMapZone: null,
  tourRoomIdx: 1,
  isAudioPlaying: false,
  certMuseum: DEFAULT_CERT_MUSEUM,
}

export function useAppState() {
  const [state, setState] = useState<AppState>(initialState)

  useEffect(() => {
    if (state.screen === 'match' && !state.matchAnimShown) {
      const t = setTimeout(() => setState(s => ({ ...s, matchAnimShown: true })), 2400)
      return () => clearTimeout(t)
    }
  }, [state.screen, state.matchAnimShown])

  const go = (screen: Screen) =>
    setState(s => ({ ...s, screen, sk: s.sk + 1, history: [...s.history, s.screen], activeMapZone: null }))

  const back = () =>
    setState(s => {
      const history = [...s.history]
      const prev = history.pop() ?? 'splash'
      return { ...s, screen: prev, sk: s.sk + 1, history, activeMapZone: null }
    })

  return { state, setState, go, back }
}
