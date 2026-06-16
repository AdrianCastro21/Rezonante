import { Link } from "react-router";
import { Instagram, Mail } from "lucide-react";

const gradientText: React.CSSProperties = {
  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        borderColor: "rgba(255,255,255,0.06)",
        background: "rgba(9,9,26,0.95)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <span
            className="text-xl tracking-[0.15em] uppercase block mb-1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
              ...gradientText,
            }}
          >
            Rezonante
          </span>
          <span
            className="text-[11px] tracking-[0.3em] uppercase text-white/30 block mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Casa de Sonido
          </span>
          <p
            className="text-white/35 text-sm leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            La música como práctica de presencia, escucha y transformación.
          </p>
        </div>

        {/* Nav */}
        <div>
          <p
            className="text-xs tracking-widest uppercase text-white/30 mb-5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Navegación
          </p>
          <ul className="flex flex-col gap-3">
            {[
              { to: "/", label: "Inicio" },
              { to: "/programas", label: "Programas" },
              { to: "/sobre-camilo", label: "Sobre Camilo" },
              { to: "/contacto", label: "Contacto" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-white/40 hover:text-white/70 text-sm transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p
            className="text-xs tracking-widest uppercase text-white/30 mb-5"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Contacto
          </p>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:hola@resonante.co"
              className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-sm"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              <Mail size={15} />
              hola@resonante.co
            </a>
            <a
              href="https://instagram.com/resonante.sonido"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-sm"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
            >
              <Instagram size={15} />
              @resonante.sonido
            </a>
          </div>
        </div>
      </div>

      <div
        className="border-t py-5 px-6 text-center"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <p
          className="text-white/20 text-xs"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
        >
          © {new Date().getFullYear()} Rezonante: Casa de Sonido — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
