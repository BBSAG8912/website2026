# Website Berger Boiler-Service AG (2026)

Neue Firmenwebseite für [boiler-service.ch](https://www.boiler-service.ch), umgesetzt mit [Astro](https://astro.build) als statische Seite – nach dem Design-Handoff aus Claude Design.

## Schnellstart

```bash
npm install
npm run dev       # Entwicklungsserver: http://localhost:4321
npm run build     # statischer Build nach dist/
npm run preview   # Build lokal ansehen
```

Voraussetzung: Node.js ≥ 22.

## Stand

| Bereich | Status |
|---|---|
| Design-Tokens, Schrift Atkinson Hyperlegible Next (selbst gehostet, kein Google-CDN → datenschutzfreundlich) | ✅ |
| Bausteine (Header, Foto-Spalten, Footer, CTA-Leiste, Kacheln, FAQ, Formularfelder …) | ✅ |
| Startseite (5a) | ✅ |
| Boiler (6a) + Themenseiten Service und Entkalkung, Reparatur und Ersatz (6b) | ✅ |
| Solar (6c), Korrosions- und Kalkschutz (6k) | ✅ |
| Für Installateure (6d) + 4 Themenseiten (6b) | ✅ |
| Über uns (6e), News, Offene Stellen (früher «Aktuelles», 6f), Kontakt (6g) | ✅ |
| Formulare Service (6h), Solar (6i), Ersatzteil (6j), Kontakt – clientseitig validiert | ✅ |
| Impressum, Datenschutz (Gerüst, Texte offen), 404 | ✅ |
| Formular-Versand: Serverless-Funktion + E-Mail | offen (Hosting festlegen) |
| Baustein-Übersicht zur Abnahme: `/bausteine/` (noindex, nicht verlinkt) | ✅ |

## Seiten

| URL | Vorlage | Datei |
|---|---|---|
| `/` | 5a | `src/pages/index.astro` |
| `/boiler/` | 6a | `src/pages/boiler/index.astro` |
| `/boiler/<thema>/` | 6b | `src/pages/boiler/[topic].astro` → `TopicPage.astro`, Inhalte in `src/data/topics.ts` |
| `/solar/`, `/korrosions-und-kalkschutz/` | 6c / 6k | → `OfferPage.astro` |
| `/installateure/` | 6d | `src/pages/installateure/index.astro` |
| `/installateure/<thema>/` | 6b | `src/pages/installateure/[topic].astro` |
| `/ueber-uns/`, `/kontakt/` | 6e / 6g | `src/pages/…` |
| `/news/`, `/offene-stellen/` | 6f (aufgeteilt) | `src/pages/news.astro`, `src/pages/offene-stellen.astro`; Daten in `src/data/news.ts`, Stellen-PDFs in `public/stellen/` |
| `/service-anfragen/`, `/solar-anfragen/`, `/ersatzteile-bestellen/` | 6h / 6i / 6j | → `form/FormPage.astro`, Felder in `src/data/forms.ts` |
| `/impressum/`, `/datenschutz/` | – | `src/pages/…` |

## Formulare

- Felder und Auswahllisten: `src/data/forms.ts`. **Auswahllisten mit leeren Werten** (Boiler-Marken, Bauarten, Lieferoptionen, Solar-Felder) werden bis zur Lieferung als freies Textfeld angezeigt – Werte eintragen, dann erscheint automatisch eine Auswahl.
- Clientseitige Prüfung: Pflichtfelder, E-Mail, PLZ 4-stellig, Telefon, Zahlen, Baujahr, Uploads (nur Bilder/PDF, max. 5 Dateien à 10 MB). Fehlermeldungen pro Feld, Fokus auf erstes fehlerhaftes Feld.
- Solar: «Neue Anlage» / «Bestehende Anlage» schaltet die Abschnitte um (ausgeblendete Felder werden nicht gesendet).
- Ersatzteile bestellen: Block «Gerät» lässt sich mehrfach ausfüllen (max. 10). Felder werden nummeriert (`kommission_1`, `boiler_typ_2`, `fotos_3[]` …), dazu `geraet_anzahl` und `anfrageart=Bestellung`.
- Spam: Honeypot-Feld `website` (muss leer sein) + reCAPTCHA v2 auf den drei Anfrageformularen.
- Versand: `POST multipart/form-data` an `PUBLIC_FORM_ENDPOINT` (siehe `.env.example`). Mitgesendet wird `formular` (Name des Formulars). Erwartet HTTP 2xx → Erfolgsmeldung.
- **Der Endpoint muss serverseitig erneut validieren**, das reCAPTCHA-Token (`g-recaptcha-response`) prüfen, den Honeypot verwerfen und die Mail an berger@boiler-service.ch senden. Ohne Endpoint zeigt das Formular einen Hinweis mit Telefon und E-Mail.

## News pflegen

- Beiträge in `src/data/news.ts` (`news`). Ein Eintrag mit `slug` und `body` erhält automatisch eine eigene Seite unter `/news/<slug>/` und wird in der Liste verlinkt.
- Fotos unter `src/assets/news/` ablegen und oben in `news.ts` importieren (Astro erzeugt optimierte Grössen). Handy-Fotos vorher als normales JPEG speichern; das Umwandeln entfernt auch GPS-Daten.
- `oldPath`: alte WordPress-Adresse des Beitrags → wird automatisch auf die neue Seite weitergeleitet.

## Offene Stellen pflegen

- Neue Stelle: PDF in `public/stellen/` ablegen, Eintrag in `src/data/news.ts` (`jobs`) kopieren und anpassen. Liste und Zähler im Footer passen sich automatisch an.
- Stelle besetzt: Eintrag löschen und PDF entfernen.
- Fehlt ein PDF, meldet der Build `[stellen] PDF nicht gefunden` (der Link bleibt trotzdem bestehen).
- Weiterleitungen (`astro.config.mjs`): `/aktuelles/` → `/news/`, alte WordPress-Adresse `/ueber-berger-boiler-service/offene-stellen/` → `/offene-stellen/`.

## Konventionen

- **Sprache:** Deutsch (Schweiz) – kein «ß», Anführungszeichen « », Kunden werden gesiezt.
- **Offene Inhalte:** Texte in `[eckigen Klammern]` werden über `Copy.astro` automatisch gestrichelt markiert. Nichts erfinden (keine Zahlen, Preise, Bewertungen, Zitate, Zertifikate) – Markierung verschwindet, sobald der echte Text drinsteht.
- **Fotos:** Bild in `src/assets/fotos/` ablegen, importieren und bei `image` (plus `imageAlt`) eintragen. Der Platzhalter verschwindet automatisch; Astro erzeugt optimierte WebP-Grössen. Mindestens 1600px Breite.
- **Breakpoint:** 900px (darunter mobiles Layout mit Akkordeons und CTA-Leiste).
- **Interaktion:** Desktop mit Maus → Hover/Fokus erweitert Spalten. Touch/mobil → Antippen. Ohne JavaScript sind alle Inhalte offen. `prefers-reduced-motion` wird respektiert.
- **Telefon:** immer `tel:0447624000` (über `company.phone` in `src/data/site.ts`).

## Offene Punkte (aus dem Handoff)

- Alle Texte in [ ] · alle Fotos · Logo als SVG · Team, News, Stellen
- Liste Boiler-Marken / Bauarten / Lieferoptionen · Felder Solar-Formular bestätigen
- Mobile Navigation ohne Menü klären
- Formular-Versand (Empfänger berger@boiler-service.ch bestätigen) + reCAPTCHA-Schlüssel
- Hosting/Deployment festlegen
- Online-Shop (Phase 2, separat)
- Impressum/Datenschutz-Texte
