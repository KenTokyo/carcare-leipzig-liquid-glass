// BEREITSTELLEN: bringt die gebaute Website mit der neuen Wissensseite auf die Blog-Testseite (eigene Adresse, ohne Anmeldung).
//   npm run blog-testseite                  packt, lädt hoch und prüft die Adresse
//   npm run blog-testseite -- --ansehen     packt und zeigt sie nur am Rechner (http://localhost:4402)
//   npm run blog-testseite -- --pruefen     vergleicht nur, was online steht
//
// Bis 2026-12-29 lag dort der Entwurf (output/blog-vorschau). Seit dem Einbau ist es die echte Website aus dist/, also genau das,
// was später live geht, mit drei Unterschieden: für Suchmaschinen gesperrt, die Adresse ohne Pfad führt auf /wissen, und
// Formulare verschicken nichts (die Funktion /api/anfrage gibt es dort nicht).
//
// Eigenes Vercel-Projekt im OALAB-Konto: Live-Seite, Testseite `test` und Git bleiben unberührt. Hochladen nur, wenn der User es
// möchte. Braucht die Vercel-CLI. Ist sie abgemeldet, startet in einem Terminal die Anmeldung, bestätigt wird sie im Browser.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md): Sie vergleicht Dateien, Status und
// Weiterleitungen, nicht das Aussehen und nicht die Bedienung. Das prüft  ADRESSE=<adresse> npm run wissen.
// `--ansehen` bildet die Regeln von Vercel nur nach. Ob Vercel sie genauso versteht, zeigt erst die Prüfung nach dem Hochladen.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as warte } from 'node:timers/promises';
import { MIT_ENTWUERFEN } from '../../../../scripts/lib/dist-ordner.mjs';
import { pruefeDistStand } from '../../../../scripts/lib/dist-stand.mjs';
import { VORSCHAU as ADRESSE } from '../inhalt/verweise.mjs';
import { WURZEL } from './dienst.mjs';

const PROJEKT = new URL(ADRESSE).hostname.split('.')[0];
const KONTO = 'oalabs-projects';
const START = '/wissen';
const KOPFZEILEN = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Referrer-Policy': 'same-origin', 'X-Content-Type-Options': 'nosniff' };
const DIST = path.join(WURZEL, 'dist');
if (MIT_ENTWUERFEN) { console.error('[blog-testseite] Mit WISSEN_ENTWUERFE=1 wird nichts hochgeladen. Artikelentwürfe zeigt npm run wissen-entwuerfe.'); process.exit(1); }

const dateienIn = (ordner) => readdirSync(ordner, { recursive: true }).map((d) => String(d).replaceAll('\\', '/')).filter((d) => statSync(path.join(ordner, d)).isFile());
/** `wissen/index.html` → `wissen`: dieselben Adressen wie auf der Website. */
const alsAdresse = (datei) => (datei === 'index.html' ? '' : datei.replace(/\/index\.html$/, ''));
/** Die acht alten Adressen des Wissensbereichs, aus vercel.json. Die der alten Joomla-Seite braucht hier niemand. */
const alteAdressen = JSON.parse(readFileSync(path.join(WURZEL, 'vercel.json'), 'utf8')).redirects.filter((r) => r.destination.startsWith(START) && r.source.startsWith('/autoaufbereitung-wissen'));

const regeln = [
  { src: '/.*', headers: KOPFZEILEN, continue: true },
  // Wer die Adresse öffnet, will die Wissensseite sehen. Wer dort aufs Logo klickt, bringt einen Referer mit und bekommt die Startseite.
  { src: '^/$', missing: [{ type: 'header', key: 'referer' }], status: 307, headers: { Location: START } },
  ...alteAdressen.map((r) => ({ src: `^${r.source}/?$`, status: 301, headers: { Location: r.destination } })),
  { src: '^/(.+)/$', status: 308, headers: { Location: '/$1' } }, // `/wissen/` ist auf der Website erreichbar, hier sonst nicht
  { handle: 'filesystem' },
  { handle: 'error' },
  { src: '^/.*$', status: 404, dest: '/404.html' },
];

