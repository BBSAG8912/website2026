// @ts-check
import { defineConfig } from 'astro/config';
import { news } from './src/data/news.ts';

/** Alte WordPress-Beitragsadressen → neue Beitragsseiten */
const newsRedirects = Object.fromEntries(
  news.filter((n) => n.oldPath && n.slug && n.body).map((n) => [n.oldPath, `/news/${n.slug}/`]),
);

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
    '/ueber-berger-boiler-service/news': '/news/',
    '/ersatzteil-anfragen': '/ersatzteile-bestellen/',
    ...newsRedirects,
  },
});
