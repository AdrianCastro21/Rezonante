import { Link } from "react-router";
import { ChevronDown, Music, Mic, Drum, Star, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, ScaleIn, SlideIn } from "./Animate";

const HERO_IMG = "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxndWl0YXIlMjBtdXNpY2lhbiUyMGVtb3Rpb25hbCUyMHBsYXlpbmd8ZW58MXx8fHwxNzgwOTY1NjY4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const VOCAL_IMG = "https://images.unsplash.com/photo-1672427333844-57f11b415b7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5naW5nJTIwdm9pY2UlMjB3b21hbiUyMHNhY3JlZCUyMGNlcmVtb255fGVufDF8fHx8MTc4MDk2NTY3M3ww&ixlib=rb-4.1.0&q=80&w=1080";
const GUITAR_IMG = "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxndWl0YXIlMjBtdXNpY2lhbiUyMGVtb3Rpb25hbCUyMHBsYXlpbmd8ZW58MXx8fHwxNzgwOTY1NjY4fDA&ixlib=rb-4.1.0&q=80&w=1080";
const DRUM_IMG = "https://images.unsplash.com/photo-1530917203633-106d4a1a0967?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkcnVtJTIwcGVyY3Vzc2lvbiUyMHRyaWJhbCUyMHJpdHVhbHxlbnwxfHx8fDE3ODA5NjU2NzN8MA&ixlib=rb-4.1.0&q=80&w=1080";
const CAMILO_IMG = "/assets/camilo-donato.jpg";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const programs = [
  {
    icon: <Mic size={28} />,
    tag: "Canto Sagrado",
    title: "Técnica Vocal",
    subtitle: "Despierta tu voz como canal de conexión y sanación",
    body: "Un proceso de 21 sesiones para explorar la voz desde la respiración, la proyección, la intención y el canto sagrado. Integra técnica vocal, alineación energética, expresión emocional, cantos ancestrales e improvisación.",
    ideal: "Personas que quieren cantar con más confianza, liberar su voz y vivir el canto como una práctica espiritual.",
    img: VOCAL_IMG,
    to: "/programas#vocal",
    cta: "Ver Técnica Vocal",
  },
  {
    icon: <Music size={28} />,
    tag: "Guitarra",
    title: "Guitarra Básica e Intermedia",
    subtitle: "Reconoce tu propio sonido a través de la guitarra",
    body: "Una ruta para aprender fundamentos como postura, acordes, escalas, escucha, dinámica y arpegios, integrando composición, improvisación y conexión emocional. La guitarra se aborda como instrumento técnico y medicina musical.",
    ideal: "Personas principiantes o con bases previas que quieren tocar, acompañarse y crear desde una mirada sensible.",
    img: GUITAR_IMG,
    to: "/programas#guitarra",
    cta: "Ver Guitarra",
  },
  {
    icon: <Drum size={28} />,
    tag: "Los Sonidos de la Tierra",
    title: "Percusión Menor",
    subtitle: "Despierta el ritmo ancestral que vive en ti",
    body: "Un viaje por los sonidos primarios, el pulso del corazón y los ritmos de la naturaleza. A través del tambor y la percusión menor se exploran raíces culturales, escucha, celebración, creación colectiva y servicio.",
    ideal: "Personas que quieren reconectar con el cuerpo, la tierra y el ritmo desde una experiencia intuitiva y ancestral.",
    img: DRUM_IMG,
    to: "/programas#percusion",
    cta: "Ver Percusión",
  },
];

const testimonials = [
  {
    quote: "Había tomado clases de técnica vocal tradicionales, pero sentía que me faltaba algo. En Rezonante encontré una forma de conectar con mi voz desde un lugar más profundo, no solo desde la técnica. Cambió por completo mi forma de cantar.",
    author: "Estudiante de Técnica Vocal",
  },
  {
    quote: "Llegué pensando que no tenía ritmo. Con la percusión entendí que el pulso ya estaba en mí, solo necesitaba aprender a escucharlo.",
    author: "Estudiante de Percusión Menor",
  },
  {
    quote: "La guitarra dejó de sentirse como algo difícil o externo. Ahora la vivo como una herramienta para acompañarme, crear y expresar lo que siento.",
    author: "Estudiante de Guitarra",
  },
];

