// Alle Bilder des Klick-Dummys, klein gerechnet und als Daten eingebettet: Pfad der Website → Daten-Adresse.
// Der Pfad bleibt der der Website, damit die Bauteile unverändert laufen und die Herkunft (`KiMarke`) stimmt.
// Bewusst nur echte Aufnahmen aus dem Betrieb (data/bildherkunft.ts), keine mit „KI“-Kennzeichnung.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';
import { VORHER_NACHHER } from '../vorschau/inhalt/bilder.mjs';

const K = '/assets/kacheln/';
const G = '/assets/galerie/';

// [Pfad, größte Breite in px, Teil einer anderen Datei]
const FOTOS = [
  [`${K}fahrzeugaufbereitung-leipzig-carcare.webp`, 1400],
  [`${K}innenaufbereitung-leipzig-carcare.webp`, 1500],
  [`${K}lackaufbereitung-leipzig-carcare.webp`, 1500],
  [`${K}leasingrueckgabe-aufbereitung-leipzig-carcare.webp`, 1500],
  [`${K}hagelschadenreparatur-leipzig-carcare.webp`, 1500],
  [`${K}smart-repair-leipzig-carcare.webp`, 1500],
  [`${K}lackierkabine-leipzig-carcare.webp`, 1400],
  [`${K}leasingrueckgabe-leipzig-carcare.webp`, 1400],
  [`${K}dellenentfernung-leipzig-carcare.webp`, 1000],
  [`${K}aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp`, 1000],
  [`${K}aufbereitung-aktiv-leipzig-carcare.webp`, 2000],
  [`${K}unfallinstandsetzung-leipzig-carcare.webp`, 1100],
  [`${K}alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp`, 2000],
  [`${G}politur-finish-lackglanz-leipzig-carcare.webp`, 900],
  [`${G}lackpolitur-poliermaschine-leipzig-carcare.webp`, 800],
  [`${G}keramikversiegelung-auftragen-leipzig-carcare.webp`, 800],
  [`${G}endkontrolle-lackpruefung-leipzig-carcare.webp`, 800],
  [`${G}lederpflege-sportsitz-leipzig-carcare.webp`, 800],
  [`${G}cockpit-detailpinsel-leipzig-carcare.webp`, 800],
  [`${G}felgenreinigung-buerste-leipzig-carcare.webp`, 800],
  [`${G}aussenreinigung-sportwagen-leipzig-carcare.webp`, 800],
  // Nur im Klick-Dummy: die helle linke Hälfte von „vorher | nachher“ als eigenes Bild für den Hintergrund. Beim Einbau als Datei anlegen.
  [`${K}alcantara-lenkrad-vorher-leipzig-carcare.webp`, 996, { quelle: VORHER_NACHHER.quelle, ausschnitt: VORHER_NACHHER.vorher }],
];

// Bausteine von Kopf und Fußzeile, unverändert übernommen.
const UNVERAENDERT = [
  '/assets/carcare-center-mark-animated.mp4',
  '/assets/carcare-center-mark-standbild.webp',
  '/assets/carcare-center-wordmark-927.webp',
  '/assets/carcare-center-wordmark-weiss.png',
  '/assets/footer-leipzig-carcare.webp',
  '/assets/eu-emblem.svg',
];

const TYP = { webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', mp4: 'video/mp4', jpg: 'image/jpeg' };
const daten = (typ, puffer) => `data:${typ};base64,${puffer.toString('base64')}`;

export const bilderLaden = async (wurzel) => {
  const lager = path.join(wurzel, 'output/blog-klickdummy/.lager');
  mkdirSync(lager, { recursive: true });
  const paare = await Promise.all(FOTOS.map(async ([pfad, breite, teil]) => {
    const roh = readFileSync(path.join(wurzel, teil?.quelle ?? path.join('public', pfad)));
    const fertig = path.join(lager, `${createHash('sha1').update(roh).update(`${breite}/72${teil ? `/ab ${teil.ausschnitt.left}` : ''}`).digest('hex').slice(0, 16)}.webp`);
    if (!existsSync(fertig)) writeFileSync(fertig, await (teil ? sharp(roh).extract({ left: teil.ausschnitt.left, top: teil.ausschnitt.top, width: teil.ausschnitt.width, height: teil.ausschnitt.height }) : sharp(roh)).resize({ width: breite, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toBuffer());
    return [pfad, daten('image/webp', readFileSync(fertig))];
  }));
  for (const pfad of UNVERAENDERT) {
    const datei = path.join(wurzel, 'public', pfad);
    if (existsSync(datei)) paare.push([pfad, daten(TYP[pfad.split('.').pop()], readFileSync(datei))]);
    else console.warn(`Fehlt: ${pfad}`);
  }
  return Object.fromEntries(paare);
};
