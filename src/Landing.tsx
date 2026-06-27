import { useState, useRef, useEffect } from 'react'

interface Props { demoSlot: React.ReactNode }

/* ── scroll-reveal hook ── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  )
}

/* ── data ── */
const STATS = [
  { n: '1,200+', label: 'Familias registradas',        icon: '\u{1F46A}' },
  { n: '48',     label: 'Espacios certificados',        icon: '\u{1F3AD}' },
  { n: '6',      label: 'Ciudades del Perú',            icon: '\u{1F4CD}' },
  { n: '94%',    label: 'Satisfacción general',         icon: '⭐' },
]

const FEATURES_FAMILIES = [
  { icon: '\u{1F3AF}', title: 'Match Personalizado',     desc: 'Analizamos el perfil sensorial de tu hijo/a y encontramos los espacios culturales con mayor compatibilidad.' },
  { icon: '\u{1F5FA}️', title: 'Mapas Sensoriales',      desc: 'Accede a mapas interactivos con niveles de ruido, zonas de calma y rutas adaptadas.' },
  { icon: '\u{1F3AB}', title: 'Tarjeta Inclusiva',       desc: 'Genera una tarjeta digital con el perfil de tu hijo/a para que el personal te asista mejor.' },
  { icon: '\u{1F3A7}', title: 'Guía de Audio Adaptada', desc: 'Recorridos narrados a un ritmo cómodo, con pausas y alertas personalizadas.' },
]

const STEPS = [
  { n: '01', icon: '\u{1F464}', title: 'Crea el Perfil',         desc: 'Ingresa los datos sensoriales y de autonomía de tu hijo/a en menos de 2 minutos.' },
  { n: '02', icon: '\u{1F49C}', title: 'Recibe tu Match',        desc: 'El algoritmo analiza el perfil y te muestra los espacios culturales más compatibles con porcentaje de match.' },
  { n: '03', icon: '\u{1F6B6}', title: 'Visita con Confianza',   desc: 'Usa el mapa sensorial, la tarjeta inclusiva y la guía de audio durante todo el recorrido.' },
]

const TESTIMONIALS = [
  { avatar: '\u{1F469}', name: 'María G.', city: 'Lima',     child: 'Sebastián, 9 años · TEA nivel 1',                       quote: 'Por primera vez pudimos terminar un recorrido completo sin que Sebastián necesitara salir. El mapa sensorial fue un cambio total. Ahora elegimos los espacios por el porcentaje de match antes de salir.', compat: 93, museum: 'Museo Larco' },
  { avatar: '\u{1F468}', name: 'Roberto A.', city: 'Cusco',  child: 'Valentina, 7 años · TDAH y sensibilidad auditiva',      quote: 'La Tarjeta Inclusiva hizo que el personal del espacio entendiera exactamente qué necesitaba Valentina. Sin tener que explicar todo desde cero. Eso no tiene precio para una familia como la nuestra.', compat: 89, museum: 'Centro Qosqo' },
  { avatar: '\u{1F469}', name: 'Claudia R.', city: 'Arequipa', child: 'Diego, 11 años · Síndrome de Down',                   quote: 'La guía de audio adaptada iba al ritmo de Diego, no al revés. Hicimos tres paradas en la Zona de Calma y llegamos al final felices. Nunca habíamos logrado eso en un espacio cultural antes.', compat: 87, museum: 'Museo Mario Vargas Llosa' },
]

const MUSEUMS_PARTNERS = [
  { name: 'Museo Larco',          city: 'Lima',      emoji: '\u{1F3FA}', cert: true,  compat: '93%' },
  { name: 'MALI',                 city: 'Lima',      emoji: '\u{1F3A8}', cert: true,  compat: '89%' },
  { name: 'MAC Barranco',         city: 'Lima',      emoji: '\u{1F5BC}️', cert: false, compat: '84%' },
  { name: 'Museo de la Nación',   city: 'Lima',      emoji: '\u{1F5FF}', cert: true,  compat: '91%' },
  { name: 'Centro Qosqo',         city: 'Cusco',     emoji: '\u{1F304}', cert: true,  compat: '88%' },
  { name: 'Museo Andrés Avelino', city: 'Arequipa',  emoji: '\u{1F30B}', cert: false, compat: '82%' },
]

