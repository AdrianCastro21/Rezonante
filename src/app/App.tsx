import { useLayoutEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { ProgramasPage } from "./components/ProgramasPage";
import { SobreCamiloPage } from "./components/SobreCamiloPage";
import { ContactoPage } from "./components/ContactoPage";
import { SEO } from "./components/SEO";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const id = window.decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ block: "start" });
          window.scrollBy({ top: -88, left: 0, behavior: "auto" });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <SEO />
      <ScrollToTop />
      <div
        className="min-h-screen flex flex-col"
        style={{ background: "#09091a", fontFamily: "'Inter', sans-serif" }}
      >
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/programas" element={<ProgramasPage />} />
            <Route path="/sobre-camilo" element={<SobreCamiloPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
