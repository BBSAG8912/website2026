/**
 * Inhalte der Themenseiten (Vorlage 6b).
 * Texte in [eckigen Klammern] sind offen und werden auf der Seite gestrichelt markiert.
 * Fotos: `image` mit importiertem Bild aus src/assets/fotos/ ergänzen.
 */
import type { ImageMetadata } from 'astro';
import { routes } from './site';
import { foto } from './fotos';

export interface Topic {
  slug: string;
  section: 'boiler' | 'installateure';
  title: string;
  /** Kurztext auf Übersichts-Spalten */
  teaser: string;
  intro: string;
  imageHint: string;
  image?: ImageMetadata;
  imageAlt?: string;
  /** Bild nur für den Seitenkopf (z. B. Logos), Kacheln nutzen weiterhin image/Platzhalter */
  heroImage?: ImageMetadata;
  heroImageAlt?: string;
  /** «contain»: Bild im Seitenkopf ganz auf Weiss zeigen (Logos, Produkte) */
  heroFit?: 'cover' | 'contain';
  /** Foto auf der Übersichtsseite (sonst image) */
  tileImage?: ImageMetadata;
  /** Foto in «Weitere Themen» auf den anderen Themenseiten (sonst tileImage/image) */
  relatedImage?: ImageMetadata;
  /** «contain»: Bild in «Weitere Themen» ganz zeigen (Logos) */
  relatedFit?: 'cover' | 'contain';
  steps: { title: string; text: string }[];
  blocks: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Optionaler Zusatzabschnitt mit Illustration (z. B. Wärmepumpenboiler) */
  feature?: { title: string; text: string; points: string[]; illustration: 'waermepumpenboiler'; image?: ImageMetadata; imageAlt?: string };
}

const steps = () => [
  { title: '[Schritt]', text: '[1 Satz]' },
  { title: '[Schritt]', text: '[1 Satz]' },
  { title: '[Schritt]', text: '[1 Satz]' },
];

const blocks = () => [
  { title: '[Abschnitt 1]', text: '[2–3 Sätze]' },
  { title: '[Abschnitt 2]', text: '[2–3 Sätze]' },
  { title: '[Abschnitt 3]', text: '[2–3 Sätze]' },
];

const faqs = () => [
  { q: '[Frage 1]', a: '[Antwort]' },
  { q: '[Frage 2]', a: '[Antwort]' },
  { q: '[Frage 3]', a: '[Antwort]' },
];

