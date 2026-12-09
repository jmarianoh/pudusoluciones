import Link from "next/link";
import { FAQ } from "@/lib/faq";
import { COMUNAS, EMAIL, WHATSAPP_VISIBLE, waLink } from "@/lib/site";
import ContactForm from "./ContactForm";
import { Burbuja, Calendario, Correo, Documento, Flecha, Lapiz, Pin, Tarjeta } from "./Iconos";
import { Reveal } from "./Movimiento";

const GARANTIAS = [
  { icono: <Calendario />, t: "Fecha garantizada", d: "Si tu web no está lista en la fecha que acordamos, te devolvemos el 100% de lo pagado.", nota: "La fecha queda por escrito en tu propuesta." },
  { icono: <Lapiz />, t: "No necesitas tener nada listo", d: "Sin textos ni fotos no hay problema: los creamos nosotros a partir de una conversación contigo." },
  { icono: <Tarjeta />, t: "Hasta 3 cuotas sin interés", d: "Para que tener una buena web no signifique descapitalizar tu negocio." },
  { icono: <Documento />, t: "Sirve para Sercotec y FOSIS", d: "Te entregamos una cotización formal para que postules tu web a fondos concursables." },
];

export function Garantias({ suelta = false }: { suelta?: boolean }) {
  return (
    <section className={`garantias${suelta ? " suelta" : ""}`} aria-label="Garantías">
      <div className="wrap">
        <Reveal className="garantias-grid">
          {GARANTIAS.map((g) => (
            <div className="garantia" key={g.t}>
              {g.icono}
              <h3>{g.t}</h3>
              <p>{g.d}</p>
              {g.nota && <small>{g.nota}</small>}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="sec faq" id="faq">
      <div className="wrap">
        <Reveal className="sec-head"><h2>Preguntas frecuentes</h2></Reveal>
        <Reveal className="faq-list">
          {FAQ.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

export function Contacto() {
  return (
    <section className="sec contacto" id="contacto">
      <div className="wrap">
        <Reveal className="contacto-box">
          <div>
            <h2>Agenda una videollamada de 20 minutos.</h2>
            <p style={{ color: "var(--texto-claro)" }}>Cuéntanos de tu negocio y coordinamos el horario que te acomode. Es gratis y sin compromiso.</p>
            <div className="contacto-info">
              <a href={waLink()} target="_blank" rel="noopener"><Burbuja />{WHATSAPP_VISIBLE}</a>
              <a href={`mailto:${EMAIL}`}><Correo />{EMAIL}</a>
              <span><Pin />Concepción, Región del Biobío</span>
            </div>
            <p className="comunas">{COMUNAS.join(" · ")} · todo Chile online</p>
          </div>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function CtaFinal({ titulo = "¿Conversamos sobre tu negocio?", texto = "20 minutos por videollamada, gratis y sin compromiso." }) {
  return (
    <section className="sec cta-final">
      <Reveal className="wrap">
        <h2>{titulo}</h2>
        <p>{texto}</p>
        <div className="hero-ctas">
          <Link href="/contacto" className="btn btn-primary">Agenda una videollamada <Flecha /></Link>
          <a href={waLink()} className="btn btn-ghost" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
        </div>
      </Reveal>
    </section>
  );
}
