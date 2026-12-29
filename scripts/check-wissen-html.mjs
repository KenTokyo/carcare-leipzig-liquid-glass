/**
 * Post-Build-Wächter für den Wissensbereich (`/wissen` und Artikel). Läuft im `postbuild` nach dem Prerender.
 * AUFRUF: tsx scripts/check-wissen-html.mjs [--gegenprobe]
 *
 * ANLASS (Prüfung für Google und KI-Suche, 2026-12-29): Im Entwurf standen 24 Fachwörter, die Antworten am Auto und die
 * Ergebnisse der Werkzeuge erst nach einem Klick im Dokument. Suchmaschinen und KI-Crawler klicken nicht. Außerdem führten
 * vier Leistungsseiten zu keinem ihrer Artikel, und alle Artikel teilten sich ein fremdes Vorschaubild.
 *
 * GEPRÜFT WIRD im ausgelieferten HTML:
 *  1. Jeder Satz aus den Daten steht im HTML, auch der gerade nicht sichtbare.
 *  2. Jeder Link in den Wissensbereich trifft eine vorhandene Seite und, mit `#`, eine vorhandene Stelle.
 *  3. Vorschaubild und Artikelfoto (og:image, twitter:image, Schema) gibt es als Datei, je Seite ein eigenes. Ebenso jedes Foto
 *     auf der Seite samt Handyfassung: Ohne `npm run wissensbilder` nach einem neuen Foto fehlte sie nur am Telefon (2026-12-29).
 *  4. Datum und Lesezeit auf der Seite, im Schema und in der Sitemap stimmen mit den Daten überein.
 *  5. Jeder Artikel ist von mindestens einer Seite außerhalb des Wissensbereichs verlinkt.
 *  6. Im Wissensbereich bleibt der Inhalt stehen, bis die App da ist (lib/erstaufbau.ts), auf allen anderen Seiten nicht.
 *  7. Keine Zahl klebt ohne Gestaltung am Nachbarwort: Einfache KI-Leser lasen „Dezember 20262 Min. Lesezeit“.
 *  8. Kein Block ist halb eingeblendet, kein Werkzeug steht mitten in seiner Vorführung, keine Lesezeit doppelt. So sieht die
 *     Seite aus, bis die App da ist, und wenn sie nie kommt. Am 2026-12-29 waren auf jeder Seite 5 bis 8 Blöcke unsichtbar.
 *  9. Das große Foto hinter dem Kopf steht schon da und braucht keine eigene Datei, hinter den Abschnitten darunter lädt noch
 *     keines. Kam es erst mit der App, stand das größte Element der Übersicht am Handy nach 3,4 statt 1,6 s (2026-12-29).
 * 10. Kein Satz und keine Adresse eines Entwurfs (data/wissen/beitraege/index.ts) steht in irgendeiner Datei des normalen
 *     Builds, auch nicht im JavaScript. Im Build mit Entwürfen (`npm run wissen-entwuerfe`) sperrt dafür jede Seite des
 *     Wissensbereichs Suchmaschinen aus. Dort entfallen für Entwürfe 5, das eigene Vorschaubild und die Sitemap.
 *
 * ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  - Ob ein Text fachlich stimmt, gut ist oder je gefunden wird. Sie sucht nur Zeichenfolgen.
 *  - Ob ein Text nach dem Klick auch zu SEHEN ist: Das prüft `npm run wissen` im Browser.
 *  - Ein Text, der an der falschen Stelle steht (Antwort zur Felge beim Dach), denn gesucht wird auf der ganzen Seite.
 *  - Links, die erst im Browser entstehen, etwa die Untermenüs der Kopfzeile.
 *  - Bis zu drei Sätze eines Entwurfs in einer Datei ohne seine Adresse: Manche Sätze stehen wortgleich auf anderen Seiten.
 *  - Ein Entwurf, dessen Sätze alle umgeschrieben sind, oder einer, der versehentlich schon unter `FREIGEGEBEN` steht.
 *  - Ein Block, den eine Regel im CSS verbirgt. Gelesen werden nur Angaben am Element, alles andere sieht `npm run wissen`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIST_ORDNER } from './lib/dist-ordner.mjs';
import { faqsByRoute } from '../data/faqs.ts';
import { alleEntwuerfe, MIT_ENTWUERFEN } from '../data/wissen/beitraege/index.ts';
import { ARTIKEL, BEREICHE, datum, KEIN_TEXT, lesezeit, werkzeugVon } from '../data/wissen/bereiche.ts';
import { BETRIEB, EINLEITUNG, FRAGEN, META, NACHSCHLAGEN, STELLEN, TITEL, WOERTER } from '../data/wissen/uebersicht.ts';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(wurzel, DIST_ORDNER);
const URSPRUNG = 'https://www.carcare-center.de';

/** Zum Vergleichen: ohne unsichtbare Zeichen und klein, denn Listenpunkte beginnen auf der Seite groß, in den Daten nicht. */
const glatt = (s) => s.replace(/&nbsp;|&#160;|\u00a0/g, ' ').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
/** Lesbarer Text der Seite. Tags fallen ersatzlos weg, Blockgrenzen werden zu Leerzeichen. */
const textVon = (html) => glatt(html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<\/?(p|li|h\d|div|section|ul|ol|td|th|tr|dt|dd|br|button|a|label|figcaption)\b[^>]*>/g, ' ').replace(/<[^>]+>/g, ''));
/** Stellen, an denen eine Zahl nur durch einen Rahmen im Zeilenfluss vom Nachbarn getrennt ist. Blöcke trennen von selbst. */
const klebt = (html) => [...html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, '')
  .replace(/<\/?(p|li|h\d|div|section|ul|ol|td|th|tr|dt|dd|br|button|label|figcaption|img|input)\b[^>]*>/g, '\n').matchAll(/[\p{L}\d.](?:<[^>]+>)+\d|\d(?:<[^>]+>)+\p{Lu}/gu)]
  .map((m) => `${m.input.slice(Math.max(0, m.index - 30), m.index)}${m[0]}${m.input.slice(m.index + m[0].length, m.index + m[0].length + 20)}`.replace(/^[^<>]*>|<[^>]*(>|$)|\s+/g, (t) => (t.trim() ? '' : ' ')));
