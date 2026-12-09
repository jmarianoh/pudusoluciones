export type Servicio = {
  slug: string;
  nombre: string;
  interes: string; // valor que se preselecciona en el formulario de contacto
  para: string;
  resumen: string;
  intro: string;
  ideal: string[];
  incluye: string[];
  violeta?: boolean;
};

export const SERVICIOS: Servicio[] = [
  {
    slug: "landing-page",
    nombre: "Landing page",
    interes: "Landing page",
    para: "Para una campaña, un producto o un servicio",
    resumen: "Una sola página con un objetivo: que el visitante te escriba o te compre.",
    intro:
      "Una landing page no intenta contarlo todo. Muestra una oferta, responde las dudas típicas y lleva al visitante a un solo paso: escribirte por WhatsApp, dejar sus datos o comprar.",
    ideal: [
      "Vas a invertir en anuncios de Instagram, Facebook o Google y necesitas a dónde mandar ese tráfico.",
      "Lanzas un producto, un curso o un evento.",
      "Hoy tu único “sitio” es tu perfil de Instagram.",
    ],
    incluye: [
      "Diseño a medida con tu marca, pensado primero para el celular",
      "Botón de WhatsApp y formulario que te llega directo",
      "Medición de visitas y contactos (Google Analytics y píxel de Meta)",
      "Textos e imágenes creados por nosotros si no los tienes",
      "Hosting, dominio y certificado SSL configurados",
    ],
  },
  {
    slug: "sitio-corporativo",
    nombre: "Sitio corporativo",
    interes: "Sitio corporativo",
    para: "Para empresas de servicios, consultas y oficinas",
    resumen: "Tu empresa, tus servicios y tu equipo, presentados con la seriedad que tus clientes esperan.",
    intro:
      "Un sitio de varias secciones para que tus clientes entiendan qué haces, confíen en ti y te contacten. Con un panel para que cambies textos, fotos y servicios sin depender de nadie.",
    ideal: [
      "Empresas de servicios, consultas, estudios, constructoras o talleres.",
      "Negocios que tienen una web antigua que no se ve bien en el celular.",
      "Quienes necesitan aparecer en Google cuando buscan su rubro en su comuna.",
    ],
    incluye: [
      "Inicio, servicios, nosotros, contacto y las secciones que necesites",
      "Panel autoadministrable para textos, fotos y servicios",
      "Ficha de Google Business y mapa configurados",
      "SEO técnico: velocidad, estructura y datos para Google",
      "Blog opcional para atraer visitas desde Google",
    ],
  },
  {
    slug: "tienda-online",
    nombre: "Tienda online",
    interes: "Tienda online",
    para: "Para quienes ya venden y quieren vender más",
    resumen: "Tu catálogo con carro de compra, pagos y despacho, administrado desde un panel simple.",
    intro:
      "Una tienda propia, sin depender solo de Instagram ni pagar comisión por cada venta a un marketplace. Tus clientes eligen, pagan y tú recibes el pedido ordenado.",
    ideal: [
      "Vendes por Instagram o WhatsApp y ya no das abasto con los mensajes.",
      "Quieres dejar de anotar pedidos y stock a mano.",
      "Necesitas aceptar pagos con tarjeta sin coordinar transferencias una por una.",
    ],
    incluye: [
      "Catálogo, carro de compra y checkout",
      "Pagos con Webpay, Mercado Pago, Flow o transferencia",
      "Despacho con Chilexpress, Starken o retiro en tienda",
      "Panel para productos, precios y stock",
      "Correos automáticos de confirmación de compra",
    ],
  },
  {
    slug: "bots-whatsapp-ia",
    nombre: "Bots de WhatsApp e IA",
    interes: "Bots e IA",
    para: "Para quienes responden lo mismo todo el día",
    resumen: "Un asistente que responde, toma pedidos y agenda a cualquier hora.",
    intro:
      "Conectamos tu WhatsApp, tu web y tus planillas para que las preguntas de siempre y las tareas repetitivas se resuelvan solas. Cuando hace falta una persona, el bot te pasa la conversación.",
    ideal: [
      "Recibes muchas consultas de precio, horario o stock.",
      "Pierdes ventas porque no alcanzas a responder de noche o el fin de semana.",
      "Copias datos a mano entre formularios, planillas y WhatsApp.",
    ],
    incluye: [
      "Bot de WhatsApp con IA entrenado con la información de tu negocio",
      "Toma de pedidos y reservas con link de pago",
      "Recordatorios automáticos de horas agendadas",
      "Contactos de tu web directo a tu planilla o CRM",
      "Traspaso a una persona cuando el cliente lo necesita",
    ],
    violeta: true,
  },
  {
    slug: "marketing-digital",
    nombre: "Marketing digital",
    interes: "Marketing digital",
    para: "Para que te encuentren y te elijan",
    resumen: "Google, Maps, anuncios y contenido para que tu web reciba visitas que se convierten en clientes.",
    intro:
      "Una web sin visitas es una vitrina en un callejón. Te ayudamos a aparecer cuando te buscan, a invertir bien en anuncios y a saber qué está funcionando.",
    ideal: [
      "Tienes web pero casi nadie llega a ella.",
      "Inviertes en anuncios y no sabes si te traen clientes.",
      "Quieres aparecer en Google Maps cuando buscan tu rubro en tu comuna.",
    ],
    incluye: [
      "Posicionamiento en Google y ficha de Google Business",
      "Campañas en Meta (Instagram y Facebook) y Google Ads",
      "Información ordenada para que las IA como ChatGPT o Gemini te recomienden",
      "Textos, fotos y videos creados con IA a partir de tu marca",
      "Medición: visitas, origen y contactos",
    ],
  },
];

export const getServicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug);
