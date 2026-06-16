import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://resonante.co";
const SITE_NAME = "Rezonante: Casa de Sonido";
const DEFAULT_IMAGE = `${SITE_URL}/assets/camilo-donato.jpg`;

type SeoConfig = {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd: Record<string, unknown>[];
};

const baseOrganization = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Escuela Rezonante",
  url: SITE_URL,
  logo: DEFAULT_IMAGE,
  image: DEFAULT_IMAGE,
  email: "hola@resonante.co",
  sameAs: ["https://instagram.com/resonante.sonido"],
  description:
    "Escuela de música como medicina con programas de técnica vocal, guitarra y percusión desde una mirada sensible, estructurada y espiritual.",
};

const camiloPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/sobre-camilo#camilo-donato`,
  name: "Camilo Donato",
  url: `${SITE_URL}/sobre-camilo`,
  image: DEFAULT_IMAGE,
  jobTitle: "Músico, docente y fundador de Escuela Rezonante",
  worksFor: { "@id": `${SITE_URL}/#organization` },
  description:
    "Músico nacido en Bogotá, fundador de Escuela Rezonante y creador de una metodología que integra técnica musical, expresión y medicina del sonido.",
};

const courseList = [
  {
    name: "Técnica Vocal",
    description:
      "Programa de técnica vocal para explorar la voz desde la respiración, la proyección, la intención y el canto como práctica de conexión.",
  },
  {
    name: "Guitarra Básica e Intermedia",
    description:
      "Formación en guitarra para aprender bases técnicas, acompañamiento, escucha, improvisación y creación musical.",
  },
  {
    name: "Percusión Menor",
    description:
      "Programa de percusión menor para reconectar con el ritmo, el cuerpo y los sonidos de la tierra.",
  },
].map((course) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  provider: { "@id": `${SITE_URL}/#organization` },
  url: `${SITE_URL}/programas`,
  ...course,
}));

const pages: Record<string, SeoConfig> = {
  "/": {
    title: "Rezonante | Escuela de música como medicina",
    description:
      "Escuela de música como medicina para reconectar con tu voz, tu ritmo y tu forma auténtica de expresarte a través de técnica vocal, guitarra y percusión.",
    path: "/",
    jsonLd: [
      baseOrganization,
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "es",
      },
    ],
  },
  "/programas": {
    title: "Clases de técnica vocal, guitarra y percusión | Rezonante",
    description:
      "Conoce los programas de Rezonante: técnica vocal, guitarra básica e intermedia y percusión menor en modalidad presencial o virtual.",
    path: "/programas",
    jsonLd: [baseOrganization, ...courseList],
  },
  "/sobre-camilo": {
    title: "Camilo Donato | Música, enseñanza y medicina del sonido",
    description:
      "Conoce la trayectoria de Camilo Donato, fundador de Escuela Rezonante, su visión de la música como medicina, Garra de Oso y el podcast Los Músicos del Taita Dios.",
    path: "/sobre-camilo",
    jsonLd: [baseOrganization, camiloPerson],
  },
  "/contacto": {
    title: "Contacto | Rezonante Casa de Sonido",
    description:
      "Escríbenos para conocer los programas de técnica vocal, guitarra y percusión, resolver tus dudas o iniciar tu camino musical en Rezonante.",
    path: "/contacto",
    jsonLd: [baseOrganization],
  },
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;

  if (!element) {
    element = selector.startsWith("link")
      ? document.createElement("link")
      : document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

export function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const config = pages[pathname] ?? pages["/"];
    const canonical = `${SITE_URL}${config.path === "/" ? "" : config.path}`;
    const image = config.image ?? DEFAULT_IMAGE;

    document.documentElement.lang = "es";
    document.title = config.title;

    upsertMeta('meta[name="description"]', { name: "description", content: config.description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: "index, follow" });
    upsertMeta('link[rel="canonical"]', { rel: "canonical", href: canonical });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "es_MX" });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SITE_NAME });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: config.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: config.description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: image });
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: config.title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: config.description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: image });

    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((script) => script.remove());
    config.jsonLd.forEach((jsonLd) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoJsonld = "true";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    });
  }, [pathname]);

  return null;
}
