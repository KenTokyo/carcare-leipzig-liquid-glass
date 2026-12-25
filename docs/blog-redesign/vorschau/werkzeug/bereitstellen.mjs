// BEREITSTELLEN: bringt die gebaute Vorschau unter eine eigene Adresse, die in jedem Browser ohne Anmeldung aufgeht.
//   npx tsx docs/blog-redesign/vorschau/werkzeug/bereitstellen.mjs            lädt hoch und prüft die Adresse
//   npx tsx docs/blog-redesign/vorschau/werkzeug/bereitstellen.mjs --pruefen  prüft nur
//
// Eigenes Vercel-Projekt im OALAB-Konto: Live-Seite, Testseite und Git bleiben unberührt. Hochladen nur, wenn der User es möchte:
// Wer die Adresse kennt, sieht alles, auch „Konzept“ und „Themen“. Interne Fragen zum Kunden gehören deshalb nur in die Notizseite im Hub.
//
// Hochgeladen wird die fertige Ausgabe (Build Output API von Vercel). Beim Bau auf dem Server fehlten die Kopfzeilen aus vercel.json.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md): Sie vergleicht Dateien, nicht das
// Aussehen. Ob die Seite dort auch läuft, zeigt  VORSCHAU_ADRESSE=<adresse> npx tsx docs/blog-redesign/vorschau/werkzeug/pruefen.mjs
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as warte } from 'node:timers/promises';
import { VORSCHAU as ADRESSE } from '../inhalt/verweise.mjs';
import { VORSCHAU as QUELLE } from './dienst.mjs';

const PROJEKT = new URL(ADRESSE).hostname.split('.')[0];
const KONTO = 'oalabs-projects';
const KOPFZEILEN = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

function ladeHoch() {
  // Außerhalb des Projektordners: So hängt Vercel keine Angaben aus Git an.
  const ordner = mkdtempSync(path.join(tmpdir(), 'blog-vorschau-'));
  try {
    const ausgabe = path.join(ordner, '.vercel/output');
    cpSync(QUELLE, path.join(ausgabe, 'static'), { recursive: true });
    writeFileSync(path.join(ausgabe, 'config.json'), JSON.stringify({ version: 3, routes: [{ src: '/.*', headers: KOPFZEILEN, continue: true }, { handle: 'filesystem' }] }));
    execFileSync('vercel', ['deploy', '--prebuilt', '--prod', '--yes', '--cwd', ordner, '--project', PROJEKT, '--scope', KONTO], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000 });
  } catch (e) {
    throw new Error(`Hochladen fehlgeschlagen: ${e.stderr?.toString().trim().slice(-600) || e.message}`);
  } finally { rmSync(ordner, { recursive: true }); }
}

/** Holt eine Datei wie ein fremder Browser, ohne Anmeldung, und vergleicht sie Byte für Byte. */
async function fund(datei) {
  try {
    const antwort = await fetch(`${ADRESSE}/${datei === 'index.html' ? '' : datei}`, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
    const inhalt = Buffer.from(await antwort.arrayBuffer());
    if (antwort.status !== 200) return `${datei}: Status ${antwort.status}`;
    if (!antwort.headers.get('x-robots-tag')?.includes('noindex')) return `${datei}: ohne Sperre für Suchmaschinen`;
    return inhalt.equals(readFileSync(path.join(QUELLE, datei))) ? null : `${datei}: Inhalt weicht ab`;
  } catch (e) { return `${datei}: ${e.message}`; }
}

const dateien = readdirSync(QUELLE, { recursive: true }).filter((d) => statSync(path.join(QUELLE, d)).isFile());
const vergleiche = async () => (await Promise.all(dateien.map(fund))).filter(Boolean);
let funde;
if (process.argv.includes('--pruefen')) funde = await vergleiche();
else {
  ladeHoch();
  // Die Adresse zeigt erst nach einigen Sekunden auf die neue Fassung, einzelne Dateien noch etwas später.
  for (let i = 0; i < 15 && await fund('index.html'); i += 1) await warte(1500);
  for (let i = 0; i < 4 && (i === 0 || funde.length); i += 1) { if (i) await warte(2000); funde = await vergleiche(); }
}
console.log(funde.length ? `✗ ${funde.length} von ${dateien.length} Dateien mit Fund\n${funde.slice(0, 20).join('\n')}` : `✓ ${dateien.length} Dateien ohne Anmeldung erreichbar, gleich und für Suchmaschinen gesperrt: ${ADRESSE}`);
process.exitCode = funde.length ? 1 : 0;
