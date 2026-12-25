// Bilder der Vorschau. Quelle: public/assets (echte Aufnahmen aus dem Betrieb, siehe data/bildherkunft.ts).
// `b` = Ausgabebreite in px, `fokus` = object-position, `alt` = Bildbeschreibung.
// Bewusst NICHT dabei: alle Motive mit Kennzeichnung „KI-bearbeitet“ und die beiden ohne Herkunftseintrag.
const K = 'public/assets/kacheln/';
const G = 'public/assets/galerie/';

export const BILDER = {
  lackpolitur: { quelle: `${K}lackaufbereitung-leipzig-carcare.webp`, b: 1500, alt: 'Aufbereiterin poliert den Kotflügel eines dunkelblauen Fahrzeugs mit der Poliermaschine', fokus: '60% 45%' },
  spiegel: { quelle: `${K}leasingrueckgabe-aufbereitung-leipzig-carcare.webp`, b: 1300, alt: 'Frisch aufbereitete dunkelgraue Fahrzeugseite mit Außenspiegel', fokus: '50% 40%' },
  delle: { quelle: `${K}hagelschadenreparatur-leipzig-carcare.webp`, b: 1300, alt: 'Delle wird unter einer Lichtleiste mit dem Zughammer aus dem Blech gezogen', fokus: '55% 60%' },
  cockpit: { quelle: `${K}innenaufbereitung-leipzig-carcare.webp`, b: 1300, alt: 'Mitarbeiter reinigt die Mittelkonsole mit einem Pinsel', fokus: '60% 40%' },
  pistole: { quelle: `${K}smart-repair-leipzig-carcare.webp`, b: 1300, alt: 'Lackierpistole vor einem abgeklebten, grundierten Karosserieteil', fokus: '50% 60%' },
  kabine: { quelle: `${K}lackierkabine-leipzig-carcare.webp`, b: 1300, alt: 'Fahrzeuglackierer arbeitet in der Lackierkabine an einem abgedeckten Fahrzeug', fokus: '70% 50%' },
  seitenwand: { quelle: `${K}fahrzeugaufbereitung-leipzig-carcare.webp`, b: 1400, alt: 'Poliermaschine auf der silbernen Seitenwand eines Fahrzeugs', fokus: '35% 45%' },
  rundum: { quelle: `${K}leasingrueckgabe-leipzig-carcare.webp`, b: 1400, alt: 'Dunkelgrauer Audi mit geöffneten Türen und offener Heckklappe in der Werkstatthalle', fokus: '50% 50%' },
  schweissen: { quelle: `${K}unfallinstandsetzung-leipzig-carcare.webp`, b: 1400, alt: 'Karosseriebauer schweißt an der Seitenwand eines Fahrzeugs', fokus: '45% 60%' },
  heck: { quelle: `${K}dellenentfernung-leipzig-carcare.webp`, b: 1300, alt: 'Fahrzeugheck unter der Lichtleiste, mit der Dellen sichtbar werden', fokus: '60% 60%' },
  waesche: { quelle: `${K}aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp`, b: 1300, alt: 'Gelber Sportwagen bei der Handwäsche in der Waschhalle', fokus: '40% 55%' },
  maschine: { quelle: `${G}lackpolitur-poliermaschine-leipzig-carcare.webp`, b: 900, alt: 'Rotierendes Polierpad einer Poliermaschine auf dunklem Lack', fokus: '50% 60%' },
  versiegeln: { quelle: `${G}keramikversiegelung-auftragen-leipzig-carcare.webp`, b: 900, alt: 'Keramikversiegelung wird mit einem Applikator auf blauen Lack aufgetragen', fokus: '50% 55%' },
  lackglanz: { quelle: `${G}politur-finish-lackglanz-leipzig-carcare.webp`, b: 900, alt: 'Bernsteinfarbener Effektlack mit klaren Spiegelungen nach dem Finish', fokus: '45% 50%' },
  endkontrolle: { quelle: `${G}endkontrolle-lackpruefung-leipzig-carcare.webp`, b: 900, alt: 'Prüfender Blick auf die polierte dunkle Fahrzeugseite', fokus: '50% 50%' },
  leder: { quelle: `${G}lederpflege-sportsitz-leipzig-carcare.webp`, b: 900, alt: 'Ledersitz wird mit Pflegemittel und Tuch behandelt', fokus: '60% 50%' },
  pinsel: { quelle: `${G}cockpit-detailpinsel-leipzig-carcare.webp`, b: 900, alt: 'Detailpinsel reinigt die Tasten rund um den Wählhebel', fokus: '50% 50%' },
  felge: { quelle: `${G}felgenreinigung-buerste-leipzig-carcare.webp`, b: 900, alt: 'Felge wird mit einer Bürste von Hand gereinigt', fokus: '55% 50%' },
  sportheck: { quelle: `${G}aussenreinigung-sportwagen-leipzig-carcare.webp`, b: 900, alt: 'Hellgraues Sportwagenheck mit sauberen Übergängen zwischen Seitenwand und Stoßfänger', fokus: '60% 50%' },
};

// Composite „vorher | nachher“ aus dem Betrieb: zwei Hälften, deshalb eigener Zuschnitt (Pixel der 2000-px-Datei).
export const VORHER_NACHHER = {
  quelle: `${K}alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp`,
  vorher: { left: 0, top: 0, width: 996, height: 1245, alt: 'Vorher: Alcantara am Lenkrad mit speckig glänzender, verklebter Oberfläche' },
  nachher: { left: 1004, top: 0, width: 996, height: 1245, alt: 'Nachher: dasselbe Material mit gleichmäßig matter, offener Struktur' },
};

export const CLIPS = {
  karosserie: { film: 'public/assets/carcare-bereich-karosserie.mp4', standbild: 'public/assets/carcare-bereich-karosserie-standbild.webp' },
  lack: { film: 'public/assets/carcare-bereich-lack.mp4', standbild: 'public/assets/carcare-bereich-lack-standbild.webp' },
  aufbereitung: { film: 'public/assets/carcare-bereich-aufbereitung.mp4', standbild: 'public/assets/carcare-bereich-aufbereitung-standbild.webp' },
};

export const DATEIEN = [
  ['public/assets/carcare-center-favicon-48.png', 'bild/symbol-48.png'],
  ['public/assets/carcare-center-apple-touch-icon.png', 'bild/symbol-180.png'],
  ['public/assets/carcare-center-mark.webp', 'bild/marke.webp'],
  ['public/assets/carcare-center-wordmark-dark.webp', 'bild/wortmarke-dunkel.webp'],
  ['public/assets/carcare-center-wordmark-weiss.png', 'bild/wortmarke-weiss.png'],
  ['public/assets/fonts/space-grotesk-latin.woff2', 'schrift/space-grotesk-latin.woff2'],
  ['public/assets/fonts/space-grotesk-latin-ext.woff2', 'schrift/space-grotesk-latin-ext.woff2'],
  ['public/assets/fonts/OFL.txt', 'schrift/OFL.txt'],
];
