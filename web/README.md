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

El `Dockerfile` compila el sitio con pnpm y lo sirve con nginx (`nginx.conf` ya incluye la 404 animada, gzip y caché larga para `/_next/static/`).

En Dokploy: aplicación desde GitHub → repo `jmarianoh/pudusoluciones`, rama `main`, build path `/web`, build type **Dockerfile**, puerto del contenedor **80**.
