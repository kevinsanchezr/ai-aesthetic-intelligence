# AI Aesthetic Intelligence — landing

Sitio web (Astro) de **AI Aesthetic Intelligence**, plataforma SaaS B2B de inteligencia artificial para clínicas estéticas.

- Idiomas: ruso (`/`, por defecto), inglés (`/en/`) y español (`/es/`).
- Despliegue automático en GitHub Pages con cada push a `main` (`.github/workflows/deploy.yml`).

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321/ai-aesthetic-intelligence/
npm run build     # genera dist/
npm run preview
```

## Dónde cambiar cosas

| Qué | Archivo |
| --- | --- |
| Textos en los 3 idiomas | `src/i18n/translations.ts` |
| Imagen del hero, enlace de demo, clínica piloto | `src/config.ts` |
| Estilos (colores, tipografía, espaciado) | `src/styles/global.css` |
| Secciones | `src/components/*.astro` |
| Favicon / logo | `public/favicon.svg`, `public/*.png`, `src/components/logo-data.ts` |

### Imagen del hero

1. Guarda la imagen (4:5, ~1600×2000 px, WebP) en `public/images/hero.webp`.
2. En `src/config.ts`: `export const HERO_IMAGE = 'images/hero.webp';`

### Dominio propio

En `astro.config.mjs` cambia `site` por tu dominio y elimina `base`; añade `public/CNAME` con el dominio.