export const topics: Topic[] = [
  {
    slug: 'service-und-entkalkung',
    section: 'boiler',
    title: 'Service und Entkalkung',
    imageHint: 'Kalk im Boiler',
    image: foto('kalk-im-boiler'),
    imageAlt: 'Kalkablagerungen in einem geöffneten Boiler',
    tileImage: foto('boiler-entkalkung'),
    relatedImage: foto('kalk-am-register'),
    teaser: 'Regelmässige Wartung und Entkalkung – für hygienisches Warmwasser und einen sparsamen Boiler.',
    intro:
      'Mit der Zeit sammeln sich im Boiler Sand, Ablagerungen und Kalk. Ein regelmässiger Service hält das Warmwasser hygienisch, spart Energie und verlängert die Lebensdauer Ihres Boilers.',
    steps: [
      { title: 'Offerte anfragen', text: 'Telefonisch unter 044 762 40 00 oder über das Serviceformular.' },
      {
        title: 'Service vor Ort',
        text: 'Wir entfernen Kalk und Ablagerungen im Boilersumpf und entkalken den Boiler. Dabei prüfen wir das Warmwassersystem sowie alle betriebs- und sicherheitsrelevanten Bauteile inklusive Zustand des Boilers. Wir stellen den Korrosionsschutz sicher und legen das Intervall für den nächsten Service fest.',
      },
      {
        title: 'Eintrag in unsere Kundenkartei',
        text: 'Ihr Boiler wird in unserem eigenen System erfasst. So führen wir eine saubere Dokumentation über Ihr Gerät und dessen Zustand und können Sie rechtzeitig auf den nächsten Termin aufmerksam machen.',
      },
    ],
    blocks: [
      {
        title: 'Hygienisches Warmwasser',
        text: 'Ablagerungen im Boilersumpf begünstigen Keime. Aus hygienischen Gründen empfehlen wir eine Wartung etwa alle drei Jahre. Dies hängt jedoch von verschiedenen Umständen ab und wird bei der Wartung genau beurteilt.',
      },
      {
        title: 'Weniger Energie, mehr Leistung',
        text: 'Ein entkalkter Boiler heizt effizienter. Das senkt den Energieverbrauch und bringt die volle Leistung zurück.',
      },
      {
        title: 'Längere Lebensdauer',
        text: 'Regelmässige Pflege beugt Schäden und Ausfällen vor. Das passende Service-Intervall legen wir individuell mit Ihnen fest.',
      },
    ],
    faqs: [
      { q: 'Wie oft sollte ein Boiler gewartet werden?', a: 'Aus hygienischen Gründen empfehlen wir eine Wartung etwa alle drei Jahre. Gerne vereinbaren wir mit Ihnen ein individuelles Service-Intervall.' },
      { q: 'Was ist im Service enthalten?', a: 'Wir entfernen Sand und Ablagerungen im Boilersumpf, entkalken den Boiler und schützen ihn dabei gegen Korrosion.' },
      { q: 'Wie wird abgerechnet?', a: 'Wir arbeiten mit Netto-Pauschalpreisen. Anfahrt, Kleinmaterial und Dichtungen sind inbegriffen.' },
    ],
  },
  {
    slug: 'reparatur-und-ersatz',
    section: 'boiler',
    title: 'Reparatur und Ersatz',
    imageHint: 'Montage eines neuen Boilers',
    image: foto('servicefahrzeug'),
    imageAlt: 'Servicefahrzeug von Berger Boiler-Service',
    tileImage: foto('boiler-mit-waermepumpe'),
    teaser: 'Reparieren, wo es sich lohnt – und wenn nötig ein neuer Berger Boiler.',
    intro:
      'Wir reparieren Boiler und Wärmepumpenboiler und ersetzen sie, wenn sich eine Reparatur nicht mehr lohnt. Unsere Servicefahrzeuge führen Ersatzteile für nahezu alle Modelle mit – so ist die Arbeit meist in einem Arbeitsgang erledigt.',
    steps: [
      { title: 'Kontakt aufnehmen', text: 'Telefonisch unter 044 762 40 00, per E-Mail oder über das Serviceformular.' },
      {
        title: 'Beratung',
        text: 'Falls nötig klären wir die Situation vor Ort, um Ihnen eine transparente und ehrliche Lösung anbieten zu können. Im Rahmen eines Service lässt sich klären, ob ein neues Gerät sinnvoll ist oder eine Reparatur weiterhin möglich ist.',
      },
      {
        title: 'Ausführung',
        text: 'Wir haben Boiler bis 1000 Liter an Lager, um Ihnen falls nötig schnellstmöglich Ersatz bieten zu können. Unsere Installateure ersetzen den Boiler fachgerecht und entsorgen das alte Gerät ebenso fachgerecht.',
      },
    ],
    blocks: [
      {
        title: 'Reparatur vor Ersatz',
        text: 'Pflege und Reparatur sind oft günstiger als ein neuer Boiler. Wir prüfen, was sich für Sie lohnt.',
      },
      {
        title: 'Berger Boiler',
        text: 'Für den Ersatz bieten wir Berger Boiler an, darunter den Solar-WP Boiler 600 SWS 3 und den Kronoterm ESSENTA 303-1 E D PV P3. Katalog und Datenblätter erhalten Sie bei uns.',
      },
      {
        title: 'Transparente Preise',
        text: 'Wir arbeiten mit Netto-Pauschalpreisen inklusive Anfahrt, Kleinmaterial und Dichtungen.',
      },
    ],
    faqs: [
      { q: 'Lohnt sich die Reparatur meines Boilers noch?', a: 'Das hängt von Alter und Zustand ab. Wir beraten Sie ehrlich – Reparatur und Pflege sind oft günstiger als ein neuer Boiler.' },
      { q: 'Wie lange bin ich ohne Warmwasser?', a: 'Unsere Servicefahrzeuge führen Ersatzteile für nahezu alle Boilermodelle mit. Meist erledigen wir die Arbeit in einem Arbeitsgang.' },
      {
        q: 'Reparieren Sie auch Wärmepumpenboiler?',
        a: 'Ja. Unsere Servicetechniker sind für den Umgang mit Kältemitteln ausgebildet. Wir reparieren deshalb nicht nur den Speicher, sondern auch die Wärmepumpe auf dem Boiler.',
      },
    ],
    feature: {
      title: 'Reparatur von Wärmepumpenboilern',
      text: 'Auch Wärmepumpenboiler reparieren wir. Sie erwärmen das Wasser mit einem kleinen Kältemittelkreislauf auf dem Speicher – Arbeiten daran erfordern eine spezielle Ausbildung. Unsere Servicetechniker sind für den Umgang mit Kältemitteln ausgebildet. So stellen wir den ganzen Wärmepumpenboiler instand, nicht nur den Speicher.',
      points: [
        'Kältemittelkreislauf prüfen und instand stellen',
        'Kompressor, Ventilator und Verdampfer kontrollieren',
        'Speicher, Anode und Heizstab warten',
        'Ersatz, wenn sich eine Reparatur nicht mehr lohnt',
      ],
      illustration: 'waermepumpenboiler',
      image: foto('waermepumpenboiler-reparatur'),
      imageAlt: 'Reparatur an einem Wärmepumpenboiler',
    },
  },
  {
    slug: 'boiler-ersatzteile',
    section: 'installateure',
    title: 'Boiler-Ersatzteile',
    imageHint: 'Ersatzteil-Regal',
    image: foto('boiler-ersatzteile'),
    imageAlt: 'Flanschdichtungen mit Prägung «Berger Boiler-Service AG»',
    teaser: 'Ersatzteile für alle Boiler – und Sonderanfertigungen auf Anfrage.',
    intro: 'Wir führen Ersatzteile für alle Boiler und fertigen auf Anfrage auch Sonderanfertigungen. Unser Team berät Sie gerne.',
    steps: [
      { title: 'Bestellung senden', text: 'Über das Ersatzteil-Formular, per E-Mail oder telefonisch unter 044 762 40 00.' },
      { title: 'Wir prüfen Ihre Bestellung', text: 'Wir kontrollieren Ihre Angaben und melden uns bei Ihnen, falls noch Fragen offen sind.' },
      {
        title: 'Schneller Versand',
        text: 'Wir versenden die Ersatzteile per PostPac Priority oder auf Wunsch per Express. Bestellungen, die bis 8.00 Uhr eingehen, bearbeiten wir noch am selben Tag, spätere am Folgetag.',
      },
    ],
    blocks: [],
    faqs: [
      {
        q: 'Führt ihr Ersatzteile für alle Marken?',
        a: 'Ja, wir führen Ersatzteile für sämtliche Boiler: Dichtungen, Magnesiumschutzanoden, Heizelemente, Thermostate und vieles mehr.',
      },
      {
        q: 'Erstellt ihr Sonderanfertigungen?',
        a: 'Ja. Ist ein Teil nicht ab Lager erhältlich, klären wir eine Sonderanfertigung für Sie ab. Senden Sie uns dazu möglichst genaue Angaben – zum Beispiel Masse sowie Fotos des Teils und des Typenschilds – über das Bestellformular, oder rufen Sie uns an.',
      },
      {
        q: 'Wie teuer sind eure Dichtungen und Magnesiumschutzanoden?',
        a: 'Dichtungen kosten im Schnitt rund CHF 20.00, Magnesiumschutzanoden je nach Ausführung zwischen CHF 20.00 und CHF 95.00. Alle Preise verstehen sich exklusive Versand und 8,1 % Mehrwertsteuer.',
      },
      {
        q: 'Sind eure Ersatzteile Originalteile der Hersteller?',
        a: 'Nein, wir stellen unsere Ersatzteile selbst her. Sie sehen deshalb nicht immer genau gleich aus wie die Originalteile, passen aber ebenso.',
      },
      {
        q: 'Kann man die Ersatzteile auch abholen?',
        a: 'Ja. In unserem Ersatzteillager in Obfelden (Räschstrasse 31) können Sie die gewünschten Ersatzteile während unserer Öffnungszeiten auch ohne Voranmeldung abholen: Montag bis Donnerstag 7.30–12.00 und 13.15–17.15 Uhr, Freitag 7.30–12.00 und 13.15–16.00 Uhr.',
      },
    ],
  },
  {
    slug: 'boiler-verkauf',
    section: 'installateure',
    title: 'Boiler-Verkauf',
    imageHint: 'Neue Boiler im Lager',
    teaser: 'Berger Boiler – Katalog und Datenblätter für Installateure.',
    intro: 'Wir verkaufen Berger Boiler an Installateure. Katalog und Datenblätter stellen wir Ihnen gerne zur Verfügung.',
    steps: steps(),
    blocks: [
      { title: 'Berger Boiler 600 SWS 3', text: 'Der Solar-WP Boiler 600 SWS 3 ist ein sicherer Energiespeicher für Solar und Wärmepumpe.' },
      { title: 'Kronoterm ESSENTA 303-1 E D PV P3', text: 'Als weiteres Modell führen wir den Kronoterm ESSENTA 303-1 E D PV P3.' },
      { title: 'Katalog 2026', text: 'Den Berger Katalog mit Preisen ab 1. September 2026 erhalten Sie bei uns.' },
    ],
    faqs: faqs(),
  },
  {
    slug: 'elysator-produkte',
    section: 'installateure',
    title: 'Elysator-Produkte',
    imageHint: 'Elysator-Gerät',
    heroImage: foto('elysator-produkte-logos'),
    heroImageAlt: 'Logos Elysator, Purotap, Sanol und SorbOx',
    heroFit: 'contain',
    relatedImage: foto('elysator-produkte-logos'),
    relatedFit: 'contain',
    teaser: 'Elysator-Produkte ab Lager – mit technischem Kundendienst aus Obfelden und Bubikon.',
    intro: 'Als technischer Kundendienst von Elysator haben wir verschiedene Elysator-Produkte am Lager und betreuen sie im Service.',
    steps: steps(),
    blocks: blocks(),
    faqs: faqs(),
  },
  {
    slug: 'serviceunterstuetzung',
    section: 'installateure',
    title: 'Service\u00ADunterstützung',
    imageHint: 'Techniker mit Installateur',
    teaser: '[1–2 Sätze zum Thema]',
    intro: '[Einleitung: Nutzen in 2 Sätzen]',
    steps: steps(),
    blocks: blocks(),
    faqs: faqs(),
  },
];

