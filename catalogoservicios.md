# Catálogo de Servicios Web — Stack Next.js / Strapi / Medusa / Dokploy

> **Nota sobre precios:** Los rangos en CLP que siguen son estimaciones orientativas basadas en referencias generales del mercado freelance/agencia chica en Chile, no una tarifa oficial ni actualizada en tiempo real. Varían fuerte según tu experiencia, ubicación del cliente (Santiago vs regiones), complejidad real y si cobras como persona natural o con boleta/factura (IVA). Úsalos como punto de partida, no como precio final.

## Leyenda de stack técnico
- **Next.js** → frontend (todos los proyectos)
- **Strapi** → CMS headless (autoadministración de contenido/imágenes)
- **Medusa** → ecommerce + panel admin de catálogo
- **Evolution API + n8n/Chatwoot** → bots de WhatsApp / automatizaciones
- **Dokploy** → hosting/deploy en tu VPS

---

## 1. Sitios de presencia / contenido

| Tipo de sitio | Stack técnico | Autoadministra | Setup CLP | Mantenimiento CLP/mes |
|---|---|---|---|---|
| Landing (campaña/captación) | Next.js estático | No (lo actualizas tú) | $150.000 – $350.000 | $10.000 – $20.000 |
| One-page site | Next.js estático | No | $120.000 – $300.000 | $10.000 – $20.000 |
| Sitio corporativo/institucional | Next.js + Strapi | Sí (textos, imágenes, equipo) | $350.000 – $700.000 | $20.000 – $40.000 |
| Portfolio | Next.js + Strapi | Sí (proyectos/galería) | $250.000 – $500.000 | $15.000 – $25.000 |
| Blog / sitio de contenido | Next.js + Strapi | Sí (artículos, SEO) | $350.000 – $600.000 | $20.000 – $35.000 |
| Sitio institucional educativo | Next.js + Strapi | Sí (cursos, noticias, staff) | $500.000 – $1.000.000 | $30.000 – $50.000 |
| Landing de eventos | Next.js + Strapi (opcional) | Opcional (fecha, agenda, speakers) | $150.000 – $400.000 | $10.000 – $20.000 |

## 2. Sitios con lógica/interacción

| Tipo de sitio | Stack técnico | Autoadministra | Setup CLP | Mantenimiento CLP/mes |
|---|---|---|---|---|
| Web de reservas/citas | Next.js + Strapi + integración calendario | Sí (disponibilidad, servicios) | $500.000 – $1.200.000 | $30.000 – $50.000 |
| Directorio/marketplace | Next.js + Strapi o backend custom | Sí (listados) | $1.200.000 – $3.000.000+ | $60.000 – $120.000 |
| Membership/suscripción | Next.js + Strapi + auth/pagos | Sí (contenido restringido) | $900.000 – $2.000.000 | $50.000 – $100.000 |
| Webapp / dashboard simple | Next.js + backend custom | Depende | $1.000.000 – $3.000.000+ | $60.000 – $120.000 |
| Intranet | Next.js + Strapi/backend custom | Sí (uso interno) | $800.000 – $2.000.000 | $40.000 – $80.000 |

## 3. Ecommerce

| Tipo de sitio | Stack técnico | Autoadministra | Setup CLP | Mantenimiento CLP/mes |
|---|---|---|---|---|
| Ecommerce chico (hasta ~30 productos) | Next.js + Medusa Admin | Sí (productos, precios, stock) | $700.000 – $1.500.000 | $40.000 – $70.000 |
| Ecommerce mediano/grande | Next.js + Medusa Admin | Sí | $1.500.000 – $3.500.000+ | $70.000 – $120.000 |
| Ecommerce + blog/banners | Next.js + Medusa + Strapi | Sí (productos + contenido) | $2.000.000 – $4.000.000+ | $80.000 – $150.000 |

## 4. Canales adicionales (add-on a cualquier tipo)

