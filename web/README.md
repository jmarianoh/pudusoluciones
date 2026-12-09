# pudusoluciones.cl

Sitio de Pudú Soluciones: Next.js (App Router) exportado como sitio estático, con animaciones de [`motion`](https://motion.dev).

## Comandos

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # genera out/ (HTML estático)
pnpm lint
```

## Dónde editar

| Qué | Archivo |
|---|---|
| WhatsApp, correo, comunas, redes | `lib/site.ts` |
| Servicios (crea una página `/servicios/<slug>` por cada uno) | `lib/servicios.ts` |
| Preguntas frecuentes | `lib/faq.ts` |
| Página de inicio | `app/page.tsx` |
| Garantías, FAQ, contacto, CTA final | `components/Secciones.tsx` |
| Estilos y colores de marca | `app/globals.css` |

## Publicar en Dokploy

`pnpm build` deja todo en `out/`. Sírvelo con cualquier servidor estático (nginx, Caddy). Para que las URLs inexistentes muestren la página 404 animada, configura el servidor para responder `404.html`, por ejemplo en nginx:

```nginx
error_page 404 /404.html;
```

Para que cargue rápido, activa compresión y caché larga para los archivos con hash:

```nginx
gzip on;
gzip_types text/css application/javascript image/svg+xml application/json;
location /_next/static/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
```