export const sections = {
  boiler: {
    title: 'Boiler',
    href: routes.boiler,
    siblingsTitle: 'Weitere Boiler-Themen',
    ctaLabel: 'Service anfragen',
    ctaHref: routes.formService,
  },
  installateure: {
    title: 'Für Installateure',
    href: routes.installers,
    siblingsTitle: 'Weitere Themen für Installateure',
    ctaLabel: 'Ersatzteile bestellen',
    ctaHref: routes.formParts,
  },
} as const;

export const topicHref = (t: Topic) => `${sections[t.section].href}${t.slug}/`;

export const topicsOf = (section: Topic['section']) => topics.filter((t) => t.section === section);

/** «Warum Sie bei uns richtig sind» (Solar, Korrosions- und Kalkschutz) */
export const whyUs = [
  { title: 'Kompetente Beratung', text: 'Dank unserer Erfahrung beraten wir Sie umfassend rund um Ihr Leitungssystem.' },
  { title: 'Effiziente Ausführung', text: 'Unsere Servicefahrzeuge führen Installations- und Servicematerial für fast alle Anlagen mit.' },
  { title: 'Transparenter Preis', text: 'Sie erhalten eine verständliche Offerte – ohne versteckte Kosten.' },
  { title: 'Umfassender Service', text: 'Möglichst kurze Unterbrüche an Ihrer Wasserversorgung und ein Service-Intervall, das zu Ihrer Anlage passt.' },
];

export const placeholderProjects = [1, 2, 3, 4].map((n) => ({ title: `[Projekt ${n}]`, meta: '[Ort · Jahr]' }));
