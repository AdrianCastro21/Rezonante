import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { to: "/", label: "Inicio" },
  { to: "/programas", label: "Programas" },
  { to: "/sobre-camilo", label: "Sobre Camilo" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: scrolled ? "rgba(9,9,26,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "background 0.4s, backdrop-filter 0.4s, border-color 0.4s",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-none">
          <span
            className="text-xl tracking-[0.15em] uppercase"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
              background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Rezonante
          </span>
          <span
            className="text-[10px] tracking-[0.3em] uppercase text-white/40"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Casa de Sonido
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => {
            const active = location.pathname === link.to;
            return (
              <motion.li
                key={link.to}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              >
                <Link
                  to={link.to}
                  className="relative flex flex-col items-center"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.8rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: active ? "#fff" : "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                >
                  <motion.span whileHover={{ color: "rgba(255,255,255,0.85)" }}>
                    {link.label}
                  </motion.span>
                  {active && (
                    <motion.div
                      layoutId="nav-underline"
                      className="h-px mt-1 w-full"
                      style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.li>
            );
          })}
          <motion.li
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contacto"
                className="block px-5 py-2 rounded-full text-sm text-white tracking-widest uppercase"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  background: "linear-gradient(90deg, #8c52ff, #5cdfe6)",
                  letterSpacing: "0.1em",
                }}
              >
                Inscríbete
              </Link>
            </motion.div>
          </motion.li>
        </ul>

        {/* Mobile toggle */}
        <motion.button
          className="md:hidden text-white/70 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Menu size={22} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden border-t px-6 py-6 flex flex-col gap-5"
            style={{ background: "rgba(9,9,26,0.96)", backdropFilter: "blur(16px)", borderColor: "rgba(255,255,255,0.05)" }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.3 }}
              >
                <Link
                  to={link.to}
                  className="block text-white/70 hover:text-white text-sm tracking-widest uppercase transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.3 }}
            >
              <Link
                to="/contacto"
                className="block mt-2 px-5 py-3 rounded-full text-sm text-white text-center tracking-widest uppercase"
                style={{ background: "linear-gradient(90deg, #8c52ff, #5cdfe6)", fontFamily: "'Inter', sans-serif" }}
              >
                Inscríbete
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
