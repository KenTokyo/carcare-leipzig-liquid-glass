#!/usr/bin/env node
/**
 * Leichte Hochkant-Fassungen der Fotos hinter ganzen Seiten: `npm run handyfotos`. Was und warum steht in data/seitenfotos.ts.
 *
 * NACH JEDEM BILDTAUSCH an einer dieser Stellen laufen lassen und die Dateien mitcommitten. Der Lauf ist wiederholbar: Gleiche Quelle,
 * gleiche Datei.
 *
 * GRÖSSE: höchstens 1.250 px hoch, AVIF Stufe 50 wie das Kopffoto der Startseite. Unter den weißen Schleiern, wie man das Foto am Handy
 * sieht, weicht das im Mittel um 0,2 von 255 Stufen vom heutigen WebP ab (gemessen 2026-12-29 an den fünf schwersten Fotos).
 *
 * Metadaten (Urheber, Rechte, Vermerk zur KI-Bearbeitung) werden aus der Quelle übernommen, siehe scripts/build-fotos.mjs.
 *
 * ⚠️ WAS DIESES SKRIPT BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md): Es weiß nicht, ob eine Seite ihr Foto
 * mittig oder rechts zeigt, das steht nur in data/seitenfotos.ts. Ob der Ausschnitt am Handy stimmt, vergleicht `npm run seiten`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { SEITENFOTOS } from '../data/seitenfotos';

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const HOEHE = 1250;
const AVIF = { quality: 50, effort: 6, chromaSubsampling: '4:2:0' };
const datei = (pfad) => path.join(PUBLIC, pfad);
const kb = (pfad) => `${Math.round(fs.statSync(datei(pfad)).size / 1000)} KB`;

const fehlt = SEITENFOTOS.filter((f) => !fs.existsSync(datei(f.bild)));
if (fehlt.length) { console.error(`[handyfotos] ABBRUCH, diese Fotos aus data/seitenfotos.ts gibt es nicht:\n  - ${fehlt.map((f) => f.bild).join('\n  - ')}`); process.exit(1); }

const zeilen = await Promise.all(SEITENFOTOS.map(async ({ bild, hochkant, verhaeltnis, rechts }) => {
  const { width, height } = await sharp(datei(bild)).metadata();
  let breite = Math.min(width, Math.round(height * verhaeltnis));
  // Mittig muss links und rechts gleich viel wegfallen, sonst sitzt der Ausschnitt einen halben Bildpunkt daneben.
  if (!rechts && (width - breite) % 2) breite += 1;
  const links = rechts ? width - breite : (width - breite) / 2;
  await sharp(datei(bild)).extract({ left: links, top: 0, width: breite, height })
    .resize({ height: HOEHE, withoutEnlargement: true })
    .keepExif().keepXmp().keepIccProfile()
    .avif(AVIF).toFile(datei(hochkant));
  return `  ${hochkant}  ${kb(bild)} → ${kb(hochkant)}`;
}));
console.log(zeilen.join('\n'));
