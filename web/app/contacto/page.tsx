import type { Metadata } from "next";
import Link from "next/link";
import { Contacto } from "@/components/Secciones";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Agenda una videollamada gratis de 20 minutos o escríbenos por WhatsApp. Atendemos Concepción, el Gran Concepción y todo Chile.",
  alternates: { canonical: "/contacto/" },
};

export default function PaginaContacto() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="entra">
            <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link> / <span>Contacto</span></nav>
            <h1>Conversemos sobre tu negocio.</h1>
            <p className="lead">Una videollamada de 20 minutos, gratis y sin compromiso. Después te enviamos una propuesta a precio fijo con fecha de entrega.</p>
          </div>
        </div>
        <img className="deco" src="/img/pudu-grande.webp" alt="" width={134} height={160} />
      </section>
      <Contacto />
    </>
  );
}
