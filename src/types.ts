export type Screen =
  | 'splash'
  | 'home'
  | 'profileStep1'
  | 'profileStep2'
  | 'profileStep3'
  | 'match'
  | 'museum'
  | 'card'
  | 'map'
  | 'tour'
  | 'complete'
  | 'notifications'
  | 'certReg1'
  | 'certReg2'
  | 'certReg3'
  | 'certReg4'

export interface Profile {
  name: string
  age: number
  avatar: string
  verbalFluency: number
  normsAdherence: number
  auditoryLevel: number
  visualLevel: number
  tactileLevel: number
  autonomy: 'full' | 'partial' | 'assisted' | 'dependent'
  needs: string[]
}

export interface CertRoom {
  id: number
  name: string
  noise: number
  light: number
  dur: string
  added?: boolean
}

export interface CertMuseum {
  name: string
  type: string
  city: string
  hours: string
  rooms: CertRoom[]
  features: string[]
  tips: string
  quietDays: string[]
  published: boolean
}

export type Museum = CulturalSpace

export interface CulturalSpace {
  id: string
  name: string
  sub: string
  loc: string
  compat: number
  tags: string[]
  grad: string
  cert: boolean
  noise: number
  light: number
  calm: number
  hours: string
  reasons: { i: string; t: string }[]
}

export interface Room {
  id: number
  name: string
  noise: string
  dur: string
  done?: boolean
  current?: boolean
  icon: string
  tip?: string
  warn?: string
  isCalm?: boolean
}

export interface Zone {
  id: string
  x: number
  y: number
  w: number
  h: number
  color: string
  stroke: string
  label: string
  level: string
  tc: string
  info: string
  isCurrent?: boolean
}

export interface Review {
  avatar: string
  name: string
  child: string
  stars: number
  text: string
  date: string
}

export interface AppNotification {
  id: string
  type: 'calm' | 'tip' | 'warning' | 'achievement'
  title: string
  body: string
  time: string
  read: boolean
}

export interface AppState {
  screen: Screen
  sk: number
  history: Screen[]
  matchAnimShown: boolean
  profile: Profile
  selectedMuseumIdx: number
  activeMapZone: string | null
  tourRoomIdx: number
  isAudioPlaying: boolean
  certMuseum: CertMuseum
  favorites: string[]
  roomsDone: number[]
  visitRating: number
  notifications: AppNotification[]
}
