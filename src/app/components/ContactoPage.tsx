import { useState } from "react";
import { Instagram, Mail, Send } from "lucide-react";
import { motion } from "motion/react";
import { FadeUp, StaggerContainer, StaggerItem, SlideIn } from "./Animate";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const programOptions = [
  "Técnica Vocal — Canto Sagrado",
  "Guitarra Básica e Intermedia",
  "Percusión Menor — Los Sonidos de la Tierra",
  "Garra de Oso",
  "No sé aún, necesito orientación",
];

const channels = [
  { icon: <Mail size={20} />, label: "Correo", value: "hola@resonante.co", sub: "Inscripciones y consultas detalladas", href: "mailto:hola@resonante.co", color: "#5cdfe6" },
  { icon: <Instagram size={20} />, label: "Instagram", value: "@resonante.sonido", sub: "Comunidad, eventos y contenido", href: "https://instagram.com/resonante.sonido", color: "#c084fc" },
];

export function ContactoPage() {
  const [form, setForm] = useState({ name: "", email: "", program: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const subject = encodeURIComponent("Consulta desde resonante.co");
    const body = encodeURIComponent(
      [
        `Nombre: ${form.name}`,
        `Correo: ${form.email}`,
        `Programa de interés: ${form.program || "No especificado"}`,
        "",
        "Mensaje:",
        form.message || "Quiero recibir más información.",
      ].join("\n")
    );

    window.location.href = `mailto:hola@resonante.co?subject=${subject}&body=${body}`;
  }

  function inputStyle(name: string): React.CSSProperties {
    return {
      background: "rgba(255,255,255,0.07)",
      border: `1px solid ${focused === name ? "rgba(140,82,255,0.65)" : "rgba(255,255,255,0.16)"}`,
      borderRadius: "0.75rem",
      color: "#fff",
      fontFamily: "'Inter', sans-serif",
      fontWeight: 300,
      fontSize: "0.875rem",
      width: "100%",
      padding: "0.875rem 1rem",
      outline: "none",
      transition: "border-color 0.25s",
    };
  }

  return (
    <main className="bg-[#09091a] min-h-screen text-white overflow-x-hidden pt-24">
      <motion.div
        className="fixed top-0 right-0 w-[40vw] h-[40vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(140,82,255,0.1) 0%, transparent 70%)", filter: "blur(50px)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Header */}
      <section className="max-w-4xl mx-auto px-6 py-14 text-center">
        <FadeUp>
          <p className="tracking-[0.3em] uppercase text-xs mb-4" style={{ fontFamily: "'Inter', sans-serif", color: "#5cdfe6" }}>Contacto</p>
          <h1 className="mb-5" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1.1 }}>
            Inicia tu <span style={gradientText}>viaje sonoro</span>
          </h1>
          <p className="text-white/65 max-w-xl mx-auto text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
            Cuéntanos dónde estás y qué buscas. Con gusto te ayudamos a encontrar el programa que mejor se adapte a tu momento.
          </p>
        </FadeUp>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-28 grid md:grid-cols-2 gap-14 items-start">
        {/* Channels */}
        <SlideIn from="left">
          <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.8rem", color: "#fff" }}>
            Encuéntranos aquí
          </h2>
          <StaggerContainer className="flex flex-col gap-4">
            {channels.map((c, i) => (
              <StaggerItem key={i}>
                <motion.a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-5 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", textDecoration: "none" }}
                  whileHover={{ x: 6, borderColor: `${c.color}40`, transition: { duration: 0.2 } }}
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}20`, color: c.color }}>
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-0.5" style={{ fontFamily: "'Inter', sans-serif", color: c.color }}>{c.label}</p>
                    <p className="text-white/90 text-sm mb-0.5" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>{c.value}</p>
                    <p className="text-white/50 text-xs" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>{c.sub}</p>
                  </div>
                </motion.a>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <motion.a
            href="mailto:hola@resonante.co?subject=Quiero%20informaci%C3%B3n%20sobre%20Rezonante"
            className="mt-6 flex items-center justify-center gap-3 py-4 rounded-2xl text-white text-sm tracking-widest uppercase"
            style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500, textDecoration: "none", display: "flex" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={18} />
            Escríbenos por correo ahora
          </motion.a>

          <motion.div
            className="mt-4 p-5 rounded-2xl"
            style={{ background: "rgba(140,82,255,0.06)", border: "1px solid rgba(140,82,255,0.15)" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <p className="text-sm leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1.1rem", ...gradientText }}>
              "El ritmo, la fuerza y la magia siempre han estado ahí, esperando un espacio seguro para expresarse."
            </p>
          </motion.div>
        </SlideIn>

        {/* Form */}
        <SlideIn from="right" delay={0.1}>
          <motion.div
            className="p-8 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <h2 className="mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.8rem" }}>Cuéntanos sobre ti</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: "name", label: "Nombre", type: "text", placeholder: "Tu nombre" },
                  { name: "email", label: "Correo", type: "email", placeholder: "tu@correo.com" },
                ].map((f) => (
                  <div key={f.name} className="flex flex-col gap-2">
                    <label className="text-xs tracking-widest uppercase text-white/55" style={{ fontFamily: "'Inter', sans-serif" }}>{f.label}</label>
                    <input
                      name={f.name}
                      type={f.type}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      onFocus={() => setFocused(f.name)}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder={f.placeholder}
                      style={inputStyle(f.name)}
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-white/55" style={{ fontFamily: "'Inter', sans-serif" }}>Programa de interés</label>
                <select
                  name="program"
                  value={form.program}
                  onChange={handleChange}
                  onFocus={() => setFocused("program")}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("program"), appearance: "none" }}
                >
                  <option value="" style={{ background: "#09091a" }}>Selecciona un programa...</option>
                  {programOptions.map((o, i) => (
                    <option key={i} value={o} style={{ background: "#09091a" }}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-white/55" style={{ fontFamily: "'Inter', sans-serif" }}>Mensaje</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  rows={4}
                  placeholder="Cuéntanos dónde estás y qué estás buscando..."
                  style={{ ...inputStyle("message"), resize: "none" }}
                />
              </div>

              <motion.button
                type="submit"
                className="flex items-center justify-center gap-3 py-4 rounded-xl text-white text-sm tracking-widest uppercase mt-1"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif", fontWeight: 500, border: "none", cursor: "pointer" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Send size={16} />
                Preparar correo
              </motion.button>

              <p className="text-center text-white/45 text-xs" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
                Se abrirá tu cliente de correo con el mensaje listo para enviar.
              </p>
            </form>
          </motion.div>
        </SlideIn>
      </section>
    </main>
  );
}
