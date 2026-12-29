// Browser für `npm run wissen`. Je Lauf ein eigener: Unter Windows bleiben Aufnahmen stehen, sobald derselbe Browser
// mehrere Seiten offen hat. Höchstens fünf zugleich (scripts/check-wissen.mjs).
import puppeteer from 'puppeteer';

export const UEBERSICHT = '/wissen';
export const warte = (ms) => new Promise((r) => { setTimeout(r, ms); });

let basis = '';
export const setzeBasis = (b) => { basis = b; };
export const adresseVon = (pfad) => basis + pfad;

// Gegenprobe: baut absichtlich Fehler ein (Verzeichnis weg, Schrift zu hell, Abschnitt zu breit, Foto dahinter fast weg).
// Dann MÜSSEN Rundgang und Kulisse Funde melden.
const FEHLER = '.wi-weg, .wi-ortszeile { visibility: hidden !important; } main p { color: #b9bec6 !important; } .wi-kulisse img { opacity: 0.02; } #definition, #aufbereitung { width: 130vw !important; }';

/**
 * `geduldet`: Adressen, deren Ausfall die Prüfung selbst herbeiführt. `neuLaden`: Zurück lädt eine verlassene Seite neu, wie auf
 * einem Handy mit knappem Speicher. Sonst holt der Browser sie fertig aus dem Speicher. Nur wo nötig, denn Chrome meldet in dieser
 * Einstellung die vorgeladene Schrift ab der zweiten Seite fälschlich als unbenutzt.
 */
export async function mitSeite({ breite, hoehe, schaerfe = 1, fehler, geduldet, neuLaden = false }, arbeit) {
  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 30000, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(neuLaden ? ['--disable-features=BackForwardCache'] : [])] });
  try {
    const [seite] = await browser.pages();
    const wo = `${breite} px`;
    const eigen = (url) => !/^https?:/.test(url) || url.startsWith(basis);
    // Den Artikel „gibt-es-nicht“ ruft `adressen` absichtlich auf. Ein echter Server antwortet dort mit 404, `vite preview` mit 200.
    // Auf der Blog-Testseite fehlt der Versand der Formulare mit Absicht (bereitstellen.mjs), nur dort ist die 404 dafür kein Fund.
    const ohneVersand = /\/\/carcare-blog-vorschlag\./.test(basis);
    const gewollt = (url) => url.endsWith('/gibt-es-nicht') || (ohneVersand && url === `${basis}/api/anfrage`) || Boolean(geduldet?.test(url));
    seite.on('pageerror', (e) => fehler.push(`${wo}: Skriptfehler ${String(e.message ?? e).slice(0, 200)}`));
    seite.on('console', (m) => { if (['error', 'warn'].includes(m.type()) && !/GPU stall|swiftshader|WebGL/i.test(m.text()) && !gewollt(m.location().url ?? '')) fehler.push(`${wo}, ${seite.url().replace(basis, '')}: Konsole ${m.text().slice(0, 200)}`); });
    seite.on('request', (a) => { if (!eigen(a.url())) fehler.push(`${wo}: Abruf bei einem fremden Anbieter ${a.url().slice(0, 120)}`); });
    seite.on('response', (a) => { if (a.status() >= 400 && !gewollt(a.url())) fehler.push(`${wo}: Antwort ${a.status()} für ${a.url().replace(basis, '').slice(0, 120)}`); });
    // Windows meldet am Rechner des Users „Bewegung verringern“. Die Seite muss sich trotzdem bewegen (CLAUDE.md).
    await seite.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await seite.evaluateOnNewDocument('window.__CC_NO_PRELOADER__ = true;');
    await seite.setViewport({ width: breite, height: hoehe, deviceScaleFactor: schaerfe, isMobile: breite < 700, hasTouch: breite < 1024 });
    return await arbeit(seite);
  } finally { await browser.close(); }
}

/** Ruft eine Adresse neu auf, wie jemand, der von außen kommt. `stil` gilt nur für diesen Aufruf. */
export const oeffne = async (seite, pfad, stil = '') => {
  await seite.goto('about:blank');
  // Mit Referer, denn auf der Blog-Testseite führt die Adresse ohne Pfad sonst auf /wissen statt auf die Startseite.
  await seite.goto(basis + pfad, { waitUntil: 'load', timeout: 20000, referer: `${basis}/` });
  // Im Wissensbereich steht die Überschrift schon vor der App da (lib/erstaufbau.ts). Die Ortszeile gibt es erst mit ihr.
  await seite.waitForFunction(() => document.querySelector('main h1') && (!document.querySelector('script[data-inhalt-steht]') || document.querySelector('[data-ortszeile]')), { timeout: 8000, polling: 50 });
  const css = stil + (process.env.GEGENPROBE ? FEHLER : '');
  if (css) await seite.addStyleTag({ content: css });
  await warte(450);
};
