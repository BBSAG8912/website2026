// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://www.boiler-service.ch',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  // Alte Adressen weiterleiten (frühere Seite «Aktuelles» und alte WordPress-Seite)
  redirects: {
    '/aktuelles': '/news/',
    '/ueber-berger-boiler-service/offene-stellen': '/offene-stellen/',
  },
});