const FAQS = [
  { q: '¿Paseo Seguro es completamente gratuito?',         a: 'Sí, 100% gratuito para familias. Nunca cobraremos por crear un perfil o acceder a los mapas sensoriales. El modelo es sostenible a través de membresías opcionales para espacios culturales.' },
  { q: '¿Cómo se protegen los datos de mi hijo/a?',        a: 'Los datos del perfil se almacenan localmente en tu dispositivo y nunca se comparten con terceros. Solo tú decides qué información mostrar al personal del espacio mediante la Tarjeta Inclusiva.' },
  { q: '¿En qué ciudades está disponible?',                 a: 'Actualmente operamos en Lima, Cusco, Arequipa, Trujillo, Piura y Chiclayo, con 48 espacios culturales certificados. Estamos expandiéndonos a otras ciudades del Perú cada trimestre.' },
  { q: '¿Cómo puedo certificar mi espacio cultural?',       a: 'Registra tu espacio en la sección "Para Espacios Culturales", completa el formulario de certificación sensorial sala por sala y nuestro equipo revisará y publicará tu espacio en 24-48 horas.' },
  { q: '¿El app funciona sin internet?',                   a: 'El perfil y la tarjeta inclusiva funcionan sin conexión. Los mapas sensoriales requieren conexión inicial para descargarse, pero luego puedes usarlos offline durante la visita.' },
]

const FEATURES_MUSEUMS = [
  { icon: '✅', title: 'Certificación Inclusiva',  desc: 'Documenta tu espacio sala por sala con datos sensoriales reales y obtén el sello Paseo Seguro.' },
  { icon: '\u{1F4CA}', title: 'Estadísticas de Visitas', desc: 'Conoce los perfiles de las familias que te visitan y mejora la experiencia continuamente.' },
  { icon: '\u{1F310}', title: 'Visibilidad en la Red',   desc: 'Aparece en el buscador de familias que buscan espacios culturales inclusivos en tu ciudad.' },
]

