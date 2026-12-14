// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://<user>.github.io/<repo>/
// If you later use a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://kevinsanchezr.github.io',
  base: '/ai-aesthetic-intelligence',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['ru', 'en', 'es'],
    defaultLocale: 'ru',
    routing: { prefixDefaultLocale: false },
  },
});
