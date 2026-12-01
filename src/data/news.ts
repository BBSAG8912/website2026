/**
 * News und offene Stellen.
 * Solange keine echten Einträge vorliegen, werden Platzhalter angezeigt.
 * Später ggf. als Astro Content Collection (Markdown pro Beitrag) umsetzen.
 */
import type { ImageMetadata } from 'astro';

export interface NewsItem {
  date: string;
  title: string;
  teaser: string;
  href?: string;
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface Job {
  title: string;
  location: string;
  start: string;
  /** Dateiname des PDFs in public/stellen/ */
  pdf: string;
}

export const news: NewsItem[] = [
  {
    date: '8. Mai 2026',
    title: 'Sponsoring Kantonales Schwingfest Mettmenstetten',
    teaser: 'Wir unterstützen das Kantonale Schwingfest in Mettmenstetten als Sponsor.',
  },
  {
    date: 'Juni 2025',
    title: 'Prospekt Berger Solar-WP Boiler 600 SWS 3',
    teaser: 'Neu gibt es einen Prospekt zum Berger Solar-WP Boiler 600 SWS 3.',
  },
];

/**
 * Offene Stellen. PDF in public/stellen/ ablegen und hier eintragen.
 * Fehlt das PDF, erscheint die Stelle ohne Link (Build gibt eine Warnung aus).
 * Stelle besetzt → Eintrag löschen (PDF ebenfalls entfernen).
 */
export const jobs: Job[] = [
  {
    title: 'Solarteur/in',
    location: 'Obfelden',
    start: 'per sofort oder nach Vereinbarung',
    pdf: 'solarteur-in.pdf',
  },
  {
    title: 'Servicetechniker/in',
    location: 'Bubikon',
    start: 'per sofort oder nach Vereinbarung',
    pdf: 'servicetechniker-in.pdf',
  },
  {
    title: 'Installateur/in für erneuerbare Energiesysteme',
    location: 'Obfelden',
    start: 'per sofort oder nach Vereinbarung',
    pdf: 'installateur-in-erneuerbare-energiesysteme.pdf',
  },
];

/** Kurztext für die Footer-Kachel «Aktuelles» */
export const jobsSummary = () =>
  jobs.length === 0 ? '' : jobs.length === 1 ? `Offene Stelle: ${jobs[0].title}` : `Aktuell ${jobs.length} offene Stellen`;