const faqs = [
  { q: "¿Necesito tener experiencia musical previa para entrar a la escuela?", a: "No. Los programas están diseñados para acompañarte paso a paso desde el punto en el que estás. La técnica se introduce de forma gradual, clara y amable, priorizando primero la conexión con la música, el cuerpo y la expresión." },
  { q: "¿Cuánto duran los programas?", a: "Cada programa tiene una estructura de 21 sesiones, con una duración aproximada de 5 meses." },
  { q: "¿Las clases son en línea o presenciales?", a: "Ofrecemos ambas modalidades. Puedes tomar clases de forma virtual desde cualquier lugar o asistir a encuentros presenciales cuando estén disponibles." },
  { q: "¿La música como medicina es una terapia?", a: "No sustituye atención médica, psicológica o terapéutica profesional. En Rezonante entendemos la música como una práctica de bienestar, conciencia y expresión que puede acompañar procesos emocionales y personales." },
  { q: "¿Qué programa es mejor para mí?", a: "Si quieres trabajar tu voz, elige Técnica Vocal. Si quieres reconectar con el cuerpo y el ritmo, elige Percusión Menor. Si quieres aprender un instrumento para acompañarte y crear, elige Guitarra Básica e Intermedia. También puedes escribirnos para ayudarte a elegir la ruta que mejor se adapte a tu momento." },
  { q: "¿Qué es Garra de Oso?", a: "Garra de Oso es un círculo presencial para hombres que desde hace cinco años acompaña procesos de crecimiento, reflexión y servicio. Se reúne dos veces al mes como un espacio de escucha, contención y apoyo mutuo." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className="border-b border-white/10 py-5 cursor-pointer"
      onClick={() => setOpen(!open)}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-white/85 text-base" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0 mt-0.5"
        >
          <ChevronDown size={18} className="text-white/40" />
        </motion.div>
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ overflow: "hidden" }}
      >
        <p className="mt-3 text-white/55 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{a}</p>
      </motion.div>
    </motion.div>
  );
}

