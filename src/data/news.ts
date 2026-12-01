/**
 * News und offene Stellen.
 * Ein Beitrag mit `slug` und `body` bekommt eine eigene Seite unter /news/<slug>/.
 * Fotos unter src/assets/news/ ablegen und importieren.
 */
import type { ImageMetadata } from 'astro';
import schwingfestAufbau from '../assets/news/schwingfest-aufbau.jpg';

export interface NewsItem {
  /** Anzeige, z. B. «8. Mai 2026» */
  date: string;
  /** Maschinenlesbar, z. B. «2026-05-08» */
  isoDate?: string;
  title: string;
  teaser: string;
  /** Adresse der Beitragsseite: /news/<slug>/ */
  slug?: string;
  /** Absätze des Beitrags (einfaches HTML erlaubt, z. B. Links) */
  body?: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  /** Alte Adresse auf der WordPress-Seite (für Weiterleitung) */
  oldPath?: string;
}

export const newsHref = (n: NewsItem) => (n.slug && n.body ? `/news/${n.slug}/` : undefined);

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
    isoDate: '2026-05-08',
    title: 'Sponsoring Kantonales Schwingfest Mettmenstetten',
    teaser: 'Wir unterstützen das Kantonale Schwingfest in Mettmenstetten als Sponsor.',
    slug: 'sponsoring-kantonales-schwingfest-mettmenstetten',
    image: schwingfestAufbau,
    imageAlt: 'Teleskoplader mit Berger-Boiler-Service-Beschriftung beim Aufbau des Festgeländes',
    oldPath: '/2026/05/08/sponsoring-kantonales-schwingfest-mettmenstetten',
    body: [
      'Wir freuen uns, das 116. Zürcher Kantonalschwingfest 2026 in Mettmenstetten als Kranzsponsor zu unterstützen.',
      'In Zusammenhang mit dem Sponsoring durften wir tatkräftig beim Aufbau des Festgeländes mithelfen. Es freut uns, einen Beitrag zu diesem besonderen Anlass leisten zu dürfen. Als regional verankertes Unternehmen ist es uns wichtig, Veranstaltungen wie diese aktiv zu fördern.',
      'Wir freuen uns, Sie am 16. und 17. Mai 2026 vor Ort zu treffen, und wünschen allen Teilnehmern einen erfolgreichen und fairen Wettkampf.',
      'Weitere Informationen zum 116. Zürcher Kantonalschwingfest finden Sie <a href="https://mettmi2026.ch/" rel="noopener">auf mettmi2026.ch</a>.',
    ],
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
