// BAUEN: npx tsx docs/blog-redesign/aufteilung/bauen.mjs
// Setzt beide Vorschläge zu EINER Datei zusammen: output/blog-aufteilung/blog-aufteilung.html. Schrift, Fotos und Skript stecken darin,
// sie öffnet sich per Doppelklick. Baut zuerst den Entwurf, weil Fotos, Kopfzeile, Texte und Werkzeuge von dort kommen; ändert ihn nicht.
import '../vorschau/bauen.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { knowledgeArticles } from '../vorschau/inhalt/artikelstand.mjs';
import { fusszeile, kontakt, mobilleiste, navigation } from '../vorschau/vorlage/rahmen.mjs';
import { hauptteil, schild, verzeichnis, waehler, wegweiser } from './vorlage.mjs';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(HIER, '../../..');
const ENTWURF = path.join(WURZEL, 'output/blog-vorschau');
const ZIEL = path.join(WURZEL, 'output/blog-aufteilung');
const TYP = { webp: 'image/webp', png: 'image/png', woff2: 'font/woff2' };
const daten = (datei) => `data:${TYP[datei.split('.').pop()]};base64,${readFileSync(path.join(ENTWURF, datei)).toString('base64')}`;

const css = [
  ...['grund', 'rahmen', 'artikel', 'lackschnitt'].map((s) => path.join(HIER, '../vorschau/stil', `${s}.css`)),
  ...['gemeinsam', 'wegweiser', 'register'].map((s) => path.join(HIER, 'stil', `${s}.css`)),
].map((d) => readFileSync(d, 'utf8')).join('\n').replace(/url\('\.\.\/((?:schrift|bild)\/[^']+)'\)/g, (_, d) => `url('${daten(d)}')`);

const skript = await build({ entryPoints: [path.join(HIER, 'skript.js')], bundle: true, format: 'iife', minify: true, write: false, charset: 'utf8' });

// Jedes Foto steckt nur einmal in der Datei, auch wenn es auf Karte und Artikel erscheint.
const fotos = {};
const seite = `${waehler()}
<div class="seite">
${navigation().replace('</header>', `${schild()}</header>`)}
<div class="raster">${wegweiser(knowledgeArticles)}
${hauptteil(knowledgeArticles)}</div>
<div class="abschluss">${kontakt()}${fusszeile()}</div>
</div>
${mobilleiste()}`
  .replaceAll('data-suche-oeffnen aria-label="Zur Suche"', 'aria-label="Suche, in dieser Ansicht ohne Funktion" title="Öffnet auf der Website die Suche"')
  .replace(/ srcset="[^"]*" sizes="[^"]*"/g, '')
  .replace(/ (?:loading="lazy"|fetchpriority="high")/g, '')
  .replace(/src="(bild\/[^"]+)"/g, (_, d) => { fotos[d] ??= daten(d); return `data-foto="${d}"`; });

const html = `<!DOCTYPE html>
<html lang="de-DE" data-vorschlag="1" data-ansicht="uebersicht" data-bereich="aufbereitung">
<head>
<meta charset="utf-8">
<title>Zwei Aufteilungen für den Wissensbereich</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<style>${css}</style>
</head>
<body>
${seite}
<script>window.VERZEICHNIS = ${JSON.stringify(verzeichnis(knowledgeArticles))};
const FOTOS = ${JSON.stringify(fotos)};
document.querySelectorAll('img[data-foto]').forEach((i) => { i.src = FOTOS[i.dataset.foto]; });</script>
<script>${skript.outputFiles[0].text}</script>
</body>
</html>
`;
mkdirSync(ZIEL, { recursive: true });
writeFileSync(path.join(ZIEL, 'blog-aufteilung.html'), html);
console.log(`Aufteilungen gebaut: eine Datei, ${(html.length / 1048576).toFixed(1)} MB, ${Object.keys(fotos).length} Bilder → output/blog-aufteilung/blog-aufteilung.html`);
