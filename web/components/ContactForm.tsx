"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { INTERESES, waLink } from "@/lib/site";
import { WhatsApp } from "./Iconos";

/** Arma el mensaje y abre WhatsApp: el sitio no guarda ni envía datos a ningún servidor. */
export default function ContactForm() {
  const select = useRef<HTMLSelectElement>(null);

  // Permite llegar con el interés preseleccionado: /contacto?interes=Tienda%20online
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("interes");
    if (q && INTERESES.includes(q) && select.current) select.current.value = q;
  }, []);

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const texto = `Hola PuduSoluciones, soy ${d.nombre}${d.negocio ? ` de ${d.negocio}` : ""}. Me interesa: ${d.interes}.\n\n${d.mensaje}\n\n¿Coordinamos una videollamada?`;
    window.open(waLink(texto), "_blank", "noopener");
  };

  return (
    <form onSubmit={enviar}>
      <div className="fila">
        <label>Nombre<input name="nombre" required autoComplete="name" /></label>
        <label>Negocio (opcional)<input name="negocio" autoComplete="organization" /></label>
      </div>
      <label>¿Qué te interesa?
        <select name="interes" ref={select} defaultValue={INTERESES[0]}>
          {INTERESES.map((i) => <option key={i}>{i}</option>)}
        </select>
      </label>
      <label>Cuéntanos de tu negocio
        <textarea name="mensaje" required placeholder="Ej: tengo una pastelería en Talcahuano y vendo por Instagram…" />
      </label>
      <button className="btn btn-primary" type="submit"><WhatsApp /> Enviar por WhatsApp</button>
      <p className="form-nota">Se abre WhatsApp con tu mensaje listo para enviar. Más detalles en nuestra <Link href="/politica-de-privacidad">política de privacidad</Link>.</p>
    </form>
  );
}
