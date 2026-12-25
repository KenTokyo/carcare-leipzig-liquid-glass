// VERGLEICHSBILDER: die heutige Wissensseite und der Vorschlag im selben Maßstab, für die Ansicht „Konzept“.
// npx tsx docs/blog-redesign/vorschau/werkzeug/vergleichsbilder.mjs   danach bauen.mjs noch einmal laufen lassen
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ladeBilder, mitBrowser, oeffne } from './dienst.mjs';

const ZIEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../bild');
const HEUTE = 'https://www.carcare-center.de/autoaufbereitung-wissen';
const [BREITE, HOEHE] = [1440, 2400];

/** Einmal ganz durchfahren: Die heutige Seite blendet ihre Blöcke erst beim Scrollen ein. */
const durchfahren = (seite) => seite.evaluate(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
    scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 120));
  }
  scrollTo({ top: 0, behavior: 'instant' });
  await new Promise((r) => setTimeout(r, 2500)); // bis Reiter und Anfrageknöpfe wieder ganz ausgefahren sind
});

mkdirSync(ZIEL, { recursive: true });
await mitBrowser(async ({ browser, basis }) => {
  await Promise.all([['heute', HEUTE], ['neu', `${basis}#blog`]].map(async ([name, adresse]) => {
    const seite = await oeffne(browser, adresse, { breite: BREITE, hoehe: 900 });
    // Die dunkle Leiste gehört nur zur Vorschau, im Vergleich hat sie nichts zu suchen.
    if (name === 'neu') await seite.addStyleTag({ content: ':root { --leiste: 0px !important; } .vleiste, .ausbau-schalter { display: none !important; }' });
    await durchfahren(seite);
    await ladeBilder(seite);
    // Die lange Aufnahme ändert kurz das Fenster, dabei blenden die Anfrageknöpfe der Website neu ein.
    // Deshalb kommt der sichtbare Teil aus einer zweiten, normalen Aufnahme.
    const lang = await seite.screenshot({ clip: { x: 0, y: 0, width: BREITE, height: HOEHE }, captureBeyondViewport: true });
    await new Promise((r) => setTimeout(r, 2500));
    const oben = await seite.screenshot({ captureBeyondViewport: false });
    const ganz = await sharp(lang).composite([{ input: oben, left: 0, top: 0 }]).png().toBuffer();
    const { width, height, size } = await sharp(ganz).resize({ width: 900 }).webp({ quality: 80, effort: 5 }).toFile(path.join(ZIEL, `vergleich-${name}.webp`));
    console.log(`vergleich-${name}.webp: ${width} × ${height}, ${Math.round(size / 1024)} KB`);
    await seite.close();
  }));
});
