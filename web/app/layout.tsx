import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Providers } from "@/components/Movimiento";
import { SERVICIOS } from "@/lib/servicios";
import { COMUNAS, EMAIL, REDES, SITE_URL, WHATSAPP_VISIBLE } from "@/lib/site";
import "./globals.css";

const tit = Space_Grotesk({ variable: "--font-tit", subsets: ["latin"], weight: ["500", "600", "700"] });
const txt = Inter({ variable: "--font-txt", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Páginas web y tiendas online en Concepción | PuduSoluciones",
    template: "%s | PuduSoluciones",
  },
  description:
    "Páginas web, tiendas online con Webpay y Mercado Pago, y bots de WhatsApp con IA para pymes. Desde Concepción para todo Chile. Agenda una videollamada gratis.",
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "PuduSoluciones",
    images: "/img/og.jpg",
  },
  twitter: { card: "summary_large_image" },
};

// Sin JavaScript las secciones animadas quedarían con opacity:0: este estilo las muestra igual.
const sinJs = `[style*="opacity:0"]{opacity:1!important;transform:none!important}`;

export const viewport: Viewport = { themeColor: "#1B4332" };

const negocio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#negocio`,
  name: "Pudú Soluciones",
  alternateName: ["PuduSoluciones", "Pudu Soluciones"],
  description:
    "Emprendimiento de Concepción, Chile, que crea páginas web, tiendas online con Webpay y Mercado Pago, bots de WhatsApp con IA y marketing digital para pymes.",
  slogan: "Tech con carácter",
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  email: EMAIL,
  telephone: WHATSAPP_VISIBLE,
  image: `${SITE_URL}/img/og.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Concepción", addressRegion: "Biobío", addressCountry: "CL" },
  areaServed: [...COMUNAS.map((c) => ({ "@type": "City", name: c })), { "@type": "Country", name: "Chile" }],
  sameAs: Object.values(REDES),
  knowsAbout: ["Diseño web", "Desarrollo web", "Tiendas online", "Webpay", "Mercado Pago", "Bots de WhatsApp", "Inteligencia artificial", "SEO local", "Marketing digital"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios",
    itemListElement: SERVICIOS.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.nombre, description: s.resumen, url: `${SITE_URL}/servicios/${s.slug}/` },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${tit.variable} ${txt.variable}`}>
      <head>
        <noscript><style>{sinJs}</style></noscript>
      </head>
      <body>
        <a href="#contenido" className="saltar">Saltar al contenido</a>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }} />
      </body>
    </html>
  );
}