/** Legt die fertige Ausgabe im Format von Vercel ab (Build Output API, Version 3). */
function packe(ordner) {
  const ausgabe = path.join(ordner, '.vercel/output');
  rmSync(ausgabe, { recursive: true, force: true });
  cpSync(DIST, path.join(ausgabe, 'static'), { recursive: true });
  const overrides = Object.fromEntries(dateienIn(DIST).filter((d) => d.endsWith('/index.html')).map((d) => [d, { path: alsAdresse(d) }]));
  writeFileSync(path.join(ausgabe, 'config.json'), JSON.stringify({ version: 3, routes: regeln, overrides }));
  return path.join(ausgabe, 'static');
}

/* ---------- Vercel-CLI ---------- */
// Ohne diese Angabe fragt die CLI nach der Anmeldung, ob sie sich aktualisieren soll, und das Hochladen bleibt daran stehen.
process.env.NO_UPDATE_NOTIFIER = '1';
// Unter Windows ist `vercel` eine .cmd-Datei, die startet nur über die Shell.
const vercel = (argumente, optionen = {}) => spawnSync('vercel', argumente.map((a) => (/[\s&]/.test(a) ? `"${a}"` : a)), { shell: process.platform === 'win32', encoding: 'utf8', ...optionen });
const angemeldet = () => { const a = vercel(['whoami'], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 60_000 }); return a.status === 0 && !/logged out/i.test(`${a.stdout}${a.stderr}`); };

function meldeAn() {
  if (angemeldet()) return;
  if (!process.stdin.isTTY) throw new Error('Nicht bei Vercel angemeldet. Dieses Skript in einem Terminal starten, dort öffnet sich die Anmeldung.');
  console.log('Vercel ist auf diesem Rechner abgemeldet. Gleich öffnet sich der Browser: dort mit dem OALAB-Konto anmelden und bestätigen.\nÖffnet er sich nicht, die Adresse unten von Hand aufrufen.');
  vercel(['login'], { stdio: 'inherit' });
  if (!angemeldet()) throw new Error('Die Anmeldung bei Vercel hat nicht geklappt, es wurde nichts hochgeladen.');
}

function ladeHoch() {
  // Außerhalb des Projektordners: So hängt Vercel keine Angaben aus Git an.
  const ordner = mkdtempSync(path.join(tmpdir(), 'blog-testseite-'));
  try {
    packe(ordner);
    const a = vercel(['deploy', '--prebuilt', '--prod', '--yes', '--cwd', ordner, '--project', PROJEKT, '--scope', KONTO], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 600_000 });
    if (a.status !== 0) throw new Error(`Hochladen fehlgeschlagen: ${(a.stderr || a.error?.message || '').trim().slice(-700)}`);
  } finally {
    // Windows hält den Ordner nach dem Hochladen manchmal noch fest (EPERM). Das darf die Prüfung danach nicht verhindern.
    try { rmSync(ordner, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch { console.log(`Der Zwischenordner ließ sich nicht löschen, er kann weg: ${ordner}`); }
  }
}

/* ---------- Prüfung, online und am Rechner dieselbe ---------- */
const hole = (basis, pfad, kopf = {}) => fetch(`${basis}/${pfad}`, { redirect: 'manual', headers: kopf, signal: AbortSignal.timeout(30_000) });

/** Holt eine Datei wie ein fremder Browser und vergleicht sie Byte für Byte. */
async function dateiFund(basis, datei) {
  try {
    const antwort = await hole(basis, alsAdresse(datei).split('/').map(encodeURIComponent).join('/'), { referer: `${basis}/` });
    const inhalt = Buffer.from(await antwort.arrayBuffer());
    if (antwort.status !== 200) return `${datei}: Status ${antwort.status}`;
    if (!antwort.headers.get('x-robots-tag')?.includes('noindex')) return `${datei}: ohne Sperre für Suchmaschinen`;
    return inhalt.equals(readFileSync(path.join(DIST, datei))) ? null : `${datei}: Inhalt weicht ab`;
  } catch (e) { return `${datei}: ${e.message}`; }
}

async function pruefe(basis) {
  const funde = [];
  const offen = dateienIn(DIST);
  const anzahl = offen.length;
  await Promise.all(Array.from({ length: 16 }, async () => { while (offen.length) { const f = await dateiFund(basis, offen.pop()); if (f) funde.push(f); } }));
  const ziel = async (pfad, status, wohin) => {
    const a = await hole(basis, pfad);
    const ort = (a.headers.get('location') ?? '').replace(basis, '');
    if (a.status !== status || ort !== wohin) funde.push(`/${pfad}: ${a.status} ${ort || 'ohne Ziel'} statt ${status} ${wohin}`);
  };
  await ziel('', 307, START);
  for (const r of alteAdressen) await ziel(r.source.slice(1), 301, r.destination);
  await ziel(`${START.slice(1)}/`, 308, START);
  const fremd = await hole(basis, 'wissen/gibt-es-nicht');
  if (fremd.status !== 404 || !/nicht gefunden/i.test(await fremd.text())) funde.push(`unbekannte Adresse: Status ${fremd.status} oder ohne Fehlerseite`);
  return { funde, anzahl };
}

const berichte = ({ funde, anzahl }, wo) => {
  console.log(funde.length ? `✗ ${funde.length} Funde\n${funde.slice(0, 20).join('\n')}` : `✓ ${anzahl} Dateien und ${alteAdressen.length + 3} Adressregeln in Ordnung, für Suchmaschinen gesperrt: ${wo}`);
  process.exitCode = funde.length ? 1 : 0;
};

/* ---------- Am Rechner ansehen: dieselben Regeln, nachgebildet ---------- */
const TYP = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', xml: 'application/xml', txt: 'text/plain; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', ico: 'image/x-icon', woff2: 'font/woff2', mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf' };

