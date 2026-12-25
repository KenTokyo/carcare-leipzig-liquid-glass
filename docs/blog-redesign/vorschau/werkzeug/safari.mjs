// SAFARI: vergleicht Lage und Größe aller Elemente zwischen Chrome und WebKit, der Technik von Safari, in allen Ansichten.
//   npx tsx docs/blog-redesign/vorschau/werkzeug/safari.mjs [ordner für Bilder]      (nur am Mac mit Xcode-Werkzeugen, etwa 20 s)
//   GEGENPROBE=1 …  stellt in WebKit einen bekannten Fehler her und muss Funde melden
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
//  1. Alles, was gleich groß an derselben Stelle steht und nur anders aussieht: Weichzeichner, Farben, Haarlinien. Dafür die Bilder ansehen.
//  2. Fehler, die beide Browser gleich zeigen. Die findet pruefen.mjs.
//  3. Finger, eingeblendete Leisten und ältere Versionen: Gemessen wird das WebKit dieses Macs.
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { mitBrowser, oeffne } from './dienst.mjs';

const FENSTER = [[390, 664], [1440, 900]];
const TOLERANZ = 3;
const LAGE = `
${process.env.GEGENPROBE ? "if (navigator.vendor.startsWith('Apple')) { const s = document.createElement('style'); s.textContent = '.gruppen fieldset { display: grid }'; document.head.append(s); }" : ''}
await document.fonts.ready;
await new Promise((r) => setTimeout(r, 400));
const v = document.querySelector('[data-ansicht]:not([hidden])');
// Vom Seitenrand aus gerechnet: Der nächste Bezugspunkt wechselt, sobald ein Block sich beim Rollen bewegt
const links = (e) => { let x = e.offsetLeft; for (let p = e.offsetParent; p; p = p.offsetParent) x += p.offsetLeft + p.clientLeft; return x; };
const alle = [...document.querySelectorAll(':is(.seitenkopf, .abschluss, .vleiste, .mobilleiste) *'), ...v.querySelectorAll('*')];
return JSON.stringify({ ansicht: v.dataset.ansicht, fehler: window.__fehler ?? [], liste: alle.map((e) => {
  if (!(e instanceof HTMLElement) || /^(BR|OPTION|SOURCE|TEMPLATE|SCRIPT)$/.test(e.tagName) || !e.checkVisibility()) return null;
  if (/^(inline|contents)$/.test(getComputedStyle(e).display)) return null;
  return [e.tagName.toLowerCase() + (e.classList[0] ? '.' + e.classList[0] : '') + ' „' + (e.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 36) + '“', links(e), e.offsetWidth, e.offsetHeight];
}) });`;

const bilder = process.argv[2] ? path.resolve(process.argv[2]) : null;
if (bilder) mkdirSync(bilder, { recursive: true });
const quelle = path.join(path.dirname(fileURLToPath(import.meta.url)), 'safari.swift');
const programm = path.join(tmpdir(), 'blog-vorschau-safari');
if (!existsSync(programm) || statSync(programm).mtimeMs < statSync(quelle).mtimeMs) execFileSync('swiftc', ['-O', '-suppress-warnings', '-o', programm, quelle], { stdio: 'inherit' });
const ablage = mkdtempSync(path.join(tmpdir(), 'blog-safari-'));
writeFileSync(path.join(ablage, 'lage.js'), LAGE);

const funde = [];
let gemessen = 0;
try {
  await mitBrowser(async ({ browser, basis }) => {
    const start = await oeffne(browser, basis, { breite: 1440, hoehe: 900 });
    const ansichten = await start.evaluate(() => [...document.querySelectorAll('[data-ansicht]')].map((e) => e.dataset.ansicht));
    await Promise.all(FENSTER.map(async ([breite, hoehe]) => {
      const auftraege = ansichten.map((a) => `${a}-${breite},${breite},${hoehe},${basis}#${a}`);
      const { stdout } = await promisify(execFile)(programm, [path.join(ablage, 'lage.js'), bilder ?? '-', ...auftraege], { maxBuffer: 64 * 1048576 });
      const safari = new Map(stdout.trim().split('\n').map((z) => z.split('\t')));
      await Promise.all(ansichten.map(async (a) => {
        const wo = `${a}, ${breite} px`;
        const roh = safari.get(`${a}-${breite}`);
        if (!roh?.startsWith('{')) { funde.push(`${wo}: Safari ${roh ?? 'ohne Antwort'}`); return; }
        const s = JSON.parse(roh);
        const seite = await oeffne(browser, `${basis}#${a}`, { breite, hoehe, ruhig: false });
        const c = JSON.parse(await seite.evaluate(`(async () => {${LAGE}})()`));
        await seite.close();
        s.fehler.forEach((f) => funde.push(`${wo}: Skriptfehler in Safari, ${f}`));
        if (s.ansicht !== a || c.ansicht !== a || s.liste.length !== c.liste.length) { funde.push(`${wo}: Aufbau ungleich (${c.ansicht}/${s.ansicht}, ${c.liste.length}/${s.liste.length})`); return; }
        c.liste.forEach((x, i) => {
          const y = s.liste[i];
          if (!x && !y) return;
          gemessen += 1;
          if (!x || !y) { funde.push(`${wo}: nur in ${x ? 'Chrome' : 'Safari'} sichtbar, ${(x ?? y)[0]}`); return; }
          const [seitlich, breit, hoch] = [1, 2, 3].map((k) => y[k] - x[k]);
          if (Math.max(Math.abs(seitlich), Math.abs(breit), Math.abs(hoch)) > TOLERANZ) funde.push(`${wo}: ${x[0]} in Safari ${seitlich} px versetzt, ${breit} px breiter, ${hoch} px höher`);
        });
      }));
    }));
  });
} finally { rmSync(ablage, { recursive: true }); }
console.log(`${gemessen} Elemente in ${FENSTER.length} Breiten verglichen`);
console.log(funde.length ? `✗ ${funde.length} Abweichungen\n${funde.slice(0, 30).map((f) => `    ${f}`).join('\n')}` : '✓ Safari und Chrome zeigen dieselbe Aufteilung');
process.exitCode = funde.length || !gemessen ? 1 : 0;