const hauptteil = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const verblasst = (html) => [...hauptteil(html).matchAll(/<[a-z][^>]*?\bstyle="([^"]*)"[^>]*>/g)]
  .filter(([tag, stil]) => +(/(?:^|[;\s])opacity:\s*([\d.]+)/.exec(stil)?.[1] ?? 1) < 1 || (tag.includes('data-auftritt=') && /transform:(?!\s*none)/.test(stil)))
  .map(([tag]) => /data-auftritt="([^"]+)"/.exec(tag)?.[1] ?? tag.slice(0, 90));
/** Woran man die Ausgangslage eines Werkzeugs im HTML erkennt. */
const AUSGANGSLAGE = { vergleich: 'inset(0% round', vorher: 'value="50"', lackschnitt: 'Kratzer 27 Mikrometer tief', dellencheck: 'Frage 1 von 4', flaeche: 'data-art="spot"', farbton: 'value="62"', checkliste: '>0</b>', rechnung: 'value="3000"' };
const ausgangslage = (w) => (typeof w === 'string' ? AUSGANGSLAGE[w] : { stufen: () => `data-stufenbild="${w.stufen[0].id}"`, kurzcheck: () => `Frage 1 von ${w.fragen.length}` }[w.art]?.() ?? AUSGANGSLAGE[w.art]);
const saetze = (x) => {
  if (typeof x === 'string') return x.length > 3 ? [x] : [];
  if (Array.isArray(x)) return x.flatMap(saetze);
  return x && typeof x === 'object' ? Object.entries(x).flatMap(([k, y]) => ([...KEIN_TEXT, 'slug', 'x', 'y'].includes(k) ? [] : saetze(y))) : [];
};

const seitenLesen = () => {
  const seiten = new Map();
  const gang = (ordner) => {
    for (const e of fs.readdirSync(ordner, { withFileTypes: true })) {
      const p = path.join(ordner, e.name);
      if (e.isDirectory()) gang(p);
      else if (e.name === 'index.html') seiten.set(`/${path.relative(DIST, ordner).split(path.sep).join('/')}`, fs.readFileSync(p, 'utf8'));
    }
  };
  gang(DIST);
  return seiten;
};

