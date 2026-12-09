import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Movimiento";
import { CtaFinal } from "@/components/Secciones";
import { SERVICIOS } from "@/lib/servicios";
import { COMUNAS, EMAIL, WHATSAPP_VISIBLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Pudú Soluciones es un emprendimiento penquista de páginas web, tiendas online y bots de WhatsApp para pymes de todo Chile.",
  alternates: { canonical: "/nosotros/" },
};

const VALORES = [
  { t: "Cercanía", d: "Hablas directo con quien hace tu proyecto, por WhatsApp o videollamada. Sin tickets ni ejecutivos." },
  { t: "Claridad", d: "Precio fijo y fecha de entrega por escrito antes de empezar. Si no cumplimos la fecha, te devolvemos lo pagado." },
  { t: "Tecnología moderna", d: "Sitios rápidos, seguros y fáciles de actualizar, con IA donde de verdad te ahorra tiempo." },
  { t: "Raíz local", d: "Somos de Concepción y entendemos cómo se vende en Chile: Webpay, WhatsApp, Sercotec y despacho a regiones." },
];

export default function Nosotros() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="entra">
            <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link> / <span>Nosotros</span></nav>
            <h1>Tecnología con carácter, hecha en Concepción.</h1>
            <p className="lead">Ayudamos a emprendedores y pymes a vender y atender en línea, sin que lo digital les quite más tiempo del que les da.</p>
          </div>
        </div>
        <img className="deco" src="/img/pudu-grande.webp" alt="" width={134} height={160} />
      </section>

      <section className="sec" style={{ background: "var(--noche)" }}>
        <div className="wrap historia">
          <Reveal>
            <h2 className="h2">¿Por qué un pudú?</h2>
            <p>El pudú es el ciervo más pequeño del mundo y vive en los bosques del sur de Chile. Nos gusta porque se parece a muchas pymes: es pequeño, ágil y sabe abrirse camino en un entorno difícil.</p>
            <p>Pudú Soluciones nació con esa idea: llevar a los negocios chicos las mismas herramientas que usan las empresas grandes, como una web rápida, una tienda propia o un asistente que responde por WhatsApp, pero explicadas en simple.</p>
            <p>No somos una agencia con ejecutivos de cuenta. La persona que te escucha en la primera videollamada es la misma que diseña, programa y te responde cuando lo necesitas.</p>
          </Reveal>
          <Reveal i={1}>
            <figure><img src="/img/hero.webp" alt="Pudú geométrico en un bosque valdiviano" width={1344} height={752} loading="lazy" /></figure>
          </Reveal>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--bosque-2)" }}>
        <div className="wrap">
          <Reveal className="sec-head"><h2>Cómo trabajamos</h2></Reveal>
          <div className="valores">
            {VALORES.map((v, i) => (
              <Reveal key={v.t} i={i}><div className="valor spot"><h3>{v.t}</h3><p>{v.d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: "var(--noche)" }}>
        <div className="wrap">
          <Reveal className="sec-head"><h2>Pudú Soluciones en resumen</h2></Reveal>
          <Reveal>
            <dl className="ficha">
              <dt>Qué hace</dt><dd>Páginas web, tiendas online, bots de WhatsApp con IA y marketing digital para pymes y emprendedores.</dd>
              <dt>Dónde</dt><dd>Concepción, Región del Biobío, Chile.</dd>
              <dt>Zona de atención</dt><dd>{COMUNAS.join(", ")} y todo Chile por videollamada.</dd>
              <dt>Servicios</dt><dd>{SERVICIOS.map((s) => s.nombre).join(", ")}.</dd>
              <dt>Cómo trabaja</dt><dd>Videollamada gratis de 20 minutos y propuesta a precio fijo con fecha de entrega por escrito.</dd>
              <dt>Garantías</dt><dd>Devolución del 100% si no cumple la fecha, hasta 3 cuotas sin interés y cotización válida para Sercotec y FOSIS.</dd>
              <dt>Contacto</dt><dd>WhatsApp {WHATSAPP_VISIBLE} · {EMAIL}</dd>
            </dl>
          </Reveal>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
