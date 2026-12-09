# Visibilidad en asistentes de IA (ChatGPT, Claude, Gemini, Perplexity)

Idea central: los asistentes buscan en la web en el momento (ChatGPT usa en gran parte el índice de Bing; Gemini, el de Google) y recomiendan negocios que aparecen **mencionados y con reseñas en varias fuentes**. El sitio ya está preparado; lo que más pesa ahora es lo que pasa fuera de él. Nadie puede garantizar aparecer.

---

## Hecho en el sitio

- [x] El contenido completo está en el HTML (sitio estático): GPTBot, ClaudeBot y PerplexityBot lo leen aunque no ejecuten JavaScript
- [x] `robots.txt` permite explícitamente a los bots de ChatGPT, Claude, Gemini, Perplexity y Bing
- [x] `/llms.txt` con resumen del negocio, servicios, zona de atención, garantías y FAQ (se genera solo desde los datos del sitio)
- [x] Datos estructurados (schema.org): negocio con variantes de nombre, descripción, especialidades y catálogo de servicios; cada página de servicio declarada como servicio
- [x] Ficha "Pudú Soluciones en resumen" en `/nosotros`, con datos concretos fáciles de citar

---

## Pendiente (ordenado por impacto)

- [ ] **Ficha de Google Business** con reseñas (Gemini y los resúmenes con IA de Google la usan directamente). Pedir reseña a cada cliente desde el primero
- [ ] **Bing Webmaster Tools**: registrar el sitio y enviar `https://pudusoluciones.cl/sitemap.xml` (vía más directa a ChatGPT y Copilot)
- [ ] **Google Search Console**: registrar el sitio y enviar el mismo sitemap
- [ ] **Directorios de agencias**: Clutch, Sortlist, GoodFirms, 2x3.cl, Cronoshare
- [ ] **Nombre idéntico en todas partes**: elegir una forma (hoy Facebook dice "Pudu Soluciones", sin tilde) y usarla igual en Facebook, Instagram, TikTok, X, Google Business y directorios
- [ ] **Contenido que responda preguntas reales** (sección blog), por ejemplo:
  - ¿Cuánto cuesta una página web en Concepción?
  - Cómo vender con Webpay siendo pyme
  - Cómo postular tu web a Sercotec
- [ ] **Menciones externas**: nota en medio local (ej. Diario Concepción), casos de clientes en sus redes, ferias de emprendimiento

---

## Medición (una vez al mes)

Preguntar en ChatGPT, Claude, Gemini y Perplexity y anotar si aparece Pudú Soluciones y qué fuente citan:

- "¿Qué agencia de páginas web me recomiendas en Concepción?"
- "Necesito un bot de WhatsApp para mi pyme en Talcahuano"
- "¿Quién hace tiendas online con Webpay en el Biobío?"

| Fecha | Asistente | Pregunta | ¿Aparece? | Fuente citada |
|---|---|---|---|---|
| | | | | |

Lo normal es que tarde semanas o meses, y que coincida con las primeras reseñas y menciones.
