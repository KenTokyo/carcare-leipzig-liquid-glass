// Zentrale Routenliste — Single Source of Truth für Sitemap UND Prerender.
// Statische Top-Level-Routen sind hier gepflegt (Quelle: App.tsx); Wissens-Artikel
// werden automatisch aus data/knowledgeArticles.ts abgeleitet, damit neue Artikel
// ohne Handarbeit in Sitemap + Prerender landen.

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { MIT_ENTWUERFEN } from './lib/dist-ordner.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/leistungen', changefreq: 'monthly', priority: '0.9' },
  { path: '/unfallinstandsetzung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/fahrzeugaufbereitung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/leasingrueckgabe-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/aussenaufbereitung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/innenaufbereitung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/gutschein-fahrzeugaufbereitung-leipzig', changefreq: 'monthly', priority: '0.8' },
  { path: '/smart-repair-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/autolackierung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/dellenentfernung-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/hagelschadenreparatur-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/felgenreparatur-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/fuhrparkservice-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/autoglas-leipzig', changefreq: 'monthly', priority: '0.9' },
  { path: '/privatkunden', changefreq: 'monthly', priority: '0.9' },
  { path: '/geschaeftskunden', changefreq: 'monthly', priority: '0.9' },
  // Seit 1.25 in der Hauptnavigation, deshalb 0.9 wie die uebrigen Hub-Seiten.
  // `yearly` bleibt: Unternehmensinhalte aendern sich tatsaechlich selten.
  { path: '/ueber-uns', changefreq: 'yearly', priority: '0.9' },
  { path: '/kontakt', changefreq: 'yearly', priority: '0.8' },
  { path: '/karriere', changefreq: 'monthly', priority: '0.7' },
  // Wissensbereich (Backlog 3.22). Bis 2026-12-29 `/autoaufbereitung-wissen`, die alten Adressen leiten mit 301 weiter
  // (scripts/lib/weiterleitungen.mjs). Das Datum der Übersicht ist das ihres neuesten Artikels, siehe `getRoutes()`.
  { path: '/wissen', changefreq: 'weekly', priority: '0.7' },
  // Rechtsseiten. Niedrige Prioritaet: sie sollen erreichbar und crawlbar sein,
  // aber keine Leistungsseite verdraengen.
  { path: '/impressum', changefreq: 'yearly', priority: '0.3' },
  // Bis 2026-10-04 mit `sitemap: false` (und `noindex` an der Seite): Sie war nur ein
  // Geruest ohne Erklaerungstext (Backlog R6). Seitdem steht der Volltext. Das Feld
  // `sitemap: false` bleibt fuer kuenftige Faelle an der Quelle, nicht in den Skripten.
  { path: '/datenschutz', changefreq: 'yearly', priority: '0.3' },
];

/**
 * Artikel mit eigener Datei (data/wissen/beitraege/). Welche freigegeben sind und welche Entwurf, steht in den beiden Listen
 * der index.ts dort. Entwürfe gibt es nur mit `WISSEN_ENTWUERFE=1`, und auch dann nie in der Sitemap.
 */
function beitraege() {
  const ordner = resolve(root, 'data/wissen/beitraege');
  if (!existsSync(resolve(ordner, 'index.ts'))) return [];
  const index = readFileSync(resolve(ordner, 'index.ts'), 'utf8');
  const dateien = Object.fromEntries([...index.matchAll(/^import (\w+) from '\.\/([a-z0-9-]+)';/gm)].map(([, name, datei]) => [name, datei]));
  const liste = (name) => {
    const inhalt = index.match(new RegExp(`const ${name}\\b[^=]*= \\[([^\\]]*)\\]`))?.[1];
    if (inhalt === undefined) throw new Error(`routes.mjs: Liste ${name} in data/wissen/beitraege/index.ts nicht gefunden.`);
    return inhalt.split(',').map((x) => x.trim()).filter(Boolean);
  };
  const route = (entwurf) => (name) => {
    const treffer = readFileSync(resolve(ordner, `${dateien[name]}.ts`), 'utf8').match(/path:\s*'(\/wissen\/[^']+)',\s*stand:\s*'(\d{4}-\d{2}-\d{2})'/);
    if (!treffer) throw new Error(`routes.mjs: path und stand in data/wissen/beitraege/${dateien[name]}.ts nicht gelesen.`);
    return { path: treffer[1], stand: treffer[2], changefreq: 'monthly', priority: '0.6', ...(entwurf && { entwurf: true, sitemap: false }) };
  };
  return [...liste('FREIGEGEBEN').map(route(false)), ...(MIT_ENTWUERFEN ? liste('ENTWUERFE').map(route(true)) : [])];
}

// Alle Routen (statisch + Artikel) inkl. Sitemap-Metadaten.
// `stand` (JJJJ-MM-TT, nur Wissensbereich) = letzte inhaltliche Änderung aus data/knowledgeArticles.ts. Die Sitemap nennt
// dieses Datum statt des Build-Tags: Google wertet `lastmod` nur, wenn es nachweislich stimmt.
// `sitemap: false` an einer Route heisst: ausliefern und vorrendern ja, in
// sitemap.xml aufnehmen nein. Ausgewertet wird das nur in generate-sitemap.mjs —
// Prerender, vercel.json und beide Waechter sehen die Route wie jede andere.
export function getRoutes() {
  const src = readFileSync(resolve(root, 'data/knowledgeArticles.ts'), 'utf8');
  const articleRoutes = [...src.matchAll(/path:\s*'(\/wissen\/[^']+)',\s*stand:\s*'(\d{4}-\d{2}-\d{2})'/g)]
    .map(([, path, stand]) => ({ path, stand, changefreq: 'monthly', priority: '0.6' }))
    .filter((r, i, arr) => arr.findIndex((x) => x.path === r.path) === i); // Duplikate entfernen
  // Ein Artikel ohne lesbares Datum fiele hier still heraus: keine Sitemap, kein Prerender, 404 beim Direktaufruf.
  const erwartet = (src.match(/^\s*slug:\s*'/gm) ?? []).length;
  if (articleRoutes.length !== erwartet) {
    throw new Error(`routes.mjs: ${erwartet} Artikel in data/knowledgeArticles.ts, aber nur ${articleRoutes.length} mit path und stand gelesen.`);
  }
  articleRoutes.push(...beitraege());
  const neuester = articleRoutes.filter((r) => !r.entwurf).map((r) => r.stand).sort().at(-1);
  return [...staticRoutes.map((r) => (r.path === '/wissen' ? { ...r, stand: neuester } : r)), ...articleRoutes];
}
