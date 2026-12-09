import type { Metadata } from "next";
import Link from "next/link";
import ChatDemo from "@/components/ChatDemo";
import Hero from "@/components/Hero";
import { Flecha } from "@/components/Iconos";
import { Reveal } from "@/components/Movimiento";
import Pasos from "@/components/Pasos";
import { Contacto, Faq, Garantias } from "@/components/Secciones";
import { getServicio } from "@/lib/servicios";

const PERFILES = [
  { t: "Vendes por Instagram y WhatsApp", dolor: "Respondes “¿precio?” treinta veces al día, pierdes pedidos de noche y llevas el stock en la cabeza.", sol: "Catálogo online con carro y pago con Webpay, más un bot que responde las preguntas de siempre." },
  { t: "Tu pyme no tiene web, o tiene una del 2015", dolor: "Te buscan en Google y aparece la competencia. Y si apareces tú, la página no se ve bien en el celular.", sol: "Un sitio rápido, pensado para el celular, que aparece en Google y en Maps cuando buscan tu rubro en tu comuna." },
  { t: "Agendas horas a mano", dolor: "Peluquería, consulta, taller o clases: entre llamadas, mensajes y el cuaderno, las horas se cruzan y la gente no llega.", sol: "Reservas online con recordatorio automático por WhatsApp el día anterior." },
  { t: "Se te va el día en tareas repetitivas", dolor: "Copiar datos de formularios a una planilla, armar cotizaciones, avisar a cada cliente que su pedido salió.", sol: "Automatizaciones que hacen ese trabajo solas mientras tú atiendes tu negocio.", violeta: true },
];

const MARKETING = [
  { t: "Google y Maps", d: "Posicionamiento en Google y tu ficha de Google Business optimizada.", ej: "“taller mecánico en San Pedro de la Paz”" },
  { t: "Campañas en Meta y Google", d: "Anuncios pensados para conseguir mensajes y ventas, no solo “me gusta”." },
  { t: "Redes sociales", d: "Una línea de contenido con identidad propia, que se note que eres tú." },
  { t: "Medición", d: "Sabrás cuántas personas te visitan, de dónde vienen y cuántas te escriben." },
  { t: "Que te recomiende la IA", d: "Cada vez más clientes le preguntan a ChatGPT o Gemini en vez de a Google. Ordenamos la información de tu negocio para que tengas más opciones de aparecer en esas respuestas.", ej: "“¿qué pastelería me recomiendas en Talcahuano?”" },
  { t: "Textos, fotos y videos", d: "¿No tienes contenido? Lo creamos nosotros, con redacción profesional e imágenes generadas con IA a partir de tu marca." },
];