/** Alles, was ein Browser oder eine Suchmaschine aus dem Build laden kann und was Text enthält. */
const dateienLesen = () => new Map(fs.readdirSync(DIST, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && /\.(html|js|mjs|css|json|xml|txt|webmanifest)$/.test(e.name))
  .map((e) => path.join(e.parentPath, e.name)).map((p) => [path.relative(DIST, p).split(path.sep).join('/'), fs.readFileSync(p, 'utf8')]));
/** Das längste Stück eines Satzes, das im HTML und im JavaScript gleich geschrieben wird: ohne Zahlen (Preise setzt erst der Code ein), Anführungen und geschützte Leerzeichen. */
const kernstueck = (s) => s.split(/[^\p{L} .,:?]/u).reduce((a, b) => (b.length > a.length ? b : a), '').trim();
/** So viele Sätze darf ein Entwurf mit der Website gemeinsam haben, etwa „Wir rechnen direkt mit der Versicherung ab“. */
const GLEICH_ERLAUBT = 3;
const entwurfsreste = (dateien) => alleEntwuerfe().flatMap(({ text, zusatz }) => {
  const suche = [...new Set(saetze([text, zusatz]).map(kernstueck).filter((s) => s.length >= 30))];
  return [...dateien].flatMap(([name, inhalt]) => {
    const da = inhalt.includes(text.slug) ? [text.slug] : suche.filter((s) => inhalt.includes(s));
    return da[0] === text.slug || da.length > GLEICH_ERLAUBT ? [`${name}: Entwurf „${text.slug}“ steht im normalen Build: „${da[0].slice(0, 70)}“`] : [];
  });
});

