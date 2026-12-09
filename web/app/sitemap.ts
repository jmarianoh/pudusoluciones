import type { MetadataRoute } from "next";
import { SERVICIOS } from "@/lib/servicios";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["", "nosotros/", "contacto/", ...SERVICIOS.map((s) => `servicios/${s.slug}/`), "politica-de-privacidad/", "terminos-y-condiciones/"];
  return rutas.map((r) => ({ url: `${SITE_URL}/${r}`, priority: r === "" ? 1 : r.startsWith("servicios") ? 0.8 : 0.5 }));
}
