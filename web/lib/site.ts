export const SITE_URL = "https://pudusoluciones.cl";
export const EMAIL = "pudusoluciones@gmail.com";
// Formato internacional sin "+".
export const WHATSAPP = "56968685648";
export const WHATSAPP_VISIBLE = "+56 9 6868 5648";

export const waLink = (texto = "Hola PuduSoluciones, quiero agendar una videollamada.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const COMUNAS = ["Concepción", "Talcahuano", "San Pedro de la Paz", "Chiguayante", "Hualpén", "Coronel"];

export const REDES = {
  instagram: "https://instagram.com/pudusoluciones",
  tiktok: "https://www.tiktok.com/@pudusoluciones",
  facebook: "https://facebook.com/pudusoluciones",
  x: "https://x.com/pudusoluciones",
};

export const INTERESES = [
  "Landing page",
  "Sitio corporativo",
  "Tienda online",
  "Reservas y agenda online",
  "Marketing digital",
  "Bots e IA",
  "Plan de mantenimiento",
  "No estoy seguro todavía",
];
