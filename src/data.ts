import type { CulturalSpace, Room, Zone, Review, AppNotification } from './types'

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
  {
    id: 'nacion',
    name: 'Museo de la Nación',
    sub: 'Historia del Perú',
    loc: 'San Borja, Lima',
    compat: 91,
    tags: ['🏛️ Historia', '🔇 Silencioso', '♿ Adaptado'],
    grad: 'linear-gradient(140deg,#064E3B 0%,#059669 60%,#34D399 100%)',
    cert: true,
    noise: 1,
    light: 2,
    calm: 3,
    hours: '9:00 - 17:00',
    reasons: [
      { i: '🏛️', t: 'Espacios amplios con recorridos predecibles' },
      { i: '🔇', t: 'Nivel de ruido muy bajo en salas permanentes' },
      { i: '😌', t: '3 zonas de calma señalizadas en el edificio' },
      { i: '💜', t: 'Programa "Familias Neurodiversas" los sábados' },
    ],
  },
  {
    id: 'qosqo',
    name: 'Centro Qosqo de Arte',
    sub: 'Arte y Folclore Andino',
    loc: 'Plaza Regocijo, Cusco',
    compat: 88,
    tags: ['🎭 Folclore', '🌿 Patio Exterior', '🎵 Horarios Calmos'],
    grad: 'linear-gradient(140deg,#7C2D12 0%,#C2410C 60%,#FB923C 100%)',
    cert: true,
    noise: 2,
    light: 1,
    calm: 2,
    hours: '10:00 - 20:00',
    reasons: [
      { i: '🎭', t: 'Shows folclóricos con previo aviso de ruido' },
      { i: '🌿', t: 'Patio exterior tranquilo disponible siempre' },
      { i: '💡', t: 'Iluminación natural predominante, muy tenue' },
      { i: '👨‍👩‍👧', t: 'Personal entrenado en inclusión, bilingüe' },
    ],
  },
]

export const REVIEWS: Record<string, Review[]> = {
  larco: [
    { avatar: '👩', name: 'María G.', child: 'Sebastián · TEA nivel 1 · 9 años', stars: 5, text: 'La zona de calma junto al jardín fue un salvavidas. Sebastián pudo descansar dos veces y completar todo el recorrido sin crisis. Nunca habíamos logrado terminar una visita completa.', date: 'Hace 2 semanas' },
    { avatar: '👨', name: 'Roberto A.', child: 'Valentina · TDAH · 7 años', stars: 5, text: 'La tarjeta inclusiva hizo que el personal entendiera inmediatamente qué necesitábamos. Zero explicaciones desde cero, fue increíble.', date: 'Hace 1 mes' },
    { avatar: '👩', name: 'Carmen L.', child: 'Diego · Síndrome de Down · 11 años', stars: 4, text: 'La guía de audio estuvo perfecta para Diego. El ritmo era cómodo y las pausas bien ubicadas. Solo faltó un poco más de señalización visual en la entrada.', date: 'Hace 3 semanas' },
  ],
  mali: [
    { avatar: '👨', name: 'Jorge P.', child: 'Sofía · TEA nivel 2 · 8 años', stars: 5, text: 'El jardín exterior fue el espacio perfecto para que Sofía se regulara entre sala y sala. El personal fue muy comprensivo y paciente.', date: 'Hace 1 semana' },
    { avatar: '👩', name: 'Lucía R.', child: 'Mateo · TDAH · 10 años', stars: 4, text: 'Las guías visuales ayudaron mucho a Mateo a anticipar cada sala. Recomendamos venir en horario de mañana cuando está más tranquilo.', date: 'Hace 2 meses' },
  ],
  mac: [
    { avatar: '👨', name: 'Carlos V.', child: 'Emma · Hipersensibilidad · 9 años', stars: 4, text: 'La vista al mar tiene un efecto calmante impresionante en Emma. Las salas de arte abstracto son más intensas pero el personal nos guió muy bien.', date: 'Hace 3 semanas' },
  ],
  nacion: [
    { avatar: '👩', name: 'Ana T.', child: 'Pablo · TEA nivel 1 · 12 años', stars: 5, text: 'El programa de los sábados fue diseñado específicamente para nosotros. Pablo pudo tocar réplicas y la experiencia fue extraordinaria.', date: 'Hace 5 días' },
    { avatar: '👨', name: 'Miguel S.', child: 'Camila · Síndrome de Down · 8 años', stars: 5, text: 'El espacio es enorme pero bien señalizado. Las rutas predecibles hicieron que Camila se sintiera segura todo el tiempo.', date: 'Hace 2 semanas' },
  ],
  qosqo: [
    { avatar: '👩', name: 'Rosa C.', child: 'Andrés · TDAH · 11 años', stars: 4, text: 'El patio exterior fue nuestro refugio entre los shows. El personal nos avisó con anticipación cuándo habría música fuerte. Muy considerados.', date: 'Hace 1 mes' },
  ],
}

