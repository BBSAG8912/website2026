/**
 * News und offene Stellen.
 * Ein Beitrag mit `slug` und `body` bekommt eine eigene Seite unter /news/<slug>/.
 * Fotos unter src/assets/news/ ablegen und importieren.
 */
import type { ImageMetadata } from 'astro';
import schwingfestAufbau from '../assets/news/schwingfest-aufbau.jpg';
import solarWp600 from '../assets/news/solar-wp-600-sws-3.jpg';
import solarWp600Inserat from '../assets/news/solar-wp-600-sws-3-inserat.jpg';

export interface NewsItem {
  /** Anzeige, z. B. «8. Mai 2026» */
  date: string;
  /** Maschinenlesbar, z. B. «2026-05-08» */
  isoDate?: string;
  title: string;
  teaser: string;
  /** Adresse der Beitragsseite: /news/<slug>/ */
  slug?: string;
  /** Absätze des Beitrags. Text wird zum Absatz; HTML-Blöcke (<h2>, <ul> …) bleiben, wie sie sind. */
  body?: string[];
  /** Grosses Bild oben auf der Beitragsseite (und Vorschaubild, falls kein `thumb`) */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Eigenes Vorschaubild für die Liste, z. B. Produktfoto */
  thumb?: ImageMetadata;
  thumbAlt?: string;
  /** «contain»: Vorschaubild ganz zeigen (Produktfotos) */
  thumbFit?: 'cover' | 'contain';
  /** Bild neben dem Text (z. B. Produktfoto) */
  aside?: { image: ImageMetadata; alt: string };
  /** Downloads unter dem Text */
  downloads?: { label: string; href: string; meta?: string }[];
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
    date: '1. Juni 2025',
    isoDate: '2025-06-01',
    title: 'Prospekt Berger Solar-WP Boiler 600 SWS 3',
    teaser: 'Neu gibt es einen Prospekt zum Berger Solar-WP Boiler 600 SWS 3.',
    slug: 'prospekt-berger-solar-wp-boiler-600-sws-3',
    image: solarWp600Inserat,
    imageAlt: 'Inserat «Berger Boiler SWS 3 – Der wohl sicherste Energiespeicher!» mit den Vorteilen des Produkts (Inhalt im Text unten)',
    thumb: solarWp600,
    thumbAlt: 'Berger Boiler Solar-WP 600 SWS 3',
    thumbFit: 'contain',
    aside: { image: solarWp600, alt: 'Berger Boiler Solar-WP 600 SWS 3 mit Solarstation und Regler' },
    oldPath: '/2025/06/01/prospekt-berger-solar-wp-boiler-600-sws-3',
    // Text = Inhalt des Inserats (für Handy, Screenreader und Google lesbar)
    body: [
      '<h2>Berger Boiler SWS 3 – der wohl sicherste Energiespeicher!</h2>',
      'Das sind die vielen Vorteile unseres Produktes:',
      `<ul>
        <li>12 Jahre Garantie (bei Servicearbeiten durch Berger Boiler-Service gemäss unseren Empfehlungen)</li>
        <li>SVGW-Zertifizierung</li>
        <li>Solarstromnutzung möglich</li>
        <li>alle Anschlüsse frontseitig</li>
        <li>wärmepumpenkompatibel</li>
        <li>beste Isolationswerte</li>
        <li>Heizelement Schweizer-Produkt</li>
        <li>Solarwärmetauscher oder andere 2. Energiequelle</li>
        <li>2 grosse Serviceflansche</li>
        <li>geringes Einbringmass: nur 630 mm</li>
        <li>Spezial-Magnesiumschutzanode</li>
        <li>korrosionsbeständigster Boiler auf dem Markt</li>
        <li>reparierbar (sämtliche Ersatzteile an Lager)</li>
        <li>30 kWh an zusätzlicher Solarenergie kann gespeichert werden</li>
      </ul>`,
      'Erhältlich bei Ihrem Sanitär oder direkt bei uns.',
    ],
    downloads: [
      {
        label: 'Datenblatt Berger Boiler Solar-WP 600 SWS 3',
        href: '/downloads/berger-boiler-solar-wp-600-sws-3-datenblatt.pdf',
        meta: 'PDF, 2,4 MB',
      },
    ],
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
