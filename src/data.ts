import type { CulturalSpace, Room, Zone } from './types'

export const COLORS = {
  primary: '#C026D3',
  pLight: '#E879F9',
  pDark: '#9333EA',
  pBg: '#FAF5FF',
  pBorder: '#F3E8FF',
  cyan: '#06B6D4',
  green: '#22C55E',
  amber: '#F59E0B',
  red: '#EF4444',
  bg: '#FFFFFF',
  surface: '#FAFAFA',
  text: '#111827',
  textM: '#4B5563',
  textL: '#9CA3AF',
}

export const MUSEUMS: CulturalSpace[] = [
  {
    id: 'larco',
    name: 'Museo Larco',
    sub: 'Arqueología Prehispánica',
    loc: 'Pueblo Libre, Lima',
    compat: 93,
    tags: ['🔇 Silencioso', '😌 Zona de Calma', '♿ Adaptado'],
    grad: 'linear-gradient(140deg,#581C87 0%,#7C3AED 60%,#C026D3 100%)',
    cert: true,
    noise: 1,
    light: 2,
    calm: 4,
    hours: '9:00 - 18:00',
    reasons: [
      { i: '🔇', t: 'Nivel de ruido muy bajo en todas las salas' },
      { i: '💜', t: '4 zonas de calma señalizadas con claridad' },
      { i: '👥', t: 'Personal entrenado en neurodiversidad' },
      { i: '🗺️', t: 'Mapa sensorial certificado disponible' },
    ],
  },
  {
    id: 'mali',
    name: 'MALI',
    sub: 'Museo de Arte de Lima',
    loc: 'Parque de la Exposición, Lima',
    compat: 89,
    tags: ['🎨 Arte', '🎧 Guía Adaptado', '🌿 Jardín'],
    grad: 'linear-gradient(140deg,#0C4A6E 0%,#0284C7 60%,#06B6D4 100%)',
    cert: true,
    noise: 2,
    light: 2,
    calm: 2,
    hours: '10:00 - 17:00',
    reasons: [
      { i: '💡', t: 'Iluminación moderada y principalmente natural' },
      { i: '📚', t: 'Guías en lenguaje simple y con apoyo visual' },
      { i: '🌿', t: 'Jardín exterior como espacio de descanso' },
      { i: '🔊', t: 'Nivel de ruido controlado y predecible' },
    ],
  },
  {
    id: 'mac',
    name: 'MAC Barranco',
    sub: 'Arte Contemporáneo',
    loc: 'Barranco, Lima',
    compat: 84,
    tags: ['🖼️ Arte Visual', '🌊 Vista al Mar', '👥 Baja Afluencia'],
    grad: 'linear-gradient(140deg,#78350F 0%,#D97706 60%,#F59E0B 100%)',
    cert: false,
    noise: 2,
    light: 3,
    calm: 1,
    hours: '10:00 - 18:00',
    reasons: [
      { i: '🎨', t: 'Arte visual estimulante pero bien organizado' },
      { i: '🌊', t: 'Vista al mar con efecto tranquilizador' },
      { i: '👥', t: 'Menor afluencia de visitantes habitualmente' },
      { i: '⚠️', t: 'Algunas salas con iluminación más intensa' },
    ],
  },
]

export const ROOMS: Room[] = [
  { id: 1, name: 'Entrada Principal', noise: 'low', dur: '5 min', done: true, icon: '🚪', tip: 'Bienvenida al espacio. El personal está disponible para asistirte.' },
  { id: 2, name: 'Sala de Cerámica', noise: 'low', dur: '15 min', current: true, icon: '🏺', tip: 'Colección de cerámica prehispánica. Muy tranquilo, bien organizado. Ideal para Leo.' },
  { id: 3, name: 'Jardín Central', noise: 'moderate', dur: '10 min', icon: '🌿', warn: 'Puede haber algo de ruido ambiental. Llevar gafas de sol si es necesario.' },
  { id: 4, name: 'Zona de Calma', noise: 'none', dur: '∞', icon: '😌', isCalm: true, tip: 'Área de descanso tranquila. Auriculares de cancelación disponibles gratis.' },
  { id: 5, name: 'Sala de Textiles', noise: 'low', dur: '15 min', icon: '🧵', tip: 'Colección de textiles y tejidos andinos. Ambiente sereno, luz tenue.' },
]

export const ZONES: Zone[] = [
  { id: 'entrada', x: 10, y: 196, w: 300, h: 48, color: '#DCFCE7', stroke: '#22C55E', label: 'Entrada Principal', level: '🟢 Tranquilo', tc: '#15803D', info: 'Punto de entrada y salida. Personal disponible para asistencia.' },
  { id: 'bienvenida', x: 10, y: 10, w: 128, h: 78, color: '#DCFCE7', stroke: '#22C55E', label: 'Sala Bienvenida', level: '🟢 Tranquilo', tc: '#15803D', info: 'Sala introductoria. Amplia y bien ventilada. Guías disponibles.' },
  { id: 'ceramica', x: 152, y: 10, w: 158, h: 78, color: 'rgba(192,38,211,0.1)', stroke: '#C026D3', label: 'Sala Cerámica', level: '📍 Aquí ahora', tc: '#7E22CE', isCurrent: true, info: 'Tu ubicación actual. Colección cerámica prehispánica. Ambiente tranquilo.' },
  { id: 'calma', x: 10, y: 102, w: 128, h: 78, color: '#DBEAFE', stroke: '#06B6D4', label: 'Zona de Calma', level: '🔵 Silencioso', tc: '#0369A1', info: 'Espacio de descanso. Auriculares disponibles. Sin ruido. Luz regulable.' },
  { id: 'jardin', x: 152, y: 102, w: 158, h: 78, color: '#FEF9C3', stroke: '#EAB308', label: 'Jardín Central', level: '🟡 Moderado', tc: '#854D0E', info: 'Jardín exterior al aire libre. Algo de ruido ambiental. Luz solar directa.' },
]

export const DEFAULT_PROFILE = {
  name: 'Leo',
  age: 8,
  verbalFluency: 3,
  normsAdherence: 3,
  auditoryLevel: 2,
  visualLevel: 1,
  tactileLevel: 2,
  autonomy: 'partial' as const,
  needs: ['calm-zones', 'visual-guides'],
}

export const DEFAULT_CERT_MUSEUM = {
  name: 'Museo de Arte Moderno',
  type: 'museo',
  city: 'Lima',
  hours: '9:00 - 18:00',
  rooms: [
    { id: 1, name: 'Sala de Exposición Principal', noise: 2, light: 2, dur: '20 min', added: true },
    { id: 2, name: 'Galería de Arte Moderno', noise: 1, light: 1, dur: '15 min', added: true },
    { id: 3, name: 'Jardín Escultórico', noise: 2, light: 3, dur: '10 min', added: true },
  ],
  features: ['calm-zone', 'headphones', 'visual-guides'],
  tips: 'Los martes y miércoles por la mañana son los momentos más tranquilos. El personal está capacitado para acompañar a familias con niños neurodiversos.',
  quietDays: ['Martes', 'Miércoles'],
  published: false,
}
