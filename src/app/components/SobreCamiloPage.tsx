import { Link } from "react-router";
import { ChevronRight, Headphones, HeartHandshake, Youtube } from "lucide-react";
import { motion } from "motion/react";
import { FadeUp, SlideIn, ScaleIn } from "./Animate";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const CAMILO_IMG = "/assets/camilo-donato.jpg";
const CAMILO2_IMG = "/assets/camilo-donato.jpg";
const PODCAST_IMG = "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080";

const trajectory = [
  {
    title: "Primeros caminos musicales",
    desc: "A los 11 años inició sus estudios musicales y participó en agrupaciones de rock en español y música andina.",
  },
  {
    title: "Bandas y gestión cultural",
    desc: "A los 15 fundó su primera banda, que evolucionó hacia el hardcore experimental. También colaboró en proyectos de blues, jazz fusión y músicas tradicionales colombianas.",
  },
  {
    title: "Viaje por Latinoamérica",
    desc: "Su búsqueda lo llevó a recorrer distintos territorios para encontrarse con las raíces culturales y espirituales de la música.",
  },
  {
    title: "Creación y medicina del sonido",
    desc: "Hoy dirige Escuela Rezonante, produce el podcast Los Músicos del Taita Dios y trabaja en Rezos, su primer álbum discográfico.",
  },
];

const podcastLinks = {
  youtube: "https://www.youtube.com/results?search_query=Los+M%C3%BAsicos+del+Taita+Dios",
  spotify: "https://open.spotify.com/search/Los%20M%C3%BAsicos%20del%20Taita%20Dios",
  support: "mailto:hola@resonante.co?subject=Quiero%20apoyar%20Los%20M%C3%BAsicos%20del%20Taita%20Dios",
};

