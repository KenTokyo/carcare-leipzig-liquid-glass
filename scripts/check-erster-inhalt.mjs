/**
 * Post-Build-Wächter: Auf jeder Seite steht der Inhalt, bis die App da ist, und bis dahin lädt nichts, was warten kann.
 * Läuft im `postbuild` nach dem Prerender. AUFRUF: node scripts/check-erster-inhalt.mjs [--gegenprobe]
 *
 * ANLASS (2026-12-29): Jede Seite lag fertig auf dem Server, wurde aber sofort geleert, bis die App geladen war (Flash-Guard). Am
 * Handy mit schwachem Netz blieb der Bildschirm 3 bis 4 s weiß. Seitdem bleibt der Inhalt stehen (lib/erstaufbau.ts), und das große
 * Foto lädt vor der App (scripts/lib/erst-der-inhalt.mjs). Beides fiele still zurück, wenn der Prerender eine Seite anders schriebe.
 *
 * GEPRÜFT WIRD im ausgelieferten HTML jeder Seite aus der Sitemap, dazu 404.html:
 *  1. Kein Flash-Guard, genau ein Startskript. Nur die 404.html leert sich weiterhin.
 *  2. Der Text wartet auf das Startskript, und zwar vor der Gestaltung. Sonst laden alle Fotos neben dem großen.
 *  3. Die App steht nicht im <head>, und das Startskript nennt dieselbe Datei wie die 404.html.
 *  4. Kein Video lädt, und außer dem Kopffoto der Startseite kein Bild sofort.
 *  5. Die Seite steht im HTML so, wie sie am Anfang aussieht, nicht wie ganz unten. Am 2026-12-30 war es live andersherum: Die
 *     Baumaschine hatte zu langsam gezeichnet (`stehtStill`, scripts/prerender.mjs). Erkannt wird es an der Knopfleiste am Handy.
 *  6. Strukturierte Daten stehen ohne Zusatz da. Mit einem weiteren Merkmal am <script> fand `npm run smoke` sie nicht, und andere
 *     einfache Leser hätten sie ebenso übersehen.
 *  7. Hinter jeder Seite mit Foto steht genau eines, und sein Ausschnitt fürs Handy ist da (data/seitenfotos.ts).
 *
 * ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  - Wie schnell der Inhalt da ist und ob man den Wechsel zur App sieht. Das messen `npm run startseite` und `npm run seiten`.
 *  - Ein Inhalt, der dasteht, aber unsichtbar ist. Halb eingeblendete Teile meldet schon der Prerender (`stehtStill`).
 *  - Ein Ausschnitt, der da ist und ein anderes Foto zeigt. Das vergleicht `npm run seiten -- fotos`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIST_ORDNER } from './lib/dist-ordner.mjs';
import { getRoutes } from './routes.mjs';

const DIST = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIST_ORDNER);
/** Seiten mit Text auf reinem Weiß. Jede andere außer der Startseite hat ihr Foto (`BackdropLayout`, components/PageBlocks.tsx). */
const ohneFoto = (route) => ['/kontakt', '/karriere', '/impressum', '/datenschutz'].includes(route) || /^\/autoaufbereitung-wissen(\/|$)/.test(route);
const NICHT_GEFUNDEN = '/404';

const lies = (datei) => { try { return fs.readFileSync(path.join(DIST, datei), 'utf8'); } catch { return ''; } };
const seiten = new Map([...getRoutes().map((r) => r.path), NICHT_GEFUNDEN].map((r) => [r, lies(r === NICHT_GEFUNDEN ? '404.html' : `${r.slice(1)}/index.html`)]));
const zaehle = (html, muster) => (html.match(muster) ?? []).length;