function zeige(port) {
  const wurzel = packe(path.join(WURZEL, 'output/blog-testseite'));
  const server = http.createServer((anfrage, antwort) => {
    const pfad = decodeURIComponent(new URL(anfrage.url, 'http://x').pathname);
    const kopf = { ...KOPFZEILEN };
    for (const r of regeln) {
      if (r.handle) break;
      const treffer = new RegExp(r.src).exec(pfad);
      if (r.continue || !treffer || r.missing?.some((m) => anfrage.headers[m.key])) continue;
      antwort.writeHead(r.status, { ...kopf, Location: r.headers.Location.replace('$1', encodeURI(treffer[1] ?? '')) }); antwort.end(); return;
    }
    const kandidaten = [pfad, `${pfad.replace(/\/$/, '')}/index.html`].map((p) => path.join(wurzel, path.normalize(p)));
    const treffer = kandidaten.find((d) => d.startsWith(wurzel) && existsSync(d) && statSync(d).isFile());
    const datei = treffer ?? path.join(wurzel, '404.html');
    const daten = readFileSync(datei);
    Object.assign(kopf, { 'content-type': TYP[path.extname(datei).slice(1)] ?? 'application/octet-stream', 'accept-ranges': 'bytes', 'cache-control': 'no-cache' });
    // Filme holt der Browser stückweise.
    const stueck = treffer && /^bytes=(\d+)-(\d*)$/.exec(anfrage.headers.range ?? '');
    if (!stueck) { antwort.writeHead(treffer ? 200 : 404, kopf); antwort.end(daten); return; }
    const von = Number(stueck[1]);
    const bis = Math.min(stueck[2] ? Number(stueck[2]) : Infinity, daten.length - 1);
    antwort.writeHead(206, { ...kopf, 'content-range': `bytes ${von}-${bis}/${daten.length}` });
    antwort.end(daten.subarray(von, bis + 1));
  });
  return new Promise((fertig, fehler) => { server.once('error', fehler); server.listen(port, 'localhost', () => fertig(`http://localhost:${port}`)); });
}

/* ---------- Ablauf ---------- */
pruefeDistStand();
if (process.argv.includes('--ansehen')) {
  const basis = await zeige(Number(process.env.PORT) || 4402);
  berichte(await pruefe(basis), `${basis}${START}`);
  console.log('Läuft weiter, bis hier Strg + C gedrückt wird.');
} else {
  if (!process.argv.includes('--pruefen')) {
    meldeAn();
    console.log('Lädt hoch (rund 34 MB) …');
    ladeHoch();
    // Die Adresse zeigt erst nach einigen Sekunden auf die neue Fassung, einzelne Dateien noch etwas später.
    for (let i = 0; i < 20 && await dateiFund(ADRESSE, 'wissen/index.html'); i += 1) await warte(1500);
  }
  let ergebnis = await pruefe(ADRESSE);
  for (let i = 0; i < 3 && ergebnis.funde.length && !process.argv.includes('--pruefen'); i += 1) { await warte(4000); ergebnis = await pruefe(ADRESSE); }
  berichte(ergebnis, `${ADRESSE}${START}`);
}
