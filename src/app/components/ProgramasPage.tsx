import { Link } from "react-router";
import { Mic, Music, Drum, Clock, Calendar, Globe, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { FadeUp, StaggerContainer, StaggerItem, SlideIn, ScaleIn } from "./Animate";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const VOCAL_IMG = "https://images.unsplash.com/photo-1672427333844-57f11b415b7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwdm9pY2UlMjB3b21hbiUyMHNhY3JlZCUyMGNlcmVtb255fGVufDF8fHx8MTc4MDk2NTY3M3ww&ixlib=rb-4.1.0&q=80&w=1080";
const GUITAR_IMG = "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWl0YXIlMjBtdXNpY2lhbiUyMGVtb3Rpb25hbCUyMHBsYXlpbmd8ZW58MXx8fHwxNzgwOTY1NjY4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const DRUM_IMG = "https://images.unsplash.com/photo-1523689119443-df96632084a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcnVtJTIwcGVyY3Vzc2lvbiUyMHRyaWJhbCUyMHJpdHVhbHxlbnwxfHx8fDE3ODA5NjU2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080";

const programs = [
  {
    id: "vocal", icon: <Mic size={32} />, tag: "Canto Sagrado", color: "#8c52ff",
    title: "Técnica Vocal",
    subtitle: "Despierta tu voz como canal de conexión y sanación",
    description: "Este taller aborda la voz como una herramienta poderosa para conectar con el espíritu, el alma y la energía. A lo largo de 21 sesiones, el canto se trabaja como técnica, autodescubrimiento y servicio.",
    bullets: ["Respiración diafragmática, proyección y resonancia sin forzar", "Articulación, vocalización, intención y conexión emocional", "Relación entre voz, pensamiento, corazón y cuidado vocal", "Cantos ancestrales mongoles, amazónicos, celtas, mayas y apaches", "Improvisación, canto en grupo, proyecto vocal y cierre ceremonial"],
    ideal: "Personas que quieren cantar con más confianza, liberar su voz o explorar el canto desde una dimensión espiritual y medicinal.",
    img: VOCAL_IMG,
  },
  {
    id: "guitarra", icon: <Music size={32} />, tag: "Guitarra", color: "#5cdfe6",
    title: "Guitarra Básica e Intermedia",
    subtitle: "Reconoce tu propio sonido a través de la guitarra",
    description: "La guitarra se presenta como una compañera de camino y una medicina musical. El programa combina bases técnicas con escucha, composición e improvisación para que puedas acompañarte, crear y expresar tu mundo interior.",
    bullets: ["Historia del instrumento, postura, digitación y técnica básica", "Acordes mayores y menores, escalas, arpegios y progresiones", "Escucha activa, dinámica, silencio y conexión emocional", "Improvisación, composición y creación de una pieza original", "Práctica grupal, preparación escénica, presentación final y reflexión"],
    ideal: "Personas principiantes o con bases previas que quieren tocar guitarra, acompañarse y crear desde una práctica sensible y estructurada.",
    img: GUITAR_IMG,
  },
  {
    id: "percusion", icon: <Drum size={32} />, tag: "Los Sonidos de la Tierra", color: "#c084fc",
    title: "Percusión Menor",
    subtitle: "Despierta el ritmo ancestral que vive en ti",
    description: "Este programa explora la percusión como puente entre el sonido ancestral y el espíritu del estudiante. A través del tambor, el pulso y los ritmos de la naturaleza, la música se vive como fuerza interior, memoria cultural y servicio.",
    bullets: ["Introducción a la percusión ancestral y ritmos de la tierra", "Pulso del corazón, tambor como medicina y lenguaje del ritmo", "Sonidos de la selva, agua, fuego, viento, montaña y animales", "Ritmos de celebración, esperanza, tradición y ciclo de la vida", "Creación colectiva, presentación de aprendizajes y cierre reflexivo"],
    ideal: "Personas que quieren reconectar con el cuerpo, la tierra y el ritmo desde una experiencia intuitiva, colectiva y ancestral.",
    img: DRUM_IMG,
  },
];

const stats = [
  { icon: <Calendar size={20} />, value: "21", label: "Sesiones por programa" },
  { icon: <Clock size={20} />, value: "5", label: "Meses de proceso" },
  { icon: <Globe size={20} />, value: "2", label: "Modalidades" },
];

export function ProgramasPage() {
  return (
    <main className="bg-[#09091a] min-h-screen text-white overflow-x-hidden pt-24">
      <motion.div
        className="fixed top-0 right-0 w-[40vw] h-[40vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(140,82,255,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <FadeUp>
          <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Formación</p>
          <h1 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1.1 }}>
            Una escuela con raíz,{" "}
            <span style={gradientText}>estructura y sensibilidad</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Cada formación tiene una ruta de 21 sesiones presenciales o virtuales. La técnica musical se integra con escucha, expresión, creatividad y una mirada espiritual del sonido.
          </p>
        </FadeUp>
      </section>

      {/* Stats */}
      <section className="max-w-3xl mx-auto px-6 mb-20">
        <StaggerContainer className="grid grid-cols-3 gap-px rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          {stats.map((s, i) => (
            <StaggerItem key={i}>
              <div className="flex flex-col items-center py-7 px-4" style={{ background: "rgba(255,255,255,0.03)" }}>
                <div style={gradientText} className="mb-2">{s.icon}</div>
                <span className="text-3xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, ...gradientText }}>{s.value}</span>
                <span className="text-white/40 text-xs text-center tracking-wide" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{s.label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Programs */}
      <section className="max-w-6xl mx-auto px-6 pb-28">
        <div className="flex flex-col gap-24">
          {programs.map((p, i) => (
            <div key={p.id} id={p.id} className={`grid md:grid-cols-2 gap-12 items-center`}>
              <ScaleIn className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="relative">
                  <motion.div
                    className="absolute -inset-4 rounded-2xl"
                    style={{ background: `radial-gradient(circle at center, ${p.color}30, transparent 70%)`, filter: "blur(20px)" }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  />
                  <div className="relative overflow-hidden rounded-2xl">
                    <motion.img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-[400px] object-cover"
                      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <div className="absolute top-5 left-5 px-3 py-1 rounded-full text-xs tracking-widest uppercase" style={{ background: `${p.color}25`, border: `1px solid ${p.color}50`, color: p.color, fontFamily: "'Inter', sans-serif" }}>
                    {p.tag}
                  </div>
                </div>
              </ScaleIn>

              <SlideIn from={i % 2 === 1 ? "left" : "right"} delay={0.1} className={i % 2 === 1 ? "md:order-1" : ""}>
                <div style={{ color: p.color }} className="mb-4 inline-block">{p.icon}</div>
                <h2 className="mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", lineHeight: 1.15 }}>{p.title}</h2>
                <p className="mb-5" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.15rem", ...gradientText }}>{p.subtitle}</p>
                <p className="text-white/55 leading-relaxed mb-6 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{p.description}</p>

                <ul className="flex flex-col gap-2 mb-6">
                  {p.bullets.map((b, bi) => (
                    <motion.li
                      key={bi}
                      className="flex items-start gap-3 text-sm text-white/60"
                      style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: bi * 0.08, duration: 0.4 }}
                    >
                      <motion.span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: p.color }}
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: bi * 0.3 }}
                      />
                      {b}
                    </motion.li>
                  ))}
                </ul>

                <div className="p-4 rounded-xl mb-7 text-sm" style={{ background: `${p.color}10`, border: `1px solid ${p.color}25`, fontFamily: "'Inter', sans-serif", color: `${p.color}cc` }}>
                  <strong>Ideal para:</strong> {p.ideal}
                </div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm tracking-widest uppercase text-white"
                    style={{ background: "linear-gradient(90deg, #8c52ff 0%, #5cdfe6 100%)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                  >
                    Quiero inscribirme <ChevronRight size={14} />
                  </Link>
                </motion.div>
              </SlideIn>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <FadeUp>
        <section className="py-20 px-6 text-center" style={{ background: "rgba(140,82,255,0.05)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <h3 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
            ¿No sabes cuál programa elegir?
          </h3>
          <p className="text-white/50 max-w-lg mx-auto mb-8 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Escríbenos y te ayudamos a encontrar la ruta que mejor se adapte a tu momento y tus necesidades.
          </p>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm tracking-widest uppercase"
              style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Contáctanos <ChevronRight size={14} />
            </Link>
          </motion.div>
        </section>
      </FadeUp>
    </main>
  );
}