/* ── component ── */
export default function Landing({ demoSlot }: Props) {
  const [regType, setRegType] = useState<'family' | 'museum' | ''>('')
  const [form, setForm] = useState({ name: '', email: '', institution: '', city: '' })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [hoveredLink, setHoveredLink] = useState('')
  const [isMobile, setIsMobile] = useState(false)
  const demoRef = useRef<HTMLDivElement>(null)
  const registerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 860)
    check()
    window.addEventListener('resize', check, { passive: true })
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const ids = ['familias', 'como', 'testimonios', 'museos', 'faq', 'registro']
    const observers = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActiveSection(id) }, { threshold: 0.2, rootMargin: '-64px 0px -45% 0px' })
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) =>
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div style={{ fontFamily: 'Nunito, sans-serif', overflowX: 'hidden' }}>

      {/* ── NAVBAR ── */}
      <nav className="l-nav" style={{ position: 'sticky', top: 0, zIndex: 200, background: '#fff', boxShadow: navScrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 0 #F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68, transition: 'box-shadow 0.3s ease' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, boxShadow: '0 4px 12px rgba(192,38,211,0.35)' }}>{'\u{1F6E1}️'}</div>
          <span style={{ fontSize: 18, fontWeight: 900, color: '#111827', letterSpacing: '-0.5px' }}>Paseo Seguro</span>
        </a>

        {!isMobile && (
          <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {[
              { label: 'Familias',      id: 'familias' },
              { label: 'Cómo funciona', id: 'como' },
              { label: 'Testimonios',   id: 'testimonios' },
              { label: 'Museos',        id: 'museos' },
              { label: 'FAQ',           id: 'faq' },
            ].map(({ label, id }) => {
              const isActive = activeSection === id
              const isHovered = hoveredLink === id
              return (
                <a key={id} href={`#${id}`}
                  onMouseEnter={() => setHoveredLink(id)}
                  onMouseLeave={() => setHoveredLink('')}
                  style={{ position: 'relative', padding: '6px 14px', fontSize: 14, fontWeight: isActive ? 800 : 600, color: isActive ? '#C026D3' : '#4B5563', textDecoration: 'none', borderRadius: 22, background: isActive ? '#FAF5FF' : 'transparent', transition: 'color 0.2s, background 0.2s' }}>
                  {label}
                  <span style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', height: 2, width: (isActive || isHovered) ? '55%' : '0%', background: '#C026D3', borderRadius: 2, transition: 'width 0.25s ease', display: 'block' }} />
                </a>
              )
            })}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {!isMobile && (
            <>
              <button onClick={() => window.open('?demo=true', '_blank')} style={{ background: 'none', border: '2px solid #E9D5FF', color: '#7E22CE', borderRadius: 22, padding: '7px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', transition: 'all 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FAF5FF'; (e.currentTarget as HTMLElement).style.borderColor = '#C026D3' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'none'; (e.currentTarget as HTMLElement).style.borderColor = '#E9D5FF' }}>{'▶'} Demo</button>
              <button onClick={() => scrollTo(registerRef)} style={{ background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', border: 'none', borderRadius: 22, padding: '9px 22px', fontSize: 13, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 4px 14px rgba(192,38,211,0.4)', transition: 'transform 0.15s, box-shadow 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(192,38,211,0.55)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(192,38,211,0.4)' }}>Registrarse</button>
            </>
          )}
          {isMobile && (
            <button onClick={() => setMenuOpen(o => !o)} aria-label="Menú" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: 8, width: 40, height: 40 }}>
              <span style={{ width: 22, height: 2.5, background: '#111827', borderRadius: 2, display: 'block', transition: 'transform 0.25s', transform: menuOpen ? 'rotate(45deg) translateY(7.5px)' : 'none' }} />
              <span style={{ width: 22, height: 2.5, background: '#111827', borderRadius: 2, display: 'block', transition: 'opacity 0.25s', opacity: menuOpen ? 0 : 1 }} />
              <span style={{ width: 22, height: 2.5, background: '#111827', borderRadius: 2, display: 'block', transition: 'transform 0.25s', transform: menuOpen ? 'rotate(-45deg) translateY(-7.5px)' : 'none' }} />
            </button>
          )}
        </div>
      </nav>

      {isMobile && menuOpen && (
        <div style={{ position: 'fixed', top: 68, left: 0, right: 0, background: '#fff', zIndex: 199, borderBottom: '2px solid #F3E8FF', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', padding: '8px 24px 20px', animation: 'fadeInUp 0.2s ease' }}>
          {[{ label: 'Para Familias', id: 'familias' }, { label: 'Cómo funciona', id: 'como' }, { label: 'Testimonios', id: 'testimonios' }, { label: 'Para Museos', id: 'museos' }, { label: 'FAQ', id: 'faq' }].map(({ label, id }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 0', fontSize: 15, fontWeight: activeSection === id ? 800 : 600, color: activeSection === id ? '#C026D3' : '#111827', textDecoration: 'none', borderBottom: '1px solid #F9F5FF' }}>
              {activeSection === id && <span style={{ width: 4, height: 16, background: '#C026D3', borderRadius: 2, display: 'block', flexShrink: 0 }} />}
              {label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button onClick={() => { window.open('?demo=true', '_blank'); setMenuOpen(false) }} style={{ flex: 1, padding: '13px 0', background: 'none', border: '2px solid #E9D5FF', color: '#7E22CE', borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>{'▶'} Demo</button>
            <button onClick={() => { scrollTo(registerRef); setMenuOpen(false) }} style={{ flex: 1, padding: '13px 0', background: 'linear-gradient(135deg,#7C3AED,#C026D3)', color: '#fff', border: 'none', borderRadius: 14, fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>{'✨'} Registrarse</button>
          </div>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="l-hero-section" style={{ background: 'linear-gradient(135deg,#0D001F 0%,#2D0060 30%,#6B0DAB 65%,#C026D3 100%)', padding: '90px 40px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,38,211,0.3),transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 100, left: -60, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,0.25),transparent 70%)', pointerEvents: 'none' }} />

        <div className="l-hero-row l-inner" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ flex: 1, paddingBottom: isMobile ? 40 : 64 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', borderRadius: 22, padding: '7px 16px', marginBottom: 28, border: '1px solid rgba(255,255,255,0.15)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ADE80', display: 'block', animation: 'pulse 2s ease-in-out infinite', flexShrink: 0 }} />
              <span style={{ color: 'rgba(255,255,255,0.95)', fontSize: 13, fontWeight: 700 }}>Ya disponible en Perú · 6 ciudades</span>
            </div>

            <h1 className="l-h1" style={{ color: '#fff', fontWeight: 900, margin: '0 0 20px', lineHeight: 1.1, letterSpacing: '-2px' }}>
              Los espacios culturales,<br />seguros para tu<br />familia <span style={{ background: 'linear-gradient(90deg,#E879F9,#FBBF24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>neurodiversa</span>
            </h1>

            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: isMobile ? 15 : 17, lineHeight: 1.75, margin: '0 0 40px', maxWidth: 440 }}>
              Conectamos familias con niños neurodiversos con espacios culturales certificados, mapas sensoriales y guías adaptadas a cada perfil.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-start' }}>
              <button onClick={() => scrollTo(registerRef)} style={{ padding: '16px 30px', background: '#fff', color: '#C026D3', border: 'none', borderRadius: 18, fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 8px 28px rgba(0,0,0,0.25)', transition: 'transform 0.15s, box-shadow 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 14px 36px rgba(0,0,0,0.3)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(0,0,0,0.25)' }}>{'✨'} Comenzar Gratis</button>
              <button onClick={() => window.open('?demo=true', '_blank')} style={{ padding: '16px 30px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: '2px solid rgba(255,255,255,0.3)', borderRadius: 18, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', backdropFilter: 'blur(10px)', transition: 'all 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.18)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)' }}>{'▶'} Ver Demo Interactivo</button>
            </div>

            <div style={{ display: 'flex', gap: 22, marginTop: 36, alignItems: 'center', flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-start' }}>
              {['100% Gratis', 'Sin publicidad', 'Datos privados', 'Sin registro obligatorio'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ color: '#4ADE80', fontSize: 13 }}>{'✓'}</span>
                  <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 600 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="l-hero-phone">
            <div style={{ width: 248, height: 534, background: '#fff', borderRadius: 40, boxShadow: '0 48px 96px rgba(0,0,0,0.65),0 0 0 7px #1c1c1e,0 0 0 9px #3a3a3c', overflow: 'hidden', position: 'relative' }}>
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(160deg,#3B0080,#C026D3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 28 }}>
                <div style={{ width: 72, height: 72, borderRadius: 22, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, animation: 'bounce 3s ease-in-out infinite', backdropFilter: 'blur(8px)', border: '2px solid rgba(255,255,255,0.3)' }}>{'\u{1F6E1}️'}</div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: '#fff', fontSize: 19, fontWeight: 900, margin: '0 0 6px' }}>Paseo Seguro</p>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, margin: 0, lineHeight: 1.6 }}>Espacios culturales inclusivos para cada familia</p>
                </div>
                {[{ icon: '\u{1F3AF}', t: 'Match personalizado' }, { icon: '\u{1F5FA}️', t: 'Mapas sensoriales' }, { icon: '\u{1F49C}', t: 'Perfil adaptado' }].map(({ icon, t }) => (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.13)', padding: '10px 14px', borderRadius: 14, width: '100%', backdropFilter: 'blur(6px)' }}>
                    <span style={{ fontSize: 15 }}>{icon}</span>
                    <span style={{ color: '#fff', fontSize: 12, fontWeight: 600 }}>{t}</span>
                  </div>
                ))}
                <div style={{ background: '#fff', borderRadius: 14, padding: '12px 24px', fontSize: 13, fontWeight: 800, color: '#C026D3', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>{'✨'} Crear Perfil Gratis</div>
              </div>
              <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 88, height: 24, background: '#1c1c1e', borderRadius: 14 }} />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="l-stats-grid l-inner" style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)', borderRadius: '20px 20px 0 0', marginTop: 56, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', borderBottom: 'none', position: 'relative', zIndex: 1 }}>
          {STATS.map(({ n, label, icon }, i) => (
            <div key={label} style={{ padding: '22px 16px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>
              <p style={{ color: '#fff', fontSize: 26, fontWeight: 900, margin: '0 0 4px', letterSpacing: '-0.8px' }}>{n}</p>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: 600, margin: 0 }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PARTNER MUSEUMS ── */}
      <section className="l-section-sm" style={{ background: '#fff', borderBottom: '1px solid #F3F4F6' }}>
        <div className="l-inner">
          <Reveal>
            <p style={{ textAlign: 'center', fontSize: 13, fontWeight: 800, color: '#9CA3AF', letterSpacing: '1.5px', marginBottom: 36 }}>ESPACIOS CULTURALES CERTIFICADOS</p>
          </Reveal>
          <div className="l-grid-3">
            {MUSEUMS_PARTNERS.map(({ name, city, emoji, cert, compat }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px', borderRadius: 18, border: `1.5px solid ${cert ? '#E9D5FF' : '#F3F4F6'}`, background: cert ? '#FAFAFE' : '#FAFAFA', transition: 'all 0.2s', cursor: 'default' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(192,38,211,0.12)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ''; (e.currentTarget as HTMLElement).style.transform = '' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: cert ? 'linear-gradient(135deg,#FAF5FF,#F3E8FF)' : '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 800, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</p>
                    <p style={{ margin: '2px 0 0', fontSize: 11, color: '#9CA3AF' }}>{'\u{1F4CD}'} {city}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: '#22C55E' }}>{compat}</span>
                    {cert && <span style={{ fontSize: 10, fontWeight: 700, background: '#DCFCE7', color: '#15803D', padding: '2px 7px', borderRadius: 20 }}>{'✓'} Cert.</span>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p style={{ textAlign: 'center', fontSize: 13, color: '#9CA3AF', marginTop: 24 }}>
              +40 espacios más en <a href="#registro" style={{ color: '#C026D3', fontWeight: 700, textDecoration: 'none' }}>proceso de certificación</a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FEATURES FAMILIES ── */}
      <section id="familias" className="l-section" style={{ background: '#fff' }}>
        <div className="l-inner">
          <Reveal style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ background: '#FAF5FF', color: '#C026D3', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800 }}>PARA FAMILIAS</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#111827', margin: '18px 0 14px', letterSpacing: '-1.5px' }}>Todo lo que necesitas para<br /><span style={{ color: '#C026D3' }}>explorar sin miedo</span></h2>
            <p style={{ color: '#4B5563', fontSize: 16, maxWidth: 520, margin: '0 auto', lineHeight: 1.75 }}>Diseñado con familias reales de niños con autismo, TDAH, síndrome de Down y otras condiciones del neurodesarrollo.</p>
          </Reveal>
          <div className="l-grid-2">
            {FEATURES_FAMILIES.map(({ icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div style={{ padding: 30, borderRadius: 22, border: '1.5px solid #F3E8FF', background: '#FAFAFA', transition: 'all 0.25s', cursor: 'default' }} onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = '0 12px 32px rgba(192,38,211,0.12)'; el.style.transform = 'translateY(-3px)'; el.style.borderColor = '#E9D5FF'; el.style.background = '#FAF5FF' }} onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = ''; el.style.transform = ''; el.style.borderColor = '#F3E8FF'; el.style.background = '#FAFAFA' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 18, background: 'linear-gradient(135deg,#FAF5FF,#F3E8FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 18 }}>{icon}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, color: '#111827', margin: '0 0 10px' }}>{title}</h3>
                  <p style={{ color: '#4B5563', fontSize: 14, lineHeight: 1.75, margin: 0 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="como" className="l-section" style={{ background: 'linear-gradient(135deg,#FAF5FF 0%,#F3E8FF 100%)' }}>
        <div className="l-inner">
          <Reveal style={{ textAlign: 'center', marginBottom: 64 }}>
            <span style={{ background: '#E9D5FF', color: '#7E22CE', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800 }}>CÓMO FUNCIONA</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#111827', margin: '18px 0 14px', letterSpacing: '-1.5px' }}>3 pasos para una visita<br /><span style={{ color: '#C026D3' }}>sin sorpresas</span></h2>
          </Reveal>
          <div className="l-steps-row">
            <div className="l-steps-line" style={{ position: 'absolute', top: 38, left: '16.5%', right: '16.5%', height: 3, background: 'linear-gradient(90deg,#C026D3,#E879F9)', zIndex: 0, borderRadius: 4 }} />
            {STEPS.map(({ n, icon, title, desc }, i) => (
              <Reveal key={n} delay={i * 120} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, marginBottom: 22, boxShadow: '0 10px 28px rgba(192,38,211,0.35)', border: '5px solid #FAF5FF' }}>{icon}</div>
                <span style={{ fontSize: 11, fontWeight: 900, color: '#C026D3', letterSpacing: '1.5px', marginBottom: 10, display: 'block' }}>PASO {n}</span>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', margin: '0 0 12px' }}>{title}</h3>
                <p style={{ color: '#4B5563', fontSize: 14, lineHeight: 1.75, margin: 0 }}>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonios" className="l-section" style={{ background: 'linear-gradient(135deg,#1A003A 0%,#2D006A 50%,#1A003A 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,38,211,0.2),transparent 65%)', pointerEvents: 'none' }} />
        <div className="l-inner" style={{ position: 'relative', zIndex: 1 }}>
          <Reveal style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800, border: '1px solid rgba(255,255,255,0.15)' }}>FAMILIAS QUE NOS ELIGEN</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#fff', margin: '18px 0 14px', letterSpacing: '-1.5px' }}>Historias que nos<br /><span style={{ color: '#E879F9' }}>impulsan a seguir</span></h2>
          </Reveal>
          <div className="l-grid-3" style={{ gap: 22 }}>
            {TESTIMONIALS.map(({ avatar, name, city, child, quote, compat, museum }, i) => (
              <Reveal key={name} delay={i * 100}>
                <div style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(16px)', borderRadius: 24, padding: 28, border: '1px solid rgba(255,255,255,0.12)', height: '100%', boxSizing: 'border-box', transition: 'all 0.25s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.transform = '' }}>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 18 }}>
                    {Array.from({ length: 5 }, (_, j) => <span key={j} style={{ fontSize: 14, color: '#FBBF24' }}>{'★'}</span>)}
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14, lineHeight: 1.8, margin: '0 0 24px', fontStyle: 'italic' }}>"{quote}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#C026D3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{avatar}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: '#fff', fontSize: 14, fontWeight: 800, margin: '0 0 2px' }}>{name} · {city}</p>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, margin: 0 }}>{child}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: '#4ADE80', fontSize: 14, fontWeight: 900, margin: '0 0 2px' }}>{compat}%</p>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, margin: 0 }}>{museum}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEMO SECTION ── */}
      <section ref={demoRef} id="demo" className="l-section" style={{ background: 'linear-gradient(135deg,#0D001F 0%,#2D0060 50%,#0D001F 100%)' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Reveal style={{ textAlign: 'center', marginBottom: 52 }}>
            <span style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800, border: '1px solid rgba(255,255,255,0.15)' }}>DEMO INTERACTIVO</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#fff', margin: '18px 0 14px', letterSpacing: '-1.5px' }}>Prúebalo ahora mismo</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, maxWidth: 500, margin: '0 auto', lineHeight: 1.75 }}>Explora las 14 pantallas del app. Crea un perfil, encuentra museos y simula un recorrido completo.</p>
          </Reveal>
          {demoSlot}
        </div>
      </section>

      {/* ── FOR MUSEUMS ── */}
      <section id="museos" className="l-section" style={{ background: '#fff' }}>
        <div className="l-two-col l-inner">
          <Reveal style={{ flex: 1 }}>
            <span style={{ background: '#F0FDF4', color: '#15803D', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800 }}>PARA ESPACIOS CULTURALES</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#111827', margin: '18px 0 18px', letterSpacing: '-1.5px' }}>Certifica tu espacio.<br /><span style={{ color: '#C026D3' }}>Llega a más familias.</span></h2>
            <p style={{ color: '#4B5563', fontSize: 16, lineHeight: 1.75, marginBottom: 36 }}>Documenta el perfil sensorial de cada sala, obtén el sello Paseo Seguro y aparece en el buscador de las familias que necesitan espacios inclusivos.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {FEATURES_MUSEUMS.map(({ icon, title, desc }) => (
                <div key={title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 16, background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{icon}</div>
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 800, color: '#111827', margin: '0 0 5px' }}>{title}</h4>
                    <p style={{ color: '#4B5563', fontSize: 14, lineHeight: 1.65, margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} style={{ flex: 1 }}>
            <div style={{ borderRadius: 28, background: 'linear-gradient(135deg,#F0FDF4,#DCFCE7)', padding: 36, border: '1.5px solid #BBF7D0', boxShadow: '0 12px 40px rgba(34,197,94,0.12)' }}>
              <div style={{ fontSize: 44, marginBottom: 18 }}>{'\u{1F3DB}️'}</div>
              <h3 style={{ fontSize: 23, fontWeight: 900, color: '#15803D', margin: '0 0 14px' }}>Proceso de Certificación</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['Registra tu espacio cultural', 'Sube el mapa sensorial sala por sala', 'Indica servicios inclusivos disponibles', 'Publica y recibe el sello oficial', 'Aparece en búsquedas de familias'].map((step, i) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#22C55E', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                    <span style={{ fontSize: 14, color: '#166534', fontWeight: 600 }}>{step}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => scrollTo(registerRef)} style={{ marginTop: 28, width: '100%', padding: '15px 0', background: 'linear-gradient(135deg,#22C55E,#16A34A)', color: '#fff', border: 'none', borderRadius: 16, fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', boxShadow: '0 6px 20px rgba(34,197,94,0.35)', transition: 'all 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(34,197,94,0.45)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(34,197,94,0.35)' }}>
                🎭 Certificar mi Espacio
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TRUST / SECURITY ── */}
      <section className="l-section-sm" style={{ background: 'linear-gradient(135deg,#FAF5FF,#F3E8FF)' }}>
        <div className="l-inner">
          <Reveal style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: '#111827', margin: '0 0 12px', letterSpacing: '-1px' }}>Construido con <span style={{ color: '#C026D3' }}>confianza</span></h2>
            <p style={{ color: '#4B5563', fontSize: 15, margin: 0 }}>Tu familia merece una plataforma que respete su privacidad y sus datos.</p>
          </Reveal>
          <div className="l-grid-4">
            {[
              { icon: '\u{1F512}', title: 'Datos Locales', desc: 'El perfil se guarda en tu dispositivo. Nunca en nuestros servidores.', color: '#7C3AED' },
              { icon: '\u{1F6AB}', title: 'Sin Publicidad', desc: 'Jamás mostraremos anuncios ni venderemos tus datos a terceros.', color: '#C026D3' },
              { icon: '\u{1F441}️‍\u{1F5E8}️', title: 'Control Total', desc: 'Tú decides qué información comparte la Tarjeta Inclusiva en cada visita.', color: '#06B6D4' },
              { icon: '♿', title: 'Accesibilidad', desc: 'Diseñado con estándares WCAG 2.1 para ser accesible para todos.', color: '#22C55E' },
            ].map(({ icon, title, desc, color }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div style={{ background: '#fff', borderRadius: 20, padding: 26, border: '1.5px solid #F3E8FF', textAlign: 'center', transition: 'all 0.2s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(192,38,211,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ''; (e.currentTarget as HTMLElement).style.transform = '' }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, margin: '0 auto 16px' }}>{icon}</div>
                  <h4 style={{ fontSize: 14, fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>{title}</h4>
                  <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.65, margin: 0 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="l-section" style={{ background: '#fff' }}>
        <div className="l-inner-sm">
          <Reveal style={{ textAlign: 'center', marginBottom: 52 }}>
            <span style={{ background: '#FAF5FF', color: '#C026D3', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800 }}>PREGUNTAS FRECUENTES</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#111827', margin: '18px 0 0', letterSpacing: '-1.2px' }}>Todo lo que necesitas saber</h2>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQS.map(({ q, a }, i) => (
              <Reveal key={i} delay={i * 60}>
                <div style={{ borderRadius: 18, border: `1.5px solid ${openFaq === i ? '#E9D5FF' : '#F3F4F6'}`, background: openFaq === i ? '#FAF5FF' : '#FAFAFA', overflow: 'hidden', transition: 'all 0.25s' }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Nunito,sans-serif', textAlign: 'left' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: openFaq === i ? '#7E22CE' : '#111827', flex: 1, paddingRight: 16 }}>{q}</span>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: openFaq === i ? '#C026D3' : '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
                      <span style={{ fontSize: 16, color: openFaq === i ? '#fff' : '#C026D3', transform: openFaq === i ? 'rotate(45deg)' : 'none', display: 'block', transition: 'transform 0.2s', lineHeight: 1 }}>+</span>
                    </div>
                  </button>
                  {openFaq === i && (
                    <div style={{ padding: '0 24px 22px', animation: 'fadeInUp 0.2s ease' }}>
                      <p style={{ margin: 0, fontSize: 14, color: '#4B5563', lineHeight: 1.8 }}>{a}</p>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGISTER ── */}
      <section ref={registerRef} id="registro" className="l-section" style={{ background: 'linear-gradient(135deg,#FAF5FF 0%,#F3E8FF 100%)' }}>
        <div className="l-inner-sm">
          <Reveal style={{ textAlign: 'center', marginBottom: 44 }}>
            <span style={{ background: '#E9D5FF', color: '#7E22CE', padding: '6px 18px', borderRadius: 22, fontSize: 12, fontWeight: 800 }}>REGISTRO GRATUITO</span>
            <h2 className="l-h2" style={{ fontWeight: 900, color: '#111827', margin: '18px 0 14px', letterSpacing: '-1.5px' }}>nete a Paseo Seguro</h2>
            <p style={{ color: '#4B5563', fontSize: 15, lineHeight: 1.75, margin: 0 }}>Crea tu cuenta gratis y empieza a descubrir espacios culturales adaptados para tu familia.</p>
          </Reveal>

          {submitted ? (
            <div style={{ background: 'linear-gradient(135deg,#7C3AED,#C026D3)', borderRadius: 28, padding: 48, textAlign: 'center', boxShadow: '0 24px 56px rgba(192,38,211,0.35)', animation: 'scaleIn 0.4s ease' }}>
              <div style={{ fontSize: 72, marginBottom: 18, animation: 'bounce 2s ease-in-out infinite' }}>{'\u{1F389}'}</div>
              <h3 style={{ color: '#fff', fontSize: 26, fontWeight: 900, margin: '0 0 14px' }}>{'¡'}Registro exitoso!</h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 1.75, margin: '0 0 28px' }}>Bienvenido/a a Paseo Seguro. En breve recibirás un correo de confirmación en <strong>{form.email}</strong>.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', institution: '', city: '' }); setRegType('') }} style={{ padding: '14px 28px', background: '#fff', color: '#C026D3', border: 'none', borderRadius: 16, fontSize: 14, fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito,sans-serif' }}>Registrar otra cuenta</button>
            </div>
          ) : (
            <div style={{ background: '#fff', borderRadius: 28, padding: isMobile ? 24 : 40, boxShadow: '0 12px 48px rgba(192,38,211,0.14)', border: '1.5px solid #F3E8FF' }}>
              <div style={{ marginBottom: 28 }}>
                <p style={{ fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '1px', margin: '0 0 12px' }}>SOY...</p>
                <div style={{ display: 'flex', gap: 12 }}>
                  {([{ id: 'family', icon: '\u{1F46A}', label: 'Familia con hijo/a neurodiverso' }, { id: 'museum', icon: '\u{1F3AD}', label: 'Museo o espacio cultural' }] as const).map(({ id, icon, label }) => (
                    <div key={id} onClick={() => setRegType(id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '20px 14px', borderRadius: 18, border: '2px solid', borderColor: regType === id ? '#C026D3' : '#F3E8FF', background: regType === id ? '#FAF5FF' : '#FAFAFA', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center' }}>
                      <span style={{ fontSize: 32 }}>{icon}</span>
                      <span style={{ fontSize: 13, fontWeight: regType === id ? 800 : 600, color: regType === id ? '#C026D3' : '#4B5563', lineHeight: 1.4 }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {regType && (
                <div style={{ animation: 'fadeInUp 0.3s ease' }}>
                  {[{ key: 'name', label: regType === 'family' ? 'NOMBRE COMPLETO' : 'NOMBRE DEL RESPONSABLE', placeholder: regType === 'family' ? 'Ej: María González' : 'Ej: Carlos Ramírez', type: 'text' }, { key: 'email', label: 'CORREO ELECTRÓNICO', placeholder: 'tu@correo.com', type: 'email' }].map(({ key, label, placeholder, type }) => (
                    <div key={key} style={{ marginBottom: 18 }}>
                      <p style={{ fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '1px', margin: '0 0 8px' }}>{label}</p>
                      <input type={type} placeholder={placeholder} value={(form as Record<string, string>)[key]} onChange={ev => setForm(f => ({ ...f, [key]: ev.target.value }))} style={{ width: '100%', border: '2px solid #F3E8FF', borderRadius: 14, padding: '14px 18px', fontSize: 15, fontWeight: 600, color: '#111827', outline: 'none', fontFamily: 'Nunito,sans-serif', boxSizing: 'border-box', transition: 'border-color 0.2s' }} onFocus={ev => (ev.target.style.borderColor = '#C026D3')} onBlur={ev => (ev.target.style.borderColor = '#F3E8FF')} />
                    </div>
                  ))}

                  {regType === 'museum' && (
                    <div style={{ marginBottom: 18 }}>
                      <p style={{ fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '1px', margin: '0 0 8px' }}>NOMBRE DEL MUSEO O ESPACIO</p>
                      <input type="text" placeholder="Ej: Museo Larco" value={form.institution} onChange={ev => setForm(f => ({ ...f, institution: ev.target.value }))} style={{ width: '100%', border: '2px solid #F3E8FF', borderRadius: 14, padding: '14px 18px', fontSize: 15, fontWeight: 600, color: '#111827', outline: 'none', fontFamily: 'Nunito,sans-serif', boxSizing: 'border-box' }} onFocus={ev => (ev.target.style.borderColor = '#C026D3')} onBlur={ev => (ev.target.style.borderColor = '#F3E8FF')} />
                    </div>
                  )}

                  <div style={{ marginBottom: 28 }}>
                    <p style={{ fontSize: 11, fontWeight: 800, color: '#6B7280', letterSpacing: '1px', margin: '0 0 8px' }}>CIUDAD</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {['Lima', 'Cusco', 'Arequipa', 'Trujillo', 'Piura', 'Otra'].map(city => (
                        <button key={city} onClick={() => setForm(f => ({ ...f, city }))} style={{ padding: '9px 16px', borderRadius: 22, border: '2px solid', borderColor: form.city === city ? '#C026D3' : '#F3E8FF', background: form.city === city ? '#FAF5FF' : '#fff', color: form.city === city ? '#C026D3' : '#4B5563', fontWeight: form.city === city ? 800 : 600, fontSize: 13, cursor: 'pointer', fontFamily: 'Nunito,sans-serif', transition: 'all 0.15s' }}>{city}</button>
                      ))}
                    </div>
                  </div>

                  <button onClick={() => { if (form.name && form.email && form.city) setSubmitted(true) }} style={{ width: '100%', padding: '17px 0', background: form.name && form.email && form.city ? 'linear-gradient(135deg,#7C3AED,#C026D3)' : '#E5E7EB', color: form.name && form.email && form.city ? '#fff' : '#9CA3AF', border: 'none', borderRadius: 18, fontSize: 16, fontWeight: 800, cursor: form.name && form.email && form.city ? 'pointer' : 'not-allowed', fontFamily: 'Nunito,sans-serif', boxShadow: form.name && form.email && form.city ? '0 8px 24px rgba(192,38,211,0.4)' : 'none', transition: 'all 0.2s' }}>
                    {regType === 'family' ? '✨ Crear mi Cuenta Gratis' : '\u{1F3DB}️ Registrar mi Espacio'}
                  </button>
                  <p style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 12, margin: '14px 0 0' }}>Al registrarte aceptas nuestra <a href="#" style={{ color: '#C026D3', fontWeight: 700 }}>Política de Privacidad</a></p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="l-section-sm" style={{ background: '#0D001F' }}>
        <div className="l-inner">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 48, gap: 40, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 280, minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#C026D3,#E879F9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{'\u{1F6E1}️'}</div>
                <span style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>Paseo Seguro</span>
              </div>
              <p style={{ color: '#6B7280', fontSize: 14, lineHeight: 1.75, margin: '0 0 20px' }}>Espacios culturales inclusivos para familias con niños neurodiversos en el Perú.</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {['\u{1F4D8}', '\u{1F4F8}', '\u{1F426}', '▶️'].map(s => <div key={s} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', transition: 'background 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.12)' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)' }}>{s}</div>)}
              </div>
            </div>
            <div style={{ display: 'flex', gap: isMobile ? 32 : 56, flexWrap: 'wrap' }}>
              {[{ title: 'Producto', links: ['Para Familias', 'Para Museos', 'Cómo funciona', 'Ver Demo'] }, { title: 'Empresa', links: ['Sobre nosotros', 'Blog', 'Prensa', 'Contacto'] }, { title: 'Legal', links: ['Privacidad', 'Términos', 'Accesibilidad'] }].map(({ title, links }) => (
                <div key={title}>
                  <p style={{ color: '#fff', fontSize: 13, fontWeight: 800, margin: '0 0 16px', letterSpacing: '0.5px' }}>{title}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {links.map(l => <a key={l} href="#" style={{ color: '#4B5563', fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'color 0.15s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C026D3' }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#4B5563' }}>{l}</a>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ color: '#374151', fontSize: 13, margin: 0 }}>{'©'} 2025 Paseo Seguro · Hecho con {'\u{1F49C}'} en Lima, Perú</p>
            <div style={{ display: 'flex', gap: 20 }}>
              {['Gratis', 'Sin publicidad', '100% privado'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: '#4ADE80', fontSize: 12 }}>{'✓'}</span>
                  <span style={{ color: '#374151', fontSize: 12, fontWeight: 600 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