export function HomePage() {
  return (
    <main className="bg-[#09091a] min-h-screen text-white overflow-x-hidden">
      {/* Animated orbs */}
      <motion.div
        className="fixed top-[-10vw] right-[-10vw] w-[50vw] h-[50vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(140,82,255,0.12) 0%, transparent 70%)", filter: "blur(40px)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed bottom-[-10vw] left-[-10vw] w-[40vw] h-[40vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(92,223,230,0.08) 0%, transparent 70%)", filter: "blur(40px)" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.img
          src={HERO_IMG}
          alt="Músico tocando guitarra"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(9,9,26,0.6) 0%, rgba(9,9,26,0.85) 60%, #09091a 100%)" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-28 pb-20">
          <motion.p
            className="tracking-[0.4em] uppercase text-xs mb-6 opacity-60"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, color: "#5cdfe6" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Rezonante · Casa de Sonido
          </motion.p>

          <motion.h1
            className="mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.6rem, 6vw, 5rem)", lineHeight: 1.15 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            La música como puente{" "}
            <span style={gradientText}>hacia tu esencia</span>
          </motion.h1>

          <motion.p
            className="text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
          >
            En la Escuela Rezonante la música es más que entretenimiento: es un camino de
            expresión, autoconocimiento y conexión. Te acompañamos a descubrir tu voz,
            tu ritmo y tu forma única de compartir el sonido.
          </motion.p>

          <motion.p
            className="text-white/40 max-w-xl mx-auto mb-12 text-sm leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            Cuando el sonido se pone al servicio del corazón, la práctica musical se convierte en medicina para el alma.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contacto"
                className="block px-8 py-4 rounded-full text-white text-sm tracking-widest uppercase"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Inicia tu viaje sonoro
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/programas"
                className="block px-8 py-4 rounded-full text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.2)", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
              >
                Explora los programas
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-white" />
        </motion.div>
      </section>

      {/* ── MÚSICA COMO MEDICINA ── */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <SlideIn from="left">
          <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#8c52ff" }}>Nuestra visión</p>
          <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.2, color: "#fff" }}>
            Música para recordar{" "}
            <span style={gradientText}>quiénes somos</span>
          </h2>
          <p className="text-white/55 leading-relaxed mb-5 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Para Rezonante, aprender música no es solo desarrollar una habilidad artística. Es abrir un espacio para observarnos, expresar lo que sentimos, fortalecer la confianza y encontrar equilibrio interior a través del sonido.
          </p>
          <p className="text-white/55 leading-relaxed mb-5 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Honramos la dimensión ancestral y espiritual de la música: ese puente entre el corazón, la naturaleza, la comunidad y lo sagrado. Desde ahí, cada clase combina técnica, presencia y sentido.
          </p>
          <p className="leading-relaxed text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 400, fontSize: "1.15rem", ...gradientText }}>
            Que cada nota sea una oración. Que cada canción sea un puente. Que cada sonido nos acerque a nuestra esencia.
          </p>
        </SlideIn>

        <SlideIn from="right" delay={0.15}>
          <div className="relative">
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{ background: "linear-gradient(135deg, rgba(140,82,255,0.3), rgba(92,223,230,0.15))", filter: "blur(30px)", transform: "scale(0.9)" }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <img
              src="/assets/guitarra-medicina-sonora.png"
              alt="Guitarra como puente de conexión y medicina sonora"
              className="relative rounded-2xl w-full h-[400px] object-cover"
              style={{ border: "1px solid rgba(255,255,255,0.08)", objectPosition: "50% 50%" }}
            />
          </div>
        </SlideIn>
      </section>

      {/* ── PROGRAMAS ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Formación</p>
            <h2 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3rem)", color: "#fff" }}>
              Una escuela con raíz,{" "}
              <span style={gradientText}>estructura y sensibilidad</span>
            </h2>
            <p className="text-white/45 max-w-xl mx-auto text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              Cada programa tiene una ruta clara: <strong className="text-white/70">21 clases</strong>, aproximadamente <strong className="text-white/70">5 meses</strong>, en modalidad presencial o virtual.
            </p>
          </FadeUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {programs.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div
                  className="group rounded-2xl overflow-hidden flex flex-col h-full"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                  whileHover={{ y: -6, borderColor: "rgba(140,82,255,0.35)", transition: { duration: 0.3 } }}
                >
                  <div className="relative h-52 overflow-hidden">
                    <motion.img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover opacity-70"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #09091a 0%, transparent 60%)" }} />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs tracking-widest uppercase" style={{ background: "rgba(140,82,255,0.25)", border: "1px solid rgba(140,82,255,0.4)", color: "#c4a0ff", fontFamily: "'Inter', sans-serif" }}>
                      {p.tag}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="mb-3" style={gradientText}>{p.icon}</div>
                    <h3 className="text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.4rem", lineHeight: 1.2 }}>{p.title}</h3>
                    <p className="text-white/50 text-xs mb-4 italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>{p.subtitle}</p>
                    <p className="text-white/45 text-sm leading-relaxed mb-4 flex-1" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{p.body}</p>
                    <div className="text-xs p-3 rounded-lg mb-5" style={{ background: "rgba(92,223,230,0.06)", border: "1px solid rgba(92,223,230,0.15)", fontFamily: "'Inter', sans-serif", color: "rgba(92,223,230,0.7)" }}>
                      <strong>Ideal para:</strong> {p.ideal}
                    </div>
                    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <Link to={p.to} className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {p.cta} <ChevronRight size={14} />
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── SOBRE CAMILO ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScaleIn className="relative order-2 md:order-1">
            <motion.div
              className="absolute -inset-4 rounded-2xl"
              style={{ background: "linear-gradient(135deg, rgba(140,82,255,0.2), rgba(92,223,230,0.1))", filter: "blur(25px)" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <img
              src={CAMILO_IMG}
              alt="Camilo Donato"
              className="relative rounded-2xl w-full h-[420px] sm:h-[480px] object-cover"
              style={{ border: "1px solid rgba(255,255,255,0.08)", objectPosition: "50% 32%" }}
            />
          </ScaleIn>

          <SlideIn from="right" className="order-1 md:order-2">
            <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#8c52ff" }}>Sobre el fundador</p>
            <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.2 }}>
              Camilo Donato:{" "}
              <span style={gradientText}>enseñanza y medicina del sonido</span>
            </h2>
            <p className="text-white/55 leading-relaxed mb-5 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              Nacido en Bogotá, Camilo inició su camino musical a los 11 años. La guitarra, el canto y distintos instrumentos latinoamericanos han sido sus herramientas para explorar la música como expresión, aprendizaje y servicio.
            </p>
            <p className="text-white/55 leading-relaxed mb-8 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              En 2020, durante la pandemia y mientras se encontraba en la selva peruana, nació Escuela Rezonante: una metodología donde la técnica musical y la observación interior caminan juntas.
            </p>
            <div className="p-5 rounded-xl mb-8" style={{ background: "rgba(140,82,255,0.08)", border: "1px solid rgba(140,82,255,0.2)" }}>
              <p className="text-sm leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.15rem", ...gradientText }}>
                "La música es una herramienta de expansión de la conciencia."
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/sobre-camilo"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm tracking-widest uppercase text-white"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                Conoce a Camilo <ChevronRight size={14} />
              </Link>
            </motion.div>
          </SlideIn>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Comunidad</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Historias que <span style={gradientText}>resuenan</span>
            </h2>
          </FadeUp>
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div
                  className="p-6 rounded-2xl flex flex-col gap-4 h-full"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
                  whileHover={{ y: -4, borderColor: "rgba(140,82,255,0.25)", transition: { duration: 0.25 } }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <motion.div key={s} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * s + 0.3 }}>
                        <Star size={12} fill="#8c52ff" className="text-[#8c52ff]" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-white/65 leading-relaxed text-sm flex-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem" }}>"{t.quote}"</p>
                  <p className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(140,82,255,0.7)" }}>— {t.author}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeUp className="text-center mb-14">
            <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#8c52ff" }}>Preguntas frecuentes</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              Todo lo que necesitas <span style={gradientText}>saber</span>
            </h2>
          </FadeUp>
          <FadeIn>
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </FadeIn>
        </div>
      </section>

      {/* ── CTA CIERRE ── */}
      <section className="py-28 px-6 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, rgba(140,82,255,0.18) 0%, rgba(9,9,26,0) 70%)" }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <FadeUp>
            <p className="tracking-[0.3em] uppercase text-xs mb-6" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Da el primer paso</p>
            <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.2rem, 4.5vw, 4rem)", lineHeight: 1.2 }}>
              Tu sonido único{" "}
              <span style={gradientText}>merece ser escuchado</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mb-10 leading-relaxed text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              La música puede despertar creatividad, confianza y esperanza. En Rezonante te acompañamos a cultivarla con estructura, sensibilidad y corazón.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                className="px-8 py-4 rounded-full text-white text-sm tracking-widest uppercase"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link to="/contacto" className="block">Escríbenos ahora</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/programas"
                  className="block px-8 py-4 rounded-full text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors"
                  style={{ border: "1px solid rgba(255,255,255,0.2)", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
                >
                  Explora nuestros programas
                </Link>
              </motion.div>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
}
