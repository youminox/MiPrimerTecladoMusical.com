# MiPrimerTecladoMusical.com

Guía independiente en español y recomendador interactivo de teclados musicales, pianos digitales, sintetizadores, controladores MIDI y accesorios disponibles en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 (`trailingSlash: true`, `<html lang="es">`).
- **Home Visual:** Experiencia *Scroll Film* musical a 60fps inspirada en Ravel (`Hanken Grotesk 600/900`, paleta `#ece0d8` / `#100d0c` / `#c8101a` / `#0a2a9c` / `#7a4a00`, riel de progreso lateral e hilo sonoro rojo SVG auto-dibujado) integrada con el **Recomendador Interactivo de 6 Parámetros** (`/recomendador/`) y la galería exclusiva de los 20 artículos transaccionales con imagen real `.webp < 100 KB`.
- **Volumen SEO (0% canibalización):** 300 artículos completos (`150` transaccionales + `150` informativos en tendencia) organizados en 7 clusters temáticos.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo $0):**
  - **Ola Inicial Activa (20%):** 60 artículos (`32` transaccionales —incluidos los 20 con imagen— + `28` informativos) indexables desde el Día 1 (`2026-12-27`).
  - **Bóveda de Goteo (80%):** 240 artículos programados con `noindex, follow` y liberación automática diaria (2 artículos/día = 60/mes = 20% mensual durante 120 días en Round-Robin anti-colisión de clusters).
  - Soporta pausa remota con `VAULT_PAUSE_UNTIL=YYYY-MM-DD` y CLI local `node scripts/manage_vault.mjs status`.
- **Chat Online IA (`gpt-4o-mini`):** Conectado al proyecto Supabase de `charlielingan` (`miprimertecladomusical-chat`) con panel de gestión en `charlielingan.com/admin`.

## Comandos Útiles
```bash
npm run dev
npm run build
node scripts/validate-seo-plan.mjs
node scripts/validate-articles.mjs --require-all
node scripts/manage_vault.mjs status
node scripts/audit-site.mjs
```

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú · `info@charlielingan.com`).
