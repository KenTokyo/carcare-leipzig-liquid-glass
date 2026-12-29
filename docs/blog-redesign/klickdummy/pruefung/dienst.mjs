// Browser für alle Prüfungen des Klick-Dummys. Je Lauf ein eigener Browser: Unter Windows bleiben Aufnahmen stehen, sobald
// derselbe Browser mehrere Seiten offen hat. Höchstens fünf zugleich.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

export const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const DATEI = path.join(WURZEL, 'output/blog-klickdummy/blog-klickdummy.html');
const EINZELN = path.join(WURZEL, 'output/blog-klickdummy/.lager/ansicht.html');
export const warte = (ms) => new Promise((r) => { setTimeout(r, ms); });

/** Die Ansicht ohne Rahmen, aus der fertigen Datei geholt: geprüft wird, was auch gezeigt wird. */
export const ansichtHolen = () => {
  const inhalt = readFileSync(DATEI, 'utf8').match(/<script type="application\/json" id="inhalt">([\s\S]*?)<\/script>/)[1];
  mkdirSync(path.dirname(EINZELN), { recursive: true });
  writeFileSync(EINZELN, JSON.parse(inhalt));
};

// Gegenprobe: baut absichtlich Fehler ein (Verzeichnis weg, Schrift zu hell, Abschnitt zu breit, Foto dahinter
// fast weg, Scrollbalken im Handy). Dann MÜSSEN Rundgang, Kulisse und Rahmen Funde melden.
const FEHLER = '.wi-weg, .wi-ortszeile { visibility: hidden !important; } main p { color: #b9bec6 !important; } .wi-kulisse img { opacity: 0.02; } #definition, #aufbereitung { width: 130vw !important; } html { scrollbar-width: auto !important; } html::-webkit-scrollbar { display: block !important; width: 17px; }';

export async function mitSeite({ breite, hoehe, schaerfe = 1, rahmen = false, anker = '', balken = false, fehler }, arbeit) {
  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 30000, ignoreDefaultArgs: ['--hide-scrollbars'], args: [...(balken ? [] : ['--hide-scrollbars']), '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const [seite] = await browser.pages();
    const wo = `${rahmen ? 'Rahmen ' : ''}${breite} px`;
    seite.on('pageerror', (e) => fehler.push(`${wo}: Skriptfehler ${String(e.message ?? e).slice(0, 200)}`));
    seite.on('console', (m) => { if (['error', 'warn'].includes(m.type()) && !/GPU stall|swiftshader|WebGL/i.test(m.text())) fehler.push(`${wo}: Konsole ${m.text().slice(0, 200)}`); });
    seite.on('request', (a) => { if (/^https?:/.test(a.url())) fehler.push(`${wo}: Netzabruf ${a.url().slice(0, 120)}`); });
    // Windows meldet am Rechner des Auftraggebers „Bewegung verringern“. Der Klick-Dummy muss sich trotzdem bewegen.
    await seite.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await seite.setViewport({ width: breite, height: hoehe, deviceScaleFactor: schaerfe, isMobile: !rahmen && breite < 700, hasTouch: !rahmen && breite < 1024 });
    await seite.goto(pathToFileURL(rahmen ? DATEI : EINZELN).href + anker, { waitUntil: 'load', timeout: 20000 });
    if (process.env.GEGENPROBE) for (const f of seite.frames()) await f.addStyleTag({ content: FEHLER });
    await warte(1500);
    return await arbeit(seite);
  } finally { await browser.close(); }
}

export const oeffne = async (seite, id) => { await seite.evaluate((ziel) => window.postMessage({ cc: 1, gehe: ziel, sofort: true }, '*'), id); await warte(450); };
