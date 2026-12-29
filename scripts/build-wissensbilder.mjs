#!/usr/bin/env node
/**
 * Bilder des Wissensbereichs aus den ausgelieferten Fotos ableiten: `npm run wissensbilder`.
 *
 * NACH JEDER ÄNDERUNG an data/wissen/bilder.ts oder an der Fotowahl in data/wissen/artikel.ts laufen lassen und die
 * Dateien mitcommitten. Der Lauf ist wiederholbar: Gleiche Quelle, gleiche Datei.
 *
 * WAS ENTSTEHT
 *  1. Handyfassungen `…-1200.webp` für jedes Foto über 1.400 px Breite. Bis 2026-12-29 lud ein Telefon dieselbe Datei wie
 *     ein großer Bildschirm (Kopffotos bis 416 KB). Foto und Kulisse nehmen dieselbe Fassung, sie wird einmal geladen.
 *  2. Die Hälfte „vorher“ des Alcantara-Vergleichs, sie liegt durchscheinend hinter dem Vergleich.
 *  3. Vorschaubilder zum Teilen, 1.200 × 630 px als JPG: je Artikel das Kopffoto, für die Übersicht das Foto aus „Wo sitzt
 *     das Problem?“. JPG, weil nicht jedes Programm WebP in der Linkvorschau zeigt. Bis dahin trug jede Seite dasselbe
 *     Stockfoto. Google nimmt `og:image` seit 2026 auch für die Vorschau in den Suchergebnissen.
 *
 * Metadaten (Urheber, Rechte, „digitalCapture“) werden aus der Quelle übernommen, siehe scripts/build-fotos.mjs.
 *
 * ⚠️ WAS DIESES SKRIPT BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  1. Es schneidet nach `fokus`, es sieht das Motiv nicht. Ob ein Vorschaubild den richtigen Ausschnitt zeigt, zeigt nur
 *     der Blick auf `public/assets/teilen/`.
 *  2. Es prüft die Herkunft gegen data/bildherkunft.ts, nicht gegen die Wirklichkeit.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FOTOS, GROSS_AB, HANDYBREITE, VORHER_NACHHER, handyfassung, teilenbild } from '../data/wissen/bilder';
import { ARTIKEL } from '../data/wissen/bereiche';
import { AUTO } from '../data/wissen/uebersicht';
import { herkunftVon } from '../data/bildherkunft';

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const datei = (pfad) => path.join(PUBLIC, pfad);
const kb = (pfad) => `${Math.round(fs.statSync(datei(pfad)).size / 1024)} KB`;
/** Dieselben Werte wie `npm run fotos`. */
const WEBP = { quality: 82, effort: 6 };
const TEILEN = { breite: 1200, hoehe: 630 };
const fehler = [];

// Erst prüfen, dann schreiben: Falsche Maße im HTML verschieben das Layout beim Laden, ein KI-Bild trüge hier keine Plakette.
for (const [name, f] of Object.entries(FOTOS)) {
  if (!fs.existsSync(datei(f.src))) { fehler.push(`${name}: ${f.src} fehlt`); continue; }
  const m = await sharp(datei(f.src)).metadata();
  if (m.width !== f.breite || m.height !== f.hoehe) fehler.push(`${name}: ${f.src} ist ${m.width} × ${m.height}, in data/wissen/bilder.ts steht ${f.breite} × ${f.hoehe}`);
  if (herkunftVon(f.src) !== 'echt') fehler.push(`${name}: ${f.src} ist nicht als „echt“ eingetragen (data/bildherkunft.ts)`);
}
if (fehler.length) { console.error(`[wissensbilder] ABBRUCH:\n  - ${fehler.join('\n  - ')}`); process.exit(1); }

const behalteMeta = (bild) => bild.keepExif().keepXmp().keepIccProfile();

for (const f of Object.values(FOTOS)) {
  if (f.breite <= GROSS_AB) continue;
  const ziel = handyfassung(f);
  await behalteMeta(sharp(datei(f.src)).resize({ width: HANDYBREITE })).webp(WEBP).toFile(datei(ziel));
  console.log(`  ${ziel}  ${kb(f.src)} → ${kb(ziel)}`);
}

await behalteMeta(sharp(datei(VORHER_NACHHER.src)).extract({ left: VORHER_NACHHER.vorher.links, top: 0, width: VORHER_NACHHER.vorher.breite, height: VORHER_NACHHER.hoehe }))
  .webp(WEBP).toFile(datei(VORHER_NACHHER.dahinter));
console.log(`  ${VORHER_NACHHER.dahinter}  ${kb(VORHER_NACHHER.dahinter)}`);

fs.mkdirSync(path.dirname(datei(teilenbild('x'))), { recursive: true });
for (const [seite, f] of [['uebersicht', AUTO], ...ARTIKEL.map((a) => [a.slug, a.foto])]) {
  // Wie `object-fit: cover` mit `object-position`: so weit verkleinern, bis der Rahmen gefüllt ist, dann nach `fokus` schneiden.
  const mass = Math.max(TEILEN.breite / f.breite, TEILEN.hoehe / f.hoehe);
  const [b, h] = [Math.round(f.breite * mass), Math.round(f.hoehe * mass)];
  const [fx, fy] = f.fokus.split(' ').map((w) => parseFloat(w) / 100);
  const ziel = teilenbild(seite);
  await behalteMeta(sharp(datei(f.src)).resize(b, h).extract({ left: Math.round((b - TEILEN.breite) * fx), top: Math.round((h - TEILEN.hoehe) * fy), width: TEILEN.breite, height: TEILEN.hoehe }))
    .jpeg({ quality: 80, mozjpeg: true }).toFile(datei(ziel));
  console.log(`  ${ziel}  ${kb(ziel)}`);
}