const pruefe = (seiten, sitemap) => {
  const funde = [];
  let gesucht = 0;
  const texte = [
    ['/wissen', [TITEL, EINLEITUNG, FRAGEN, BETRIEB, NACHSCHLAGEN.map((n) => n.titel), STELLEN.map((s) => [s.teil, s.frage, s.antwort]), WOERTER.map((w) => [w.wort, w.text]),
      BEREICHE.map((b) => [b.titel, b.worum]), ARTIKEL.map((a) => [a.cardTitle, a.cardDescription]), faqsByRoute['/wissen']]],
    ...ARTIKEL.map((a) => [a.path, [a.title, a.introAnswer, a.definition, a.whenItPays, a.process, a.kosten, a.costFactors, a.tips, a.mistakes, a.faqs, Object.values(a.unterzeile), Object.values(a.namen ?? {}), a.vertiefung, a.quellen, BETRIEB, werkzeugVon(a).texte]]),
  ];
  for (const [route, daten] of texte) {
    const html = seiten.get(route);
    if (!html) { funde.push(`${route}: Seite fehlt in dist/`); continue; }
    const text = textVon(html);
    for (const s of saetze(daten)) { gesucht += 1; if (!text.includes(glatt(s))) funde.push(`${route}: steht nicht im HTML: „${s.slice(0, 90)}“`); }
    if ((html.match(/<h1\b/g) ?? []).length !== 1) funde.push(`${route}: braucht genau eine h1`);
    for (const k of klebt(html)) funde.push(`${route}: Ohne Gestaltung klebt eine Zahl am Nachbarn: „${k}“`);
    for (const v of verblasst(html)) funde.push(`${route}: Vor der App unsichtbar oder verschoben: ${v}`);
    for (const [, slug, zeile] of hauptteil(html).matchAll(/<a\b[^>]*data-artikel="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) if (zeile.split('Lesezeit').length !== 2) funde.push(`${route}: Lesezeit steht ${zeile.split('Lesezeit').length - 1}-mal im Eintrag ${slug}`);
  }

  // Links: Ziel vorhanden, Stelle vorhanden, jeder Artikel von außen erreichbar.
  const vonAussen = new Set();
  let links = 0;
  for (const [route, html] of seiten) {
    for (const [, roh] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const url = new URL(roh.replace(/&amp;/g, '&'), `${URSPRUNG}${route}`);
      if (url.origin !== URSPRUNG || !/^\/wissen(\/|$)/.test(url.pathname)) continue;
      links += 1;
      const ziel = seiten.get(url.pathname);
      if (!ziel) { funde.push(`${route}: Link auf ${url.pathname}, die Seite gibt es nicht`); continue; }
      if (url.hash && !ziel.includes(` id="${decodeURIComponent(url.hash.slice(1))}"`)) funde.push(`${route}: Link auf ${url.pathname}${url.hash}, die Stelle gibt es nicht`);
      if (!/^\/wissen(\/|$)/.test(route)) vonAussen.add(url.pathname);
    }
  }
  for (const a of ARTIKEL) if (ausgangslage(a.werkzeug) && !(seiten.get(a.path) ?? '').includes(ausgangslage(a.werkzeug))) funde.push(`${a.path}: Das Werkzeug „${a.werkzeug.art ?? a.werkzeug}“ steht nicht in seiner Ausgangslage`);
  for (const a of ARTIKEL) if (!a.entwurf && !vonAussen.has(a.path)) funde.push(`${a.path}: kein Link von einer Seite außerhalb des Wissensbereichs`);

  // Erster Inhalt: Ein Flash-Guard zu viel, und am Telefon bleibt es wieder sekundenlang weiß. Einer zu wenig, und die Seite blitzt.
  for (const [route, html] of seiten) {
    const steht = /^\/wissen(\/|$)/.test(route);
    const [guards, merker] = [/<script data-prerender-guard/g, /<script data-inhalt-steht/g].map((m) => (html.match(m) ?? []).length);
    if (guards !== (steht ? 0 : 1) || merker !== (steht ? 1 : 0)) funde.push(`${route}: ${guards} Flash-Guards, ${merker} stehende Inhalte, erwartet ${steht ? '0 und 1' : '1 und 0'}`);
    if (!steht) continue;
    if (MIT_ENTWUERFEN && !/<meta name="robots" content="noindex/.test(html)) funde.push(`${route}: Build mit Entwürfen, aber Suchmaschinen sind nicht ausgesperrt`);
    if (/<video\b/.test(html)) funde.push(`${route}: Ein Video lädt vor der App`);
    // Die App lädt erst nach dem großen Foto. Das Skript muss dieselbe Datei nennen wie die übrigen Seiten im <head>.
    if (/<script type="module"|<link rel="modulepreload"/.test(html)) funde.push(`${route}: Die App lädt vor dem Foto`);
    const app = /<script type="module"[^>]*src="([^"]+)"/.exec(seiten.get('/') ?? '')?.[1];
    if (!app || !(/<script data-inhalt-steht[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1] ?? '').includes(app)) funde.push(`${route}: Das Startskript lädt die App ${app ?? '?'} nicht`);
    if (!/<img[^>]*fetchpriority="high"/.test(html)) funde.push(`${route}: Kein Foto mit Vorrang, die App wartete auf nichts`);
    const [kopf, ...darunter] = html.split('class="wi-kulisse"').slice(1);
    const dateien = (bild) => [...(bild ?? '').matchAll(/\bsrc(?:set)?="([^"]+)"/g)].map((m) => m[1]).join(', ') || 'keines';
    const vorn = dateien((html.match(/<picture\b[\s\S]*?<\/picture>/g) ?? []).find((b) => b.includes('fetchpriority="high"')));
    const hinten = dateien(/^[^>]*><div[\s\S]*?(<picture\b[\s\S]*?<\/picture>)/.exec(kopf ?? '')?.[1]);
    if (hinten !== vorn) funde.push(`${route}: Foto hinter dem Kopf: ${hinten}, davor: ${vorn}`);
    if (darunter.some((k) => !/^[^>]*><\/div>/.test(k))) funde.push(`${route}: Ein Foto hinter einem Abschnitt weiter unten lädt vor der App`);
  }

  // Bilder und Angaben für Suchergebnis und Teilen.
  const gibtEs = (adresse) => adresse.startsWith(`${URSPRUNG}/`) && fs.existsSync(path.join(DIST, new URL(adresse).pathname));
  const vorschau = new Map();
  for (const route of ['/wissen', ...ARTIKEL.map((a) => a.path)]) {
    const html = seiten.get(route) ?? '';
    const fotos = new Set([...hauptteil(html).matchAll(/\bsrc(?:set)?="(\/[^"]+)"/g)].flatMap(([, s]) => s.split(',').map((x) => x.trim().split(' ')[0])));
    for (const f of fotos) if (!fs.existsSync(path.join(DIST, f))) funde.push(`${route}: Foto gibt es nicht als Datei: ${f}`);
    for (const feld of ['property="og:image"', 'name="twitter:image"']) {
      const bild = html.match(new RegExp(`<meta ${feld} content="([^"]+)"`))?.[1] ?? '';
      if (!gibtEs(bild)) funde.push(`${route}: ${feld} zeigt auf keine Datei der Website (${bild.slice(0, 90) || 'leer'})`);
      else if (feld.includes('og:') && vorschau.has(bild) && !ARTIKEL.some((a) => a.entwurf && a.path === route)) funde.push(`${route}: gleiches Vorschaubild wie ${vorschau.get(bild)}`);
      else if (feld.includes('og:')) vorschau.set(bild, route);
    }
  }
  for (const a of ARTIKEL) {
    const html = seiten.get(a.path) ?? '';
    const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((s) => s['@type'] === 'Article');
    if (!schema) { funde.push(`${a.path}: Article-Schema fehlt`); continue; }
    if (!schema.image?.length || !schema.image.every(gibtEs)) funde.push(`${a.path}: Foto im Schema gibt es nicht (${schema.image})`);
    if (schema.dateModified !== a.stand) funde.push(`${a.path}: Schema nennt ${schema.dateModified}, der Artikel ${a.stand}`);
    const text = textVon(html);
    for (const angabe of [datum(a.stand), `${lesezeit(a)} Lesezeit`]) if (!text.includes(glatt(angabe))) funde.push(`${a.path}: „${angabe}“ steht nicht auf der Seite`);
    if (!a.entwurf && !new RegExp(`<loc>${URSPRUNG}${a.path}</loc>\\s*<lastmod>${a.stand}</lastmod>`).test(sitemap)) funde.push(`${a.path}: Sitemap nennt nicht ${a.stand}`);
  }
  // Nichts gefunden heißt nur dann „ok“, wenn auch wirklich etwas geprüft wurde.
  if (gesucht < 400 || links < 100) funde.push(`zu wenig geprüft: ${gesucht} Sätze, ${links} Links`);
  return { funde, gesucht, links };
};

if (!fs.existsSync(DIST)) { console.error(`[check-wissen-html] ${DIST_ORDNER}/ fehlt, erst bauen.`); process.exit(1); }
const seiten = seitenLesen();
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');

if (process.argv.includes('--gegenprobe')) {
  // Baut je einen Fehler ein. Jeder muss gemeldet werden, sonst prüft der Wächter ins Leere.
  const mit = (route, alt, neu) => { const s = new Map(seiten); const html = s.get(route); if (!html.includes(alt)) throw new Error(`Gegenprobe: „${alt}“ fehlt auf ${route}`); s.set(route, html.split(alt).join(neu)); return s; };
  const artikel = ARTIKEL[0].path;
  const ohneLinks = new Map([...seiten].map(([r, h]) => [r, r.startsWith('/wissen') ? h : h.split('href="/wissen/farbtongenauigkeit"').join('href="/kontakt"')]));
  const proben = {
    'verborgenes Fachwort fehlt': pruefe(mit('/wissen', 'Kathodische Tauchlackierung', ''), sitemap),
    'Stelle fehlt': pruefe(mit('/wissen', 'id="fachwoerter"', 'id="worte"'), sitemap),
    'Link ins Leere': pruefe(mit('/', 'href="/wissen/innenaufbereitung"', 'href="/wissen/innen"'), sitemap),
    'fremdes Vorschaubild': pruefe(mit(artikel, '/assets/teilen/wissen-', '/assets/teilen/fehlt-'), sitemap),
    'gleiches Vorschaubild': pruefe(mit(artikel, 'wissen-was-ist-autoaufbereitung.jpg', 'wissen-uebersicht.jpg'), sitemap),
    'Handyfassung eines Fotos fehlt': pruefe(mit(artikel, '-1200.webp', '-1199.webp'), sitemap),
    'altes Datum im Schema': pruefe(mit(artikel, `"dateModified":"${ARTIKEL[0].stand}"`, '"dateModified":"2020-01-01"'), sitemap),
    'altes Datum in der Sitemap': pruefe(seiten, sitemap.split(ARTIKEL[0].stand).join('2020-01-01')),
    'Artikel ohne Link von außen': pruefe(ohneLinks, sitemap),
    'zweite h1': pruefe(mit(artikel, '<h1', '<h1></h1><h1'), sitemap),
    'Flash-Guard im Wissensbereich': pruefe(mit(artikel, 'data-inhalt-steht', 'data-prerender-guard'), sitemap),
    'Flash-Guard fehlt anderswo': pruefe(mit('/kontakt', 'data-prerender-guard', 'data-weg'), sitemap),
    'App lädt vor dem Foto': pruefe(mit(artikel, '</head>', '<script type="module" src="/assets/index.js"></script></head>'), sitemap),
    'Zahl klebt am Nachbarn': pruefe(mit(artikel, `${ARTIKEL[0].stand.slice(0, 4)}</span> `, `${ARTIKEL[0].stand.slice(0, 4)}</span>`), sitemap),
    'Startskript mit falscher App': pruefe(mit(artikel, '"/assets/index-', '"/assets/alt-'), sitemap),
    'Block halb eingeblendet': pruefe(mit(artikel, `data-auftritt="${ARTIKEL[0].slug}-betrieb"`, `data-auftritt="${ARTIKEL[0].slug}-betrieb" style="opacity: 0.4"`), sitemap),
    'Block noch verschoben': pruefe(mit(artikel, `data-auftritt="${ARTIKEL[0].slug}-betrieb"`, `data-auftritt="${ARTIKEL[0].slug}-betrieb" style="opacity: 1; transform: translateY(12px)"`), sitemap),
    'Werkzeug mitten in der Vorführung': pruefe(mit(ARTIKEL.find((a) => a.werkzeug === 'flaeche').path, 'data-art="spot"', 'data-art="ganz"'), sitemap),
    'Lesezeit doppelt': pruefe(mit('/wissen', `${lesezeit(ARTIKEL[0])} Lesezeit`.replace('\u00a0', '&nbsp;'), `${lesezeit(ARTIKEL[0])} Lesezeit, 9 Min. Lesezeit`), sitemap),
  };
  if (!MIT_ENTWUERFEN) {
    const [{ text }] = alleEntwuerfe();
    proben['Entwurf im JavaScript'] = { funde: entwurfsreste(new Map([['assets/probe.js', `const a={x:"${[...text.definition, ...text.tips].join('",y:"')}"}`]])) };
    proben['Adresse eines Entwurfs'] = { funde: entwurfsreste(new Map([['suchindex.json', `{"p":"${text.path}"}`]])) };
  }
  // Nur NEUE Funde zählen, sonst bestünde jede Probe, sobald ohnehin etwas gemeldet wird.
  const vorher = new Set(pruefe(seiten, sitemap).funde);
  const neu = Object.entries(proben).map(([name, { funde }]) => [name, funde.find((f) => !vorher.has(f))]);
  const stumm = neu.filter(([, fund]) => !fund);
  for (const [name, fund] of neu) console.log(`  ${fund ? '✓' : '✗'} ${name}: ${fund ?? 'NICHT gemeldet'}`);
  console.log(`[check-wissen-html] Gegenprobe: ${Object.keys(proben).length - stumm.length} von ${Object.keys(proben).length} Fehlern gemeldet.`);
  process.exit(stumm.length ? 1 : 0);
}

const { funde, gesucht, links } = pruefe(seiten, sitemap);
if (!MIT_ENTWUERFEN) funde.push(...entwurfsreste(dateienLesen()));
if (funde.length) {
  console.error(`\n[check-wissen-html] BUILD ABGEBROCHEN: ${funde.length} Funde im Wissensbereich\n`);
  for (const f of funde.slice(0, 30)) console.error(`  - ${f}`);
  if (funde.length > 30) console.error(`  … und ${funde.length - 30} weitere`);
  process.exit(1);
}
const n = ARTIKEL.filter((a) => a.entwurf).length;
console.log(`[check-wissen-html] ok: ${ARTIKEL.length} Artikel und Übersicht (Title ${META.titel.length} Zeichen), ${gesucht} Sätze und ${links} Links geprüft, alles im ausgelieferten HTML. ${n ? `Darunter ${n} Entwürfe.` : `Von ${alleEntwuerfe().length} Entwürfen steht nichts im Build.`}`);