export const ROOMS: Room[] = [
  { id: 1, name: 'Entrada Principal', noise: 'low', dur: '5 min', done: true, icon: '🚪', tip: 'Bienvenida al espacio. El personal está disponible para asistirte.' },
  { id: 2, name: 'Sala de Cerámica', noise: 'low', dur: '15 min', current: true, icon: '🏺', tip: 'Colección de cerámica prehispánica. Muy tranquilo, bien organizado. Ideal para este perfil.' },
  { id: 3, name: 'Jardín Central', noise: 'moderate', dur: '10 min', icon: '🌿', warn: 'Puede haber algo de ruido ambiental. Llevar gafas de sol si es necesario.' },
  { id: 4, name: 'Zona de Calma', noise: 'none', dur: '∞', icon: '😌', isCalm: true, tip: 'Área de descanso tranquila. Auriculares de cancelación disponibles gratis.' },
  { id: 5, name: 'Sala de Textiles', noise: 'low', dur: '15 min', icon: '🧵', tip: 'Colección de textiles andinos. Ambiente sereno, luz tenue y regulable.' },
  { id: 6, name: 'Sala de Oro', noise: 'low', dur: '12 min', icon: '✨', tip: 'Joyería y piezas de oro precolombino. Vitrina iluminada tenuemente, ambiente muy calmado.' },
]

export const ZONES: Zone[] = [
  { id: 'entrada', x: 10, y: 196, w: 300, h: 48, color: '#DCFCE7', stroke: '#22C55E', label: 'Entrada Principal', level: '🟢 Tranquilo', tc: '#15803D', info: 'Punto de entrada y salida. Personal disponible para asistencia.' },
  { id: 'bienvenida', x: 10, y: 10, w: 128, h: 78, color: '#DCFCE7', stroke: '#22C55E', label: 'Sala Bienvenida', level: '🟢 Tranquilo', tc: '#15803D', info: 'Sala introductoria. Amplia y bien ventilada. Guías disponibles.' },
  { id: 'ceramica', x: 152, y: 10, w: 158, h: 78, color: 'rgba(192,38,211,0.1)', stroke: '#C026D3', label: 'Sala Cerámica', level: '📍 Aquí ahora', tc: '#7E22CE', isCurrent: true, info: 'Tu ubicación actual. Colección cerámica prehispánica. Ambiente tranquilo.' },
  { id: 'calma', x: 10, y: 102, w: 128, h: 78, color: '#DBEAFE', stroke: '#06B6D4', label: 'Zona de Calma', level: '🔵 Silencioso', tc: '#0369A1', info: 'Espacio de descanso. Auriculares disponibles. Sin ruido. Luz regulable.' },
  { id: 'jardin', x: 152, y: 102, w: 158, h: 78, color: '#FEF9C3', stroke: '#EAB308', label: 'Jardín Central', level: '🟡 Moderado', tc: '#854D0E', info: 'Jardín exterior al aire libre. Algo de ruido ambiental. Luz solar directa.' },
]

export const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  { id: '1', type: 'calm', title: '😌 Zona de Calma cerca', body: 'La Sala de Textiles tiene una zona de calma a 20 metros. Auriculares de cancelación disponibles gratis.', time: 'Hace 5 min', read: false },
  { id: '2', type: 'achievement', title: '🏆 ¡Primer recorrido completado!', body: '¡Tu familia completó su primera visita al Museo Larco. Increíble logro!', time: 'Hace 1 hora', read: false },
  { id: '3', type: 'tip', title: '💡 Consejo personalizado', body: 'Los martes y miércoles hay menos afluencia en el MALI. Perfecto para perfiles con sensibilidad auditiva.', time: 'Ayer', read: true },
  { id: '4', type: 'warning', title: '⚠️ Evento especial hoy', body: 'El Jardín Central del Museo Larco tendrá música en vivo de 3–5pm. Planifica el recorrido evitando ese horario.', time: 'Hace 2 horas', read: false },
  { id: '5', type: 'achievement', title: '⭐ Nuevo espacio certificado', body: 'El Centro Qosqo de Arte acaba de obtener la certificación inclusiva. Compatible al 88% con tu perfil.', time: 'Hace 2 días', read: true },
]

export const DEFAULT_PROFILE = {
  name: 'Leo',
  age: 8,
  avatar: '🦁',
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