| Servicio | Stack técnico | Setup CLP | Mantenimiento CLP/mes |
|---|---|---|---|
| Bot WhatsApp (flujo simple, FAQ/pedidos) | Evolution API + n8n/Chatwoot | $300.000 – $700.000 | $30.000 – $60.000 |
| Bot WhatsApp con IA (conversacional) | Evolution API + n8n + LLM | $600.000 – $1.500.000 | $50.000 – $100.000 |

---

# 5. Servicios Extra / Add-ons (venta cruzada sobre cualquier proyecto)

## 🤖 Soluciones IA
| Servicio | Stack técnico | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| Chatbot IA (web o WhatsApp) | n8n + API de LLM (OpenAI/Claude/local) + Evolution API | $400.000 – $1.000.000 | $40.000 – $90.000 (+ costo API LLM aparte) |
| Asistente de ventas/FAQ automatizado (RAG) | n8n + LLM + base de conocimiento | $600.000 – $1.500.000 | $50.000 – $100.000 (+ costo API LLM) |
| Generación automática de descripciones de producto | Script/n8n + LLM, integrado a Medusa | $150.000 – $400.000 | — (o costo API por uso) |
| Recomendador de productos | Medusa + lógica simple o LLM | $400.000 – $900.000 | $30.000 – $60.000 |

## ⚙️ Automatización
| Servicio | Stack técnico | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| Automatización de leads (form → CRM/WhatsApp/email) | n8n | $100.000 – $300.000 | $15.000 – $30.000 |
| Automatización de pedidos (Medusa → notificación/facturación) | n8n + Medusa webhooks | $150.000 – $400.000 | $20.000 – $40.000 |
| Sincronización de inventario/multi-canal | n8n + APIs | $400.000 – $1.000.000 | $40.000 – $80.000 |
| Reportes automáticos (ventas, leads) | n8n + Metabase | $200.000 – $500.000 | $20.000 – $40.000 |

## 📅 Agendamiento de citas
| Servicio | Stack técnico | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| Sistema de reservas propio (custom) | Next.js + Strapi/backend + calendario | $500.000 – $1.200.000 | $30.000 – $50.000 |
| Integración con Google Calendar / recordatorios WhatsApp | n8n + Evolution API | $150.000 – $400.000 | $20.000 – $35.000 |
| Alternativa rápida (self-hosted) | **Cal.com** integrado al sitio | $250.000 – $600.000 | $15.000 – $30.000 |

## 🔍 Posicionamiento Google (SEO)
| Servicio | Alcance | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| SEO técnico on-page (al entregar el sitio) | Metadatos, sitemap, velocidad, estructura semántica | Incluido o $50.000 – $150.000 | — |
| SEO de contenido (continuo) | Keywords, artículos de blog vía Strapi | $100.000 – $250.000 setup | $150.000 – $400.000/mes |
| Google Business Profile (ficha local) | Configuración y optimización | $50.000 – $120.000 | $20.000 – $40.000 (gestión reseñas) |
| Auditoría SEO | Informe de mejoras | $80.000 – $200.000 | — |
| Integración de mapa en el sitio | Google Maps Embed/API en Next.js | $30.000 – $80.000 | — |
| Alta y optimización Google Maps/Business Profile | Categorías, fotos, reseñas | $50.000 – $120.000 | $20.000 – $40.000 |
| Multi-sucursal en Maps | Varias fichas + selector en sitio | $100.000 – $250.000 | $30.000 – $60.000 |

## 📊 Analítica
| Servicio | Stack técnico | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| Analítica propia (sin depender de Google) | **Matomo** self-hosted | $50.000 – $150.000 | Incluido en mantenimiento |
| Google Analytics 4 + Search Console | Configuración estándar | $30.000 – $80.000 | — |
| Dashboards de negocio | Metabase conectado a Medusa/Matomo | $200.000 – $500.000 | $30.000 – $60.000 |
| Tracking de conversiones (Meta Pixel, GA4 eventos) | Configuración en Next.js | $50.000 – $120.000 | — |

