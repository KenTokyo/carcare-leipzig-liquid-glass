/**
 * Fotos des Wissensbereichs: EINE Liste für die Seite, die Handyfassungen und die Vorschaubilder beim Teilen.
 *
 * Alles echte Aufnahmen aus dem Betrieb (Herkunft je Datei: data/bildherkunft.ts). Bewusst nicht dabei: Motive mit der
 * Plakette „KI-bearbeitet“, denn hier erklären Fotos die Arbeit.
 *
 * `fokus` = `object-position`: die Stelle, die bei jedem Zuschnitt im Bild bleibt.
 * `breite`/`hoehe` = Maße der Datei. Sie stehen im HTML (gegen Layout-Sprünge) und entscheiden über die Handyfassung.
 *
 * NEUES FOTO: Zeile hier ergänzen, Herkunft in data/bildherkunft.ts eintragen, dann `npm run wissensbilder`. Das Skript
 * liest diese Datei, prüft die Maße, schreibt die Handyfassungen (`…-1200.webp`) und die Vorschaubilder zum Teilen.
 * Ohne Importe, damit Node sie direkt lesen kann.
 */
export interface Foto {
  src: string;
  alt: string;
  fokus: string;
  breite: number;
  hoehe: number;
}

export const FOTOS = {
  lackpolitur: { src: '/assets/kacheln/lackaufbereitung-leipzig-carcare.webp', alt: 'Aufbereiterin poliert den Kotflügel eines dunkelblauen Fahrzeugs mit der Poliermaschine', fokus: '60% 45%', breite: 2000, hoehe: 1500 },
  spiegel: { src: '/assets/kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp', alt: 'Frisch aufbereitete dunkelgraue Fahrzeugseite mit Außenspiegel', fokus: '50% 40%', breite: 2000, hoehe: 1500 },
  delle: { src: '/assets/kacheln/hagelschadenreparatur-leipzig-carcare.webp', alt: 'Delle wird unter einer Lichtleiste mit dem Zughammer aus dem Blech gezogen', fokus: '55% 60%', breite: 2000, hoehe: 1500 },
  cockpit: { src: '/assets/kacheln/innenaufbereitung-leipzig-carcare.webp', alt: 'Mitarbeiter reinigt die Mittelkonsole mit einem Pinsel', fokus: '60% 40%', breite: 2000, hoehe: 1500 },
  pistole: { src: '/assets/kacheln/smart-repair-leipzig-carcare.webp', alt: 'Lackierpistole vor einem abgeklebten, grundierten Karosserieteil', fokus: '50% 60%', breite: 2000, hoehe: 1500 },
  kabine: { src: '/assets/kacheln/lackierkabine-leipzig-carcare.webp', alt: 'Fahrzeuglackierer arbeitet in der Lackierkabine an einem abgedeckten Fahrzeug', fokus: '70% 50%', breite: 1400, hoehe: 1045 },
  seitenwand: { src: '/assets/kacheln/fahrzeugaufbereitung-leipzig-carcare.webp', alt: 'Poliermaschine auf der silbernen Seitenwand eines Fahrzeugs', fokus: '35% 45%', breite: 1400, hoehe: 1045 },
  rundum: { src: '/assets/kacheln/leasingrueckgabe-leipzig-carcare.webp', alt: 'Dunkelgrauer Audi mit geöffneten Türen und offener Heckklappe in der Werkstatthalle', fokus: '50% 50%', breite: 1400, hoehe: 1045 },
  schweissen: { src: '/assets/kacheln/unfallinstandsetzung-leipzig-carcare.webp', alt: 'Karosseriebauer schweißt an der Seitenwand eines Fahrzeugs', fokus: '45% 60%', breite: 2000, hoehe: 1500 },
  heck: { src: '/assets/kacheln/dellenentfernung-leipzig-carcare.webp', alt: 'Fahrzeugheck unter der Lichtleiste, mit der Dellen sichtbar werden', fokus: '60% 60%', breite: 1600, hoehe: 1200 },
  waesche: { src: '/assets/kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp', alt: 'Gelber Sportwagen bei der Handwäsche in der Waschhalle', fokus: '40% 55%', breite: 1200, hoehe: 750 },
  schaum: { src: '/assets/kacheln/aufbereitung-aktiv-leipzig-carcare.webp', alt: '', fokus: '50% 50%', breite: 2000, hoehe: 1500 },
  maschine: { src: '/assets/galerie/lackpolitur-poliermaschine-leipzig-carcare.webp', alt: 'Rotierendes Polierpad einer Poliermaschine auf dunklem Lack', fokus: '50% 60%', breite: 900, hoehe: 1200 },
  versiegeln: { src: '/assets/galerie/keramikversiegelung-auftragen-leipzig-carcare.webp', alt: 'Keramikversiegelung wird mit einem Applikator auf blauen Lack aufgetragen', fokus: '50% 55%', breite: 900, hoehe: 1200 },
  lackglanz: { src: '/assets/galerie/politur-finish-lackglanz-leipzig-carcare.webp', alt: 'Bernsteinfarbener Effektlack mit klaren Spiegelungen nach dem Finish', fokus: '45% 50%', breite: 900, hoehe: 1200 },
  endkontrolle: { src: '/assets/galerie/endkontrolle-lackpruefung-leipzig-carcare.webp', alt: 'Prüfender Blick auf die polierte dunkle Fahrzeugseite', fokus: '50% 50%', breite: 900, hoehe: 1200 },
  leder: { src: '/assets/galerie/lederpflege-sportsitz-leipzig-carcare.webp', alt: 'Ledersitz wird mit Pflegemittel und Tuch behandelt', fokus: '60% 50%', breite: 900, hoehe: 1200 },
  pinsel: { src: '/assets/galerie/cockpit-detailpinsel-leipzig-carcare.webp', alt: 'Detailpinsel reinigt die Tasten rund um den Wählhebel', fokus: '50% 50%', breite: 900, hoehe: 1200 },
  felge: { src: '/assets/galerie/felgenreinigung-buerste-leipzig-carcare.webp', alt: 'Felge wird mit einer Bürste von Hand gereinigt', fokus: '55% 50%', breite: 900, hoehe: 1200 },
  sportheck: { src: '/assets/galerie/aussenreinigung-sportwagen-leipzig-carcare.webp', alt: 'Hellgraues Sportwagenheck mit sauberen Übergängen zwischen Seitenwand und Stoßfänger', fokus: '60% 50%', breite: 900, hoehe: 1200 },
  lackierhalle: { src: '/assets/carcare-bereich-lack-standbild.webp', alt: 'Zwei Lackierkabinen, in der rechten steht ein abgeklebtes gelbes Fahrzeug', fokus: '58% 55%', breite: 1920, hoehe: 1080 },
  polierteam: { src: '/assets/carcare-bereich-aufbereitung-standbild.webp', alt: 'Zwei Mitarbeiter bereiten schwarze Fahrzeuge in der Werkstatthalle auf', fokus: '60% 45%', breite: 1920, hoehe: 1080 },
  hebebuehne: { src: '/assets/carcare-bereich-karosserie-standbild.webp', alt: 'Dunkles Fahrzeug mit offener Motorhaube auf der Hebebühne in der Karosseriewerkstatt', fokus: '48% 60%', breite: 1880, hoehe: 1058 },
  halle: { src: '/assets/carcare-betriebsrundgang-standbild.webp', alt: 'Werkstatthalle mit mehreren Fahrzeugen, vorn ein hellblauer Sportwagen', fokus: '70% 65%', breite: 1920, hoehe: 1080 },
  arbeitsplatz: { src: '/assets/carcare-arbeitsplatz-standbild.webp', alt: 'Zwei Mitarbeiter arbeiten an der geöffneten Fahrertür einer grauen Limousine', fokus: '50% 55%', breite: 1920, hoehe: 1080 },
  seitenfenster: { src: '/assets/kacheln/karriere-aufbereiter-leipzig-carcare.webp', alt: 'Mitarbeiter wischt mit einem weichen Tuch über den Fensterrahmen eines dunkelgrauen Fahrzeugs', fokus: '60% 35%', breite: 2000, hoehe: 1500 },
  zugwerkzeug: { src: '/assets/kacheln/karriere-fahrzeugbau-leipzig-carcare.webp', alt: 'Karosseriebauer mit Schutzbrille setzt eine Zugklammer an der Dachkante an', fokus: '40% 72%', breite: 2000, hoehe: 1500 },
  transporter: { src: '/assets/kacheln/autohaeuser-und-fuhrparks-leipzig-carcare.webp', alt: 'Grüner Geländewagen mit großen Alufelgen auf einem Fahrzeugtransporter', fokus: '55% 60%', breite: 2000, hoehe: 1500 },
  front: { src: '/assets/hero-leipzig-carcare-desktop.webp', alt: 'Front und Stoßfänger eines blauen Sportwagens in der Werkstatthalle, dahinter ein roter', fokus: '72% 60%', breite: 2400, hoehe: 1029 },
} satisfies Record<string, Foto>;
export type Fotoname = keyof typeof FOTOS;

