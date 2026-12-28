// DIENST: kleiner Server für output/blog-vorschau/ und ein Browser dazu, für alle Werkzeuge der Vorschau.
// Freier Port nur auf 127.0.0.1; Server und Browser enden immer mit dem Skript.
// Gegen die offene Adresse statt gegen den Ordner prüfen:  VORSCHAU_ADRESSE=https://… npx tsx …/pruefen.mjs
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

export const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
export const VORSCHAU = path.join(WURZEL, 'output/blog-vorschau');
const TYP = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp4: 'video/mp4' };

export const starteBrowser = () => puppeteer.launch({ headless: true, args: ['--hide-scrollbars'] });

export async function mitBrowser(arbeit) {
  const server = http.createServer(async (anfrage, antwort) => {
    const pfad = decodeURIComponent(new URL(anfrage.url, 'http://x').pathname).replace(/\/$/, '/index.html');
    try {
      const daten = await readFile(path.join(VORSCHAU, path.normalize(pfad)));
      const kopf = { 'content-type': TYP[pfad.split('.').pop()] ?? 'application/octet-stream', 'accept-ranges': 'bytes' };
      // Safari holt Filme stückweise und spielt sie sonst nicht ab.
      const stueck = /^bytes=(\d+)-(\d*)$/.exec(anfrage.headers.range ?? '');
      if (!stueck) { antwort.writeHead(200, kopf); antwort.end(daten); return; }
      const von = Number(stueck[1]);
      const bis = Math.min(stueck[2] ? Number(stueck[2]) : Infinity, daten.length - 1);
      antwort.writeHead(206, { ...kopf, 'content-range': `bytes ${von}-${bis}/${daten.length}` });
      antwort.end(daten.subarray(von, bis + 1));
    } catch { antwort.writeHead(404); antwort.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await starteBrowser();
  const basis = process.env.VORSCHAU_ADRESSE ? new URL('/', process.env.VORSCHAU_ADRESSE).href : `http://127.0.0.1:${server.address().port}/`;
  try { return await arbeit({ browser, basis }); }
  finally { await browser.close(); server.close(); }
}

/** Neue Seite mit Fehlersammler. `ruhig` stellt „weniger Bewegung“ ein, dann stehen alle Blöcke sofort. */
export async function oeffne(browser, adresse, { breite, hoehe, ruhig = true, fehler = [] }) {
  const seite = await browser.newPage();
  const wo = `${breite} px`;
  seite.on('pageerror', (e) => fehler.push(`${wo}: Skriptfehler ${e.message}`));
  seite.on('console', (m) => { if (m.type() === 'error') fehler.push(`${wo}: Konsole ${m.text()}`); });
  seite.on('response', (a) => { if (a.status() >= 400) fehler.push(`${wo}: ${a.status()} ${a.url()}`); });
  await seite.setViewport({ width: breite, height: hoehe, deviceScaleFactor: 1, isMobile: breite < 700, hasTouch: breite < 1024 });
  // Mehrere Seiten nebeneinander: Ohne diese Zeile gelten alle bis auf eine als verborgen und zeichnen keine Bilder.
  await seite.emulateFocusedPage(true);
  if (ruhig) await seite.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await seite.goto(adresse, { waitUntil: 'load', timeout: 30000 });
  await seite.evaluate(() => document.fonts.ready.then(() => true));
  return seite;
}

/** Lädt alle Bilder der sichtbaren Ansicht, damit eine Gesamtaufnahme keine leeren Flächen zeigt. */
export const ladeBilder = (seite) => seite.evaluate(async () => {
  const bilder = [...document.images].filter((i) => i.checkVisibility());
  bilder.forEach((i) => { i.loading = 'eager'; i.decoding = 'sync'; });
  await Promise.all(bilder.map((i) => i.decode().catch(() => {})));
  return bilder.filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src);
});
