// BAUEN: setzt die Vorschau der neuen Blogseite nach output/blog-vorschau/ zusammen.
// Aufruf aus dem Projektordner:  npx tsx docs/blog-redesign/vorschau/bauen.mjs
// Liest Texte aus data/knowledgeArticles.ts und Bilder aus public/assets. Schreibt nur in den Ausgabeordner.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { knowledgeArticles, knowledgeCategories } from '../../../data/knowledgeArticles.ts';
import { BILDER, CLIPS, DATEIEN, VORHER_NACHHER } from './inhalt/bilder.mjs';
import { CLUSTER, THEMEN } from './inhalt/themen.mjs';
import { masse } from './vorlage/hilfen.mjs';
import { fusszeile, kontakt, mobilleiste, navigation, vorschauleiste } from './vorlage/rahmen.mjs';
import { uebersicht } from './vorlage/uebersicht.mjs';
import { artikelansicht } from './vorlage/artikel.mjs';
import { planansichten } from './vorlage/plan.mjs';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(HIER, '../../..');
const ZIEL = path.join(WURZEL, 'output/blog-vorschau');
const quelle = (p) => path.join(WURZEL, p);
const ziel = (p) => path.join(ZIEL, p);

const TITEL = 'Blog-Vorschlag CarCare Center';
const SUCHTEXT = 'Klickbarer Gestaltungsvorschlag für die Wissensseite einer Leipziger Kfz-Werkstatt. Übersicht als Blockfeld mit Suche, Lackschnitt zum Schieben, Artikelmosaik, Foto mit Punkten und Fachwörtern, dazu sieben Ratgeberartikel. Weitere Ansichten zeigen Konzept, Themenplan und alle aktuellen Texte. Helle Blöcke, Fotos aus der Werkstatt, dunkelblauer Akzent.';

// Der Ordner gehört allein diesem Skript; Bilder bleiben liegen, damit ein erneuter Bau schnell ist.
const NEU_ANFANGEN = process.argv.includes('--neu');
if (NEU_ANFANGEN && existsSync(ZIEL)) rmSync(ZIEL, { recursive: true });
['', 'bild', 'film', 'schrift', 'stil', 'skript'].forEach((o) => mkdirSync(ziel(o), { recursive: true }));
const frisch = (von, nach) => existsSync(nach) && statSync(nach).mtimeMs > statSync(von).mtimeMs;

/* BILDER: drei Breiten je Motiv, WebP */
await Promise.all(Object.entries(BILDER).map(async ([id, b]) => {
  const von = quelle(b.quelle);
  const { width, height } = await sharp(von).metadata();
  const voll = Math.min(b.b, width);
  const breiten = [...new Set([480, Math.min(900, voll), voll])].sort((x, y) => x - y);
  await Promise.all(breiten.map(async (w) => {
    const nach = ziel(`bild/${id}-${w}.webp`);
    if (!frisch(von, nach)) await sharp(von).resize({ width: w }).webp({ quality: 76, effort: 5 }).toFile(nach);
  }));
  masse[id] = {
    src: `bild/${id}-${voll}.webp`, srcset: breiten.map((w) => `bild/${id}-${w}.webp ${w}w`).join(', '),
    b: voll, h: Math.round((height / width) * voll), alt: b.alt, fokus: b.fokus,
  };
}));

await Promise.all(['vorher', 'nachher'].map(async (id) => {
  const { alt, ...zuschnitt } = VORHER_NACHHER[id];
  const von = quelle(VORHER_NACHHER.quelle);
  const nach = ziel(`bild/${id}.webp`);
  if (!frisch(von, nach)) await sharp(von).extract(zuschnitt).webp({ quality: 80 }).toFile(nach);
  masse[id] = { src: `bild/${id}.webp`, b: zuschnitt.width, h: zuschnitt.height, alt, fokus: '50% 50%' };
}));

/* Heute und Vorschlag für die Ansicht „Konzept“; die Aufnahmen legt werkzeug/vergleichsbilder.mjs ab */
await Promise.all(['heute', 'neu'].map(async (id) => {
  const von = path.join(HIER, 'bild', `vergleich-${id}.webp`);
  if (!existsSync(von)) return;
  copyFileSync(von, ziel(`bild/vergleich-${id}.webp`));
  const { width, height } = await sharp(von).metadata();
  masse[id] = { src: `bild/vergleich-${id}.webp`, b: width, h: height };
}));

/* Effektpigmente für die Farbton-Demo: fester Zufall, damit jeder Bau dasselbe Bild ergibt */
{
  const n = 256;
  const punkte = Buffer.alloc(n * n, 0);
  let s = 7;
  const zufall = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 1500; i += 1) punkte[Math.floor(zufall() * n * n)] = 60 + Math.floor(zufall() * 170);
  await sharp(punkte, { raw: { width: n, height: n, channels: 1 } }).png({ compressionLevel: 9 }).toFile(ziel('bild/flocken.png'));
}

for (const [von, nach] of DATEIEN) copyFileSync(quelle(von), ziel(nach));
for (const [id, c] of Object.entries(CLIPS)) {
  copyFileSync(quelle(c.film), ziel(`film/${id}.mp4`));
  copyFileSync(quelle(c.standbild), ziel(`bild/standbild-${id}.webp`));
}
{
  const { width, height } = await sharp(ziel('bild/wortmarke-dunkel.webp')).metadata();
  masse.wortmarke = { b: 112, h: Math.round((height / width) * 112) };
}
for (const ordner of ['stil', 'skript']) {
  for (const f of readdirSync(path.join(HIER, ordner))) copyFileSync(path.join(HIER, ordner, f), ziel(`${ordner}/${f}`));
}

/* SEITE */
const WIEDERHERSTELLEN = readFileSync(path.join(HIER, 'vorlage/wiederherstellen.html'), 'utf8').trim();
const stile = ['grund', 'rahmen', 'uebersicht', 'lackschnitt', 'artikel', 'plan'];
const html = `<!DOCTYPE html>
<html lang="de-DE" data-ort="blog">
<head>
<meta charset="utf-8">
<title>${TITEL}</title>
<meta name="claude:search" content="${SUCHTEXT}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" type="image/png" sizes="48x48" href="bild/symbol-48.png">
<link rel="apple-touch-icon" sizes="180x180" href="bild/symbol-180.png">
<link rel="preload" href="schrift/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
${stile.map((s) => `<link rel="stylesheet" href="stil/${s}.css">`).join('\n')}
</head>
<body>
${vorschauleiste()}
<div class="seite">
${navigation()}
${uebersicht({ artikel: knowledgeArticles, kategorien: knowledgeCategories, themen: THEMEN, cluster: CLUSTER })}
${knowledgeArticles.map((a) => artikelansicht(a, knowledgeArticles)).join('\n')}
${planansichten({ artikel: knowledgeArticles, kategorien: knowledgeCategories })}
<div class="abschluss">
${kontakt()}
${fusszeile()}
</div>
</div>
${mobilleiste()}
<script type="module" src="skript/start.js"></script>
${WIEDERHERSTELLEN}
</body>
</html>
`;
writeFileSync(ziel('index.html'), html);

const dateien = readdirSync(ZIEL, { recursive: true, withFileTypes: true }).filter((d) => d.isFile());
const summe = dateien.reduce((n, d) => n + statSync(path.join(d.parentPath, d.name)).size, 0);
console.log(`Vorschau gebaut: ${dateien.length} Dateien, ${(summe / 1048576).toFixed(1)} MB, index.html ${(html.length / 1024).toFixed(0)} KB → ${path.relative(WURZEL, ZIEL)}`);