export const foto = (name: Fotoname): Foto => FOTOS[name];

/** Über dieser Breite gibt es eine eigene Fassung für Telefone. Schmalere Dateien sind dafür schon klein genug. */
export const GROSS_AB = 1400;
export const HANDYBREITE = 1200;
/** Datei für Fenster unter 768 px. Foto und Kulisse nehmen dieselbe, sonst lüde das Telefon das Bild zweimal. */
export const handyfassung = (f: Foto): string => (f.breite > GROSS_AB ? f.src.replace(/\.webp$/, `-${HANDYBREITE}.webp`) : f.src);

/**
 * Alcantara am Lenkrad, vorher und nachher: eine Datei aus zwei Aufnahmen nebeneinander (Pixel der 2000 px breiten Datei).
 * `dahinter` ist die linke Hälfte allein, sie liegt durchscheinend hinter dem Vergleich.
 */
export const VORHER_NACHHER = {
  src: '/assets/kacheln/alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp',
  dahinter: '/assets/kacheln/alcantara-lenkrad-vorher-leipzig-carcare.webp',
  breite: 2000,
  hoehe: 1245,
  vorher: { links: 0, breite: 996, alt: 'Vorher: Alcantara am Lenkrad mit speckig glänzender, verklebter Oberfläche' },
  nachher: { links: 1004, breite: 996, alt: 'Nachher: dasselbe Material mit gleichmäßig matter, offener Struktur' },
};

/** Vorschaubild beim Teilen (WhatsApp, LinkedIn) und für Google, 1200 × 630 px. `uebersicht` oder der Kurzname des Artikels. */
export const teilenbild = (seite: string): string => `/assets/teilen/wissen-${seite}.jpg`;
