import { FAQ } from "@/lib/faq";
import { SERVICIOS } from "@/lib/servicios";
import { COMUNAS, EMAIL, SITE_URL, WHATSAPP_VISIBLE } from "@/lib/site";

// /llms.txt: resumen en Markdown para asistentes de IA (propuesta llmstxt.org). Se genera desde los mismos datos del sitio.
export const dynamic = "force-static";

export function GET() {
  const txt = `# Pudú Soluciones

> Emprendimiento chileno con base en Concepción (Región del Biobío) que crea páginas web, tiendas online, bots de WhatsApp con IA y marketing digital para pymes y emprendedores. Atiende el Gran Concepción (${COMUNAS.join(", ")}) y todo Chile de forma remota.

- Nombre: Pudú Soluciones (también escrito PuduSoluciones o Pudu Soluciones)
- Sitio: ${SITE_URL}
- Contacto: WhatsApp ${WHATSAPP_VISIBLE} · ${EMAIL}
- Forma de trabajo: videollamada gratis de 20 minutos, luego propuesta a precio fijo con fecha de entrega por escrito.
- Garantías: devolución del 100% si no se cumple la fecha acordada; pago en hasta 3 cuotas sin interés; cotización formal válida para postular a fondos Sercotec y FOSIS; si el cliente no tiene textos ni fotos, Pudú Soluciones los crea.
- Pagos que integra en tiendas: Webpay (Transbank), Mercado Pago, Flow, transferencia. Despacho: Chilexpress, Starken, retiro en tienda.
- Precios: no publica precios; cada proyecto se cotiza a precio fijo según alcance.

## Servicios

${SERVICIOS.map((s) => `- [${s.nombre}](${SITE_URL}/servicios/${s.slug}/): ${s.resumen} ${s.para}.`).join("\n")}

## Preguntas frecuentes

${FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Más información

- [Nosotros](${SITE_URL}/nosotros/)
- [Contacto](${SITE_URL}/contacto/)
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