export function SobreCamiloPage() {
  return (
    <main className="bg-[#09091a] min-h-screen text-white overflow-x-hidden pt-24">
      <motion.div
        className="fixed top-0 left-0 w-[45vw] h-[45vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(92,223,230,0.07) 0%, transparent 70%)", filter: "blur(50px)" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-16 items-center">
        <SlideIn from="left">
          <p className="tracking-[0.3em] uppercase text-xs mb-5" style={{ fontFamily: "'Inter', sans-serif", color: "#8c52ff" }}>Sobre el fundador</p>
          <h1 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1.1 }}>
            Camilo Donato:{" "}
            <span style={gradientText}>música, enseñanza y medicina del sonido</span>
          </h1>
          <p className="text-white/55 leading-relaxed mb-5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "1rem" }}>
            Camilo Donato nació en Bogotá, Colombia, y creció rodeado por la riqueza musical de los Andes y Latinoamérica. Desde niño exploró géneros como salsa, reggae, jazz, blues, rock y músicas tradicionales, siempre con curiosidad por las raíces del sonido.
          </p>
          <p className="text-white/55 leading-relaxed mb-5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "1rem" }}>
            Es músico desde los 11 años. Encontró en la guitarra su instrumento principal y en el canto una forma auténtica de expresión, integrando también instrumentos como bajo, charango, cuatro, jarana, percusiones menores, vientos y armónica.
          </p>
          <p className="text-white/55 leading-relaxed mb-8" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "1rem" }}>
            En 2020, durante la pandemia y mientras se encontraba en la selva peruana, nació Escuela Rezonante. Desde entonces, Camilo comparte una metodología donde la técnica musical se une con la observación interior para que cada persona descubra su voz, su sonido y su manera de expresarse.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm tracking-widest uppercase text-white"
              style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              Conectar con Camilo <ChevronRight size={14} />
            </Link>
          </motion.div>
        </SlideIn>

        <ScaleIn delay={0.15}>
          <div className="relative">
            <motion.div
              className="absolute -inset-6 rounded-2xl"
              style={{ background: "linear-gradient(135deg, rgba(140,82,255,0.25), rgba(92,223,230,0.12))", filter: "blur(30px)" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <img
              src={CAMILO_IMG}
              alt="Camilo Donato"
              className="relative rounded-2xl w-full h-[420px] sm:h-[520px] object-cover"
              style={{ border: "1px solid rgba(255,255,255,0.08)", objectPosition: "50% 32%" }}
            />
          </div>
        </ScaleIn>
      </section>

      {/* Quote */}
      <section className="py-20 px-6 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, rgba(140,82,255,0.15) 0%, transparent 65%)" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <FadeUp className="relative max-w-3xl mx-auto text-center">
          <motion.div
            className="text-7xl mb-4 leading-none"
            style={{ fontFamily: "'Cormorant Garamond', serif", ...gradientText, opacity: 0.4 }}
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            "
          </motion.div>
          <blockquote className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1.6rem, 3vw, 2.5rem)", lineHeight: 1.3, color: "rgba(255,255,255,0.85)" }}>
            La música es una herramienta de expansión de la conciencia; el sonido, una medicina para recuperar equilibrio y conexión.
          </blockquote>
          <p className="tracking-widest uppercase text-xs" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(140,82,255,0.7)" }}>— Camilo Donato</p>
        </FadeUp>
      </section>

      {/* Trayectoria */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <FadeUp className="mb-20">
          <div className="max-w-3xl mb-10">
            <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Trayectoria</p>
            <h2 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", lineHeight: 1.2 }}>
              Un camino entre escena, viaje{" "}
              <span style={gradientText}>y medicina del sonido</span>
            </h2>
            <p className="text-white/55 leading-relaxed text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              La historia musical de Camilo reúne formación, bandas, gestión cultural, investigación de raíces latinoamericanas y una búsqueda constante por poner el sonido al servicio de la transformación humana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {trajectory.map((item, i) => (
              <motion.div
                key={item.title}
                className="p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <p className="text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "'Inter', sans-serif", color: "rgba(92,223,230,0.75)" }}>
                  0{i + 1}
                </p>
                <h3 className="text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.35rem" }}>
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* Podcast */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <SlideIn from="left">
            <div className="inline-block px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-5" style={{ background: "rgba(140,82,255,0.1)", border: "1px solid rgba(140,82,255,0.25)", color: "#c4a0ff", fontFamily: "'Inter', sans-serif" }}>
              Podcast
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", lineHeight: 1.2 }}>
              Los Músicos del Taita Dios
            </h2>
            <p className="text-white/55 leading-relaxed mb-5 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              Un espacio de encuentro, entrevistas y sanación dedicado a la música consciente. Dirigido por Ailén Chirinos desde Miami y Camilo Donato desde Ciudad Juárez, el podcast busca dar una plataforma seria y profesional al mundo holístico.
            </p>
            <p className="text-white/55 leading-relaxed mb-6 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              A través de una red de más de 40 artistas y músicos medicina internacionales, comparte historias, canciones y saberes que rescatan raíces ancestrales y conectan a una tribu global.
            </p>
            <p className="text-white/45 leading-relaxed mb-6 text-xs" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              Disponible en YouTube y Spotify, con transmisiones en vivo por YouTube, Facebook e Instagram, y presencia en radios aliadas como Radio Chacaruna y Radio Consciente.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <motion.a
                href={podcastLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white text-xs tracking-widest uppercase"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Youtube size={15} />
                Ver episodios
              </motion.a>
              <motion.a
                href={podcastLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white/75 hover:text-white text-xs tracking-widest uppercase"
                style={{ border: "1px solid rgba(255,255,255,0.18)", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Headphones size={15} />
                Escuchar
              </motion.a>
            </div>

            <div className="p-5 rounded-2xl" style={{ background: "rgba(92,223,230,0.06)", border: "1px solid rgba(92,223,230,0.15)" }}>
              <h3 className="text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "1.25rem" }}>
                Sostengamos el tejido juntos
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
                Si este proyecto ha traído medicina a tu vida, puedes escribirnos para apoyar su producción y ayudar a que este espacio siga creciendo.
              </p>
              <a
                href={podcastLinks.support}
                className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <HeartHandshake size={15} />
                Apoya este proyecto
              </a>
            </div>
          </SlideIn>

          <ScaleIn delay={0.1}>
            <div className="relative">
              <motion.div
                className="absolute -inset-4 rounded-2xl"
                style={{ background: "radial-gradient(circle, rgba(140,82,255,0.18), transparent 70%)", filter: "blur(22px)" }}
                animate={{ opacity: [0.45, 0.95, 0.45] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img
                  src={PODCAST_IMG}
                  alt="Micrófono de podcast"
                  className="w-full h-[360px] object-cover"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>
          </ScaleIn>
        </div>

        {/* Garra de Oso */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-24">
          <ScaleIn>
            <div className="relative">
              <motion.div
                className="absolute -inset-4 rounded-2xl"
                style={{ background: "radial-gradient(circle, rgba(92,223,230,0.15), transparent 70%)", filter: "blur(20px)" }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img
                  src={CAMILO2_IMG}
                  alt="Camilo Donato"
                  className="w-full h-[320px] sm:h-[360px] object-cover"
                  style={{ border: "1px solid rgba(255,255,255,0.07)", objectPosition: "50% 32%" }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>
          </ScaleIn>

          <SlideIn from="right" delay={0.1}>
            <div className="inline-block px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-5" style={{ background: "rgba(92,223,230,0.1)", border: "1px solid rgba(92,223,230,0.25)", color: "#5cdfe6", fontFamily: "'Inter', sans-serif" }}>
              Círculo presencial
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", lineHeight: 1.2 }}>Garra de Oso</h2>
            <p className="text-white/55 leading-relaxed mb-5 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              Garra de Oso es un círculo presencial para hombres que desde hace cinco años acompaña procesos de crecimiento, reflexión y servicio. Se reúne dos veces al mes como un espacio de escucha, contención y apoyo mutuo.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem", ...gradientText }}>
              Un lugar para expresarse, escucharse y caminar acompañado desde una mirada más consciente.
            </p>
            <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
              <Link to="/contacto" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
                Quiero saber más <ChevronRight size={14} />
              </Link>
            </motion.div>
          </SlideIn>
        </div>
      </section>

      {/* CTA */}
      <FadeUp>
        <section className="py-20 px-6 text-center" style={{ background: "rgba(140,82,255,0.05)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <h3 className="mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
            ¿Listo para iniciar tu camino?
          </h3>
          <p className="text-white/50 max-w-md mx-auto mb-8 text-sm" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Escríbenos y con gusto te orientamos hacia el programa que mejor se adapte a tu momento.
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