## 📢 Campañas de marketing / Ads
| Servicio | Alcance | Setup CLP | Recurrente CLP/mes |
|---|---|---|---|
| Configuración Google Ads | Cuenta, campañas iniciales, conversiones | $100.000 – $300.000 | — |
| Configuración Meta Ads | Pixel, catálogo (Medusa → Meta), campañas | $100.000 – $300.000 | — |
| Gestión mensual de campañas (Google/Meta) | Optimización, reportes | — | $150.000 – $400.000 fee fijo, o % de inversión (ej. 10-15%) — el presupuesto de pauta es aparte |
| Email marketing / newsletters | **Listmonk** self-hosted o Mailcoach | $80.000 – $200.000 | $15.000 – $30.000 |
| Landing pages para campañas (A/B) | Next.js, variantes rápidas | $150.000 – $350.000 c/u | — |

---

# Cómo empaquetar los extras

**Regla práctica:** no los metas todos por defecto en los planes base — véndelos como **add-ons** sobre Básico/Estándar/Premium. Así:

- El sitio (setup + mantenimiento) es tu producto base
- IA, automatización, SEO continuo, Ads y agendamiento avanzado son **servicios recurrentes adicionales** con su propia cuota mensual
- Esto te da tickets más altos sin inflar el plan base, y el cliente elige qué necesita

**Ejemplo de combo típico:**
> Ecommerce (Premium) + Matomo (incluido) + Cal.com para citas de asesoría + gestión mensual de Meta Ads = varias líneas de facturación recurrente sobre un mismo cliente.

---

# Paquetes de Mantenimiento Mensual (recurrente)

## 🔹 Básico — $10.000 a $25.000 CLP/mes
**Para:** landings/one-page sin autoadministración, sitios "se entrega y queda fijo"
- Hosting en VPS compartido (Dokploy)
- Backups periódicos
- Monitoreo de uptime
- SSL y renovación automática
- Soporte por email, respuesta en 48-72h
- Sin cambios de contenido incluidos

## 🔸 Estándar — $25.000 a $50.000 CLP/mes
**Para:** corporativos, portfolios, blogs, ecommerce chico con Strapi/Medusa
- Todo lo del plan Básico, más:
- Actualizaciones de seguridad (Strapi/Medusa/dependencias)
- Soporte por email/WhatsApp, respuesta en 24-48h
- 1 cambio menor al mes incluido (texto, imagen, ajuste simple)
- Backup diario

## 🔶 Premium — $50.000 a $120.000+ CLP/mes
**Para:** ecommerce con Medusa+Strapi, membership, marketplace, webapps, bots WhatsApp
- Todo lo del plan Estándar, más:
- Soporte prioritario (24h)
- Hasta 3 cambios menores al mes incluidos
- Monitoreo activo de rendimiento
- Prioridad en resolución de incidencias
- Reunión mensual de seguimiento (opcional)

---

# Matriz rápida: tipo de sitio → plan sugerido

| Plan | Tipos de sitio típicos |
|---|---|
| **Básico** | Landing, one-page, landing de eventos sin panel |
| **Estándar** | Corporativo, portfolio, blog, institucional educativo, ecommerce chico |
| **Premium** | Ecommerce completo, membership, marketplace, webapp, intranet, bot WhatsApp |

---

# Notas para definir precios

- Deja los montos en blanco por ahora — complétalos según tu mercado/país y tiempo real que te toma cada tipo.
- El mantenimiento mensual es donde está tu margen recurrente: el costo marginal por cliente adicional en el mismo VPS (Dokploy) es bajo.
- Setup = pago único al entregar. Mantenimiento = recurrente, facturable con InvoiceNinja/Twenty CRM.
- Cambios "menores" defínelos tú explícitamente en el contrato (ej: máx. 30 min de trabajo, no incluye rediseño ni features nuevas).