const PLANES = [
  { t: "Básico", d: "Para landings y sitios de una página.", items: ["Hosting, SSL y dominio configurado", "Respaldos periódicos", "Monitoreo de disponibilidad", "Soporte por correo"] },
  { t: "Estándar", d: "Para sitios corporativos, blogs y tiendas pequeñas.", items: ["Todo lo del plan Básico", "Actualizaciones de seguridad", "Respaldo diario", "Soporte por WhatsApp", "1 cambio menor al mes"] },
  { t: "Premium", d: "Para tiendas online, plataformas y bots.", items: ["Todo lo del plan Estándar", "Soporte prioritario", "Hasta 3 cambios menores al mes", "Monitoreo de rendimiento", "Reunión mensual de seguimiento"] },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

const WEB = ["landing-page", "sitio-corporativo", "tienda-online"].map((s) => getServicio(s)!);

export default function Home() {
  return (
    <>
      <Hero />

      <section className="sec para-ti" id="para-ti">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>¿Te suena alguna de estas?</h2>
            <p>Trabajamos con emprendedores y pymes que ya venden, pero sienten que lo digital les quita más tiempo del que les da.</p>
          </Reveal>
          <div className="perfiles">
            {PERFILES.map((p, i) => (
              <Reveal key={p.t} i={i}>
                <article className="perfil spot">
                  <h3>{p.t}</h3>
                  <p className="dolor">{p.dolor}</p>
                  <p className={`solucion${p.violeta ? " violeta" : ""}`}>{p.sol}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec servicios" id="servicios">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>Lo que construimos</h2>
            <p>Sitios hechos a medida con tecnología moderna: cargan rápido, son seguros y los puedes actualizar sin saber programar.</p>
          </Reveal>
          <div className="grid-3">
            {WEB.map((s, i) => (
              <Reveal key={s.slug} i={i}>
                <article className="card spot">
                  <p className="para">{s.para}</p>
                  <h3>{s.nombre}</h3>
                  <p>{s.resumen}</p>
                  <ul className="check">{s.incluye.slice(0, 3).map((x) => <li key={x}>{x}</li>)}</ul>
                  <div className="card-pie"><Link href={`/servicios/${s.slug}`} className="link-flecha">Ver qué incluye<span className="sr-only"> {s.nombre}</span> <Flecha /></Link></div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mas">
            <b>También hacemos:</b>
            <Link className="chip" href="/servicios/bots-whatsapp-ia">Bots de WhatsApp</Link>
            <Link className="chip" href="/servicios/marketing-digital">Marketing digital</Link>
            <span className="chip">Reservas y agenda online</span><span className="chip">Portfolios</span><span className="chip">Blogs</span><span className="chip">Landing de eventos</span><span className="chip">Sitios para colegios y academias</span><span className="chip">Cursos y membresías</span>
          </Reveal>
        </div>
      </section>

      <Garantias />

      <section className="sec claro" id="marketing">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>Una web sin visitas es una vitrina en un callejón.</h2>
            <p>Por eso también te ayudamos a que te encuentren y a saber qué está funcionando.</p>
          </Reveal>
          <div className="feats">
            {MARKETING.map((m, i) => (
              <Reveal key={m.t} i={i % 3}>
                <div className="feat"><h3>{m.t}</h3><p>{m.d}</p>{m.ej && <span className="ejemplo">{m.ej}</span>}</div>
              </Reveal>
            ))}
          </div>
          <Link href="/servicios/marketing-digital" className="link-flecha">Ver marketing digital <Flecha /></Link>
        </div>
      </section>

      <section className="sec ia" id="ia">
        <div className="wrap ia-grid">
          <Reveal>
            <h2 className="h2">Un asistente que responde <em>a cualquier hora</em>.</h2>
            <p style={{ color: "var(--texto-claro)", fontSize: "1.08rem" }}>Conectamos tu WhatsApp, tu web y tus planillas para que las tareas repetitivas se hagan solas.</p>
            <ul className="ia-list">
              <li><span><strong>Bot de WhatsApp con IA:</strong> responde precios, horarios y stock con la información de tu negocio, y te pasa la conversación cuando hace falta una persona.</span></li>
              <li><span><strong>Pedidos y reservas automáticas:</strong> el cliente elige, paga y queda agendado sin que tú tengas que estar mirando el celular.</span></li>
              <li><span><strong>Datos que se ordenan solos:</strong> cada contacto de tu web llega a tu planilla o CRM y te avisa por WhatsApp.</span></li>
            </ul>
            <div className="hero-ctas">
              <Link href="/contacto?interes=Bots%20e%20IA" className="btn btn-ia">Quiero un bot para mi negocio</Link>
              <Link href="/servicios/bots-whatsapp-ia" className="link-flecha">Cómo funciona <Flecha /></Link>
            </div>
          </Reveal>
          <ChatDemo />
        </div>
      </section>

      <section className="sec proceso" id="proceso">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>Cómo trabajamos</h2>
            <p>Hablas siempre con quien hace tu proyecto. Sin tickets, sin call center.</p>
          </Reveal>
          <Pasos />
          <Reveal className="quien">
            <img src="/img/isotipo.png" alt="" width={110} height={110} loading="lazy" />
            <div>
              <h3>Trabajas directo con quien construye tu web</h3>
              <p>Pudú Soluciones es un emprendimiento penquista. No hay ejecutivos de cuenta ni call center: la misma persona que te escucha en la videollamada es la que diseña, programa y te responde el WhatsApp cuando lo necesitas.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec planes" id="planes">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>Después de publicar, no te dejamos solo.</h2>
            <p>Hosting, respaldos y soporte en un plan mensual. Tú te preocupas de tu negocio; nosotros de que tu sitio funcione.</p>
          </Reveal>
          <div className="grid-3">
            {PLANES.map((p, i) => (
              <Reveal key={p.t} i={i}>
                <article className="card spot">
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  <ul className="check">{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <div className="card-pie"><Link href="/contacto?interes=Plan%20de%20mantenimiento" className="link-flecha">Consultar plan<span className="sr-only"> {p.t}</span> <Flecha /></Link></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq />
      <Contacto />
    </>
  );
}
