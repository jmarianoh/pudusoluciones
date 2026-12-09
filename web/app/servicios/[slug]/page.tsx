import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChatDemo from "@/components/ChatDemo";
import { Flecha } from "@/components/Iconos";
import { Reveal } from "@/components/Movimiento";
import { CtaFinal, Garantias } from "@/components/Secciones";
import { SERVICIOS, getServicio } from "@/lib/servicios";
import { COMUNAS, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const s = getServicio((await params).slug);
  if (!s) return {};
  return {
    title: `${s.nombre} en Concepción y todo Chile`,
    description: `${s.resumen} ${s.para}. Agenda una videollamada gratis.`,
    alternates: { canonical: `/servicios/${s.slug}/` },
  };
}

export default async function Servicio({ params }: PageProps<"/servicios/[slug]">) {
  const s = getServicio((await params).slug);
  if (!s) notFound();
  const contacto = `/contacto?interes=${encodeURIComponent(s.interes)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.nombre,
    description: s.intro,
    url: `${SITE_URL}/servicios/${s.slug}/`,
    provider: { "@id": `${SITE_URL}/#negocio` },
    areaServed: [...COMUNAS, "Chile"],
    audience: { "@type": "BusinessAudience", name: "Pymes y emprendedores" },
  };

  return (
    <>
      <section className={`page-hero${s.violeta ? " violeta" : ""}`}>
        <div className="wrap">
          <div className="entra">
            <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link> / <Link href="/#servicios">Servicios</Link> / <span>{s.nombre}</span></nav>
            <h1>{s.nombre}</h1>
            <p className="lead">{s.intro}</p>
            <div className="hero-ctas">
              <Link href={contacto} className={`btn ${s.violeta ? "btn-ia" : "btn-primary"}`}>Agenda una videollamada gratis <Flecha /></Link>
            </div>
            <p className="cta-meta">20 minutos · sin costo · sin compromiso</p>
          </div>
        </div>
        <img className="deco" src="/img/pudu-grande.webp" alt="" width={134} height={160} />
      </section>

      <section className="sec" style={{ background: "var(--noche)" }}>
        <div className="wrap detalle-grid">
          <Reveal>
            <h2>¿Es para ti?</h2>
            <ul className="ideal">{s.ideal.map((x) => <li key={x}>{x}</li>)}</ul>
          </Reveal>
          <Reveal i={1}>
            <h2>Qué incluye</h2>
            <ul className={`check${s.violeta ? " violeta" : ""}`} style={{ fontSize: "1rem", gap: 14 }}>
              {s.incluye.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {s.slug === "bots-whatsapp-ia" && (
        <section className="sec ia">
          <div className="wrap ia-grid">
            <Reveal>
              <h2 className="h2">Así se ve <em>en la práctica</em>.</h2>
              <p style={{ color: "var(--texto-claro)", fontSize: "1.08rem" }}>
                Una clienta escribe a las 23:41. El bot responde con tus precios, cotiza el despacho y envía el link de pago. Tú te enteras en la mañana con la venta hecha.
              </p>
            </Reveal>
            <ChatDemo />
          </div>
        </section>
      )}

      <Garantias suelta />

      <section className="sec" style={{ background: "var(--bosque-2)", paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <h2 className="h2" style={{ fontSize: "1.5rem" }}>Otros servicios</h2>
            <div className="otros">
              {SERVICIOS.filter((o) => o.slug !== s.slug).map((o) => (
                <Link key={o.slug} href={`/servicios/${o.slug}`} className="chip">{o.nombre}</Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaFinal titulo={`¿Conversamos sobre tu ${s.nombre.toLowerCase()}?`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
