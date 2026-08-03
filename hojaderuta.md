# Hoja de Ruta — Por dónde empezar

Idea central: no montar todo a la vez. Avanzar en fases cortas, cada una con un entregable concreto que se pueda probar o vender.

---

## Fase 0 — Orden interno (antes de tocar código)

- [ ] Definir oferta inicial reducida: no ofrecer los 15 tipos de sitio desde el día 1. Elegir 2-3 para partir (ej: landing + corporativo con Strapi + ecommerce chico con Medusa)
- [ ] Pasar la tabla de precios de "rango" a **precio fijo por plan** (elegir un número dentro del rango, no dejarlo abierto)
- [ ] Definir qué recursos ya hay en el VPS/Dokploy (RAM, CPU) — determina cuántos proyectos en paralelo

---

## Fase 1 — Plantilla base reutilizable (lo más urgente)

Lo que más tiempo ahorra a futuro.

- [ ] Crear 1 template Next.js genérico (landing/corporativo) reutilizable por cliente, con secciones configurables (hero, servicios, contacto, etc.)
- [ ] Definir 1 content-type en Strapi genérico para ese template (título, descripción, imágenes, secciones)
- [ ] Deploy de prueba en Dokploy: Next.js + Strapi conectados, funcionando end-to-end

**Al terminar:** ya se puede vender "landing/corporativo autoadministrable" real.

---

## Fase 2 — Ecommerce base

- [ ] Levantar Medusa en Dokploy (backend + admin panel)
- [ ] Conectar un frontend Next.js simple a Medusa (catálogo, carrito, checkout básico)
- [ ] Probar flujo completo: crear producto en Medusa Admin → verlo reflejado en el sitio

**Al terminar:** ya se puede vender ecommerce chico/mediano.

---

## Fase 3 — Gestión de clientes (como negocio)

- [ ] Instalar Twenty CRM o InvoiceNinja para llevar clientes y cobros
- [ ] Definir contratos/planes por escrito (setup + mantenimiento, qué incluye "cambio menor")
- [ ] Configurar cobro recurrente (aunque sea manual al inicio)

---

## Fase 4 — Extras, solo bajo demanda

No preparar todos de antemano. Activar cuando un cliente lo pida:

- [ ] Bot WhatsApp (Evolution API) → cuando alguien lo necesite
- [ ] Automatizaciones n8n → cuando haya un caso real
- [ ] SEO / Ads / Analytics → se venden aparte, no requieren infraestructura previa

---

## Regla para no perderse

> No construir infraestructura para casos hipotéticos. Armar la Fase 1 y 2 (cubren el 80% de los clientes: landing, corporativo, ecommerce chico), salir a vender con eso, y sumar el resto cuando un cliente real lo pida.