const pruefe = (stand) => {
  const funde = [];
  const app = /<script type="module"[^>]*src="([^"]+)"/.exec(stand.get(NICHT_GEFUNDEN))?.[1];
  for (const [route, html] of stand) {
    const melde = (was) => funde.push(`${route}: ${was}`);
    if (!html) { melde('Seite fehlt'); continue; }
    const steht = route !== NICHT_GEFUNDEN;
    const [guards, skripte] = [zaehle(html, /<script data-prerender-guard/g), zaehle(html, /<script data-inhalt-steht/g)];
    if (guards !== (steht ? 0 : 1) || skripte !== (steht ? 1 : 0)) melde(`${guards} Flash-Guards, ${skripte} stehende Inhalte, erwartet ${steht ? '0 und 1' : '1 und 0'}`);
    if (!steht) continue;
    const [wartet, gestaltung] = ['<script data-wartet>', '<link rel="stylesheet"'].map((t) => html.indexOf(t));
    if (wartet < 0 || wartet > gestaltung) melde('Vor der Gestaltung verbirgt nichts den Text, alle Fotos können neben dem großen laden');
    if (/<script type="module"|<link rel="modulepreload"/.test(html)) melde('Die App lädt vor dem Foto');
    if (!app || !(/<script data-inhalt-steht[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? '').includes(app)) melde(`Das Startskript lädt die App ${app ?? '?'} nicht`);
    if (/<video\b/.test(html)) melde('Ein Video lädt vor der App');
    if (!/<div data-feste-leiste="unten"[^>]*style="transform: none;"/.test(html)) melde('Die Seite steht nicht da wie an ihrem Anfang, die Knopfleiste fürs Handy fehlt');
    const daten = zaehle(html, /<script[^>]*application\/ld\+json/g);
    if (!daten || zaehle(html, /<script type="application\/ld\+json">/g) !== daten) melde('Strukturierte Daten fehlen oder tragen einen Zusatz am <script>');
    const bilder = [...html.slice(html.indexOf('id="root"')).matchAll(/<img\b[^>]*>/g)].map(([b]) => b);
    const eilig = bilder.filter((b) => !(route === '/' && b.includes('fetchpriority="high"')) && !b.includes('loading="lazy"'));
    if (eilig.length) melde(`${eilig.length} Bilder laden, bevor sie dran sind, zum Beispiel ${/\bsrc="([^"]+)"/.exec(eilig[0])?.[1]}`);
    if (route === '/') {
      if (!bilder.some((b) => b.includes('fetchpriority="high"'))) melde('Kein Foto mit Vorrang, die App wartete auf nichts');
      continue;
    }
    // Quelle im <picture> und Merkmal am <img> müssen dieselbe Datei nennen, sonst lädt das Handy zwei.
    const fotos = [...html.matchAll(/<picture\b[^>]*><source\b[^>]*\bsrcset="([^"]+)"[^>]*><img\b[^>]*\bdata-seitenfoto="([^"]*)"/g)].map(([, quelle, merkmal]) => (quelle === merkmal ? quelle : ''));
    const erwartet = ohneFoto(route) ? 0 : 1;
    if (fotos.length !== erwartet || zaehle(html, /\bdata-seitenfoto=/g) !== erwartet) melde(`${fotos.length} Fotos hinter der Seite, erwartet ${erwartet ? 'eines mit seinem Ausschnitt fürs Handy' : 'keines'}`);
    for (const f of fotos) if (!f || !fs.existsSync(path.join(DIST, f))) melde(`Ausschnitt fürs Handy fehlt (${f || 'ohne Adresse'}). npm run handyfotos`);
  }
  return funde;
};

const funde = pruefe(seiten);
if (process.argv.includes('--gegenprobe')) {
  const [LEISTUNG, WISSEN] = ['/unfallinstandsetzung-leipzig', '/autoaufbereitung-wissen'];
  const mit = (route, alt, neu) => {
    const html = seiten.get(route);
    if (!html.includes(alt)) throw new Error(`Gegenprobe greift nicht mehr: „${alt}“ in ${route}`);
    return pruefe(new Map([...seiten, [route, html.replace(alt, neu)]]));
  };
  const proben = {
    'Seite fehlt': pruefe(new Map([...seiten, ['/kontakt', '']])),
    'Flash-Guard auf der Startseite': mit('/', 'data-inhalt-steht', 'data-prerender-guard'),
    'Flash-Guard auf einer Leistungsseite': mit(LEISTUNG, 'data-inhalt-steht', 'data-prerender-guard'),
    'Flash-Guard im Wissensbereich': mit(WISSEN, 'data-inhalt-steht', 'data-prerender-guard'),
    'Flash-Guard fehlt in der 404.html': mit(NICHT_GEFUNDEN, 'data-prerender-guard', 'data-weg'),
    'Text wartet nicht': mit('/', 'data-wartet', 'data-weg'),
    'App lädt vor dem Foto': mit(LEISTUNG, '</head>', '<script type="module" src="/assets/index.js"></script></head>'),
    'Startskript mit falscher App': mit(LEISTUNG, /\/assets\/index-[\w-]+\.js/.exec(seiten.get(LEISTUNG))?.[0] ?? '?', '/assets/alt.js'),
    'Video vor der App': mit('/kontakt', '<main', '<video></video><main'),
    'Unten statt oben festgehalten': mit('/', /<div data-feste-leiste="unten"[^>]*>/.exec(seiten.get('/'))?.[0] ?? '?', '<div data-feste-leiste="unten" style="transform: translateY(120px);">'),
    'Zusatz an den strukturierten Daten': mit('/', '<script type="application/ld+json">', '<script type="application/ld+json" data-zusatz="">'),
    'Bild neben dem Kopffoto': mit('/', 'loading="lazy"', 'loading="eager"'),
    'Bild lädt sofort auf einer Leistungsseite': mit(LEISTUNG, 'loading="lazy"', 'loading="eager"'),
    'Kopffoto ohne Vorrang': mit('/', 'fetchpriority="high"', 'fetchpriority="low"'),
    'Seite ohne ihr Foto': mit(LEISTUNG, 'data-seitenfoto=', 'data-weg='),
    'Ausschnitt fürs Handy fehlt': mit(LEISTUNG, '-hochkant.avif', '-quer.avif'),
  };
  const stumm = Object.entries(proben).filter(([, gemeldet]) => gemeldet.length <= funde.length).map(([name]) => name);
  console.log(`[erster-inhalt] Gegenprobe: ${Object.keys(proben).length - stumm.length} von ${Object.keys(proben).length} eingebauten Fehlern gemeldet${stumm.length ? `, stumm: ${stumm.join(', ')}` : ''}`);
  if (stumm.length) process.exit(1);
}
funde.forEach((f) => console.error(`[erster-inhalt] ✗ ${f}`));
if (funde.length) { console.error(`[erster-inhalt] ${funde.length} Funde`); process.exit(1); }
console.log(`[erster-inhalt] ok, auf ${seiten.size - 1} Seiten steht der Inhalt vor der App, nur die 404.html leert sich`);
