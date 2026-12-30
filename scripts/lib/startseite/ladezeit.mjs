// LADEZEIT: Wann steht am Handy mit schwachem Netz das größte Element da, und was lädt davor?
//
// Nachgestellt ist der erste Aufruf mit Vorhang: 1,6 MBit/s, 150 ms, Prozessor 4× gebremst, leerer Zwischenspeicher. Genauso ist die
// Ausgangslage vom 2026-12-29 gemessen (11,8 s). Drei Läufe zugleich, es zählt der mittlere. Liegt er über der Grenze, folgen drei
// weitere: Ein zweites Programm auf demselben Rechner verzögert einzelne Läufe um mehrere Zehntel, aber nicht sechs hintereinander.
import { APP, FOTO, HANDY, mitBrowser, warte } from './dienst.mjs';

/** SEO-GEO-STANDARDS.md 2.2. */
const GRENZE_S = 2.5;
const NETZ = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 };
/** Was vor dem Foto laden darf: die Seite, ihre Gestaltung, die Schrift und das Logo auf dem Vorhang. */
const DAVOR = /^\/$|\.css$|\.woff2$|carcare-center-(mark|wordmark-dark)\.webp$/;

const BEOBACHTER = () => {
  window.zeiten = { lcp: [], erster: 0, app: 0, offen: 0 };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => window.zeiten.lcp.push([e.startTime, e.url.split('/').pop()]))).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.name === 'first-contentful-paint') window.zeiten.erster = e.startTime; })).observe({ type: 'paint', buffered: true });
  const sieh = () => {
    const z = window.zeiten;
    if (!z.app && document.querySelector('[data-preloader]')) z.app = performance.now();
    if (z.app && !document.documentElement.classList.contains('cc-preloading')) z.offen = performance.now();
    if (!z.offen) requestAnimationFrame(sieh);
  };
  requestAnimationFrame(sieh);
};

const lauf = (basis) => mitBrowser({ ...HANDY, deviceScaleFactor: 2.75 }, async (seite) => {
  const cdp = await seite.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', NETZ);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const abrufe = new Map();
  let beginn = 0;
  cdp.on('Network.requestWillBeSent', (e) => { beginn ||= e.timestamp; abrufe.set(e.requestId, { pfad: new URL(e.request.url).pathname, ab: e.timestamp - beginn, bis: Infinity }); });
  cdp.on('Network.loadingFinished', (e) => { const a = abrufe.get(e.requestId); if (a) a.bis = e.timestamp - beginn; });
  await seite.evaluateOnNewDocument(BEOBACHTER);
  await seite.goto(`${basis}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await seite.waitForFunction(() => window.zeiten.offen, { polling: 100, timeout: 20000 }).catch(() => { /* Vorhang bleibt zu: `offen` bleibt 0 und wird gemeldet */ });
  // Fehlt das Kopffoto dann noch, wie vor dem 2026-12-29, zählt erst seine Ankunft.
  await seite.waitForFunction(() => document.querySelector('#home picture img')?.complete, { polling: 100, timeout: 15000 }).catch(() => { /* kommt nie: das größte Element ist dann ein anderes und wird gemeldet */ });
  await warte(300);
  return { ...await seite.evaluate(() => window.zeiten), abrufe: [...abrufe.values()] };
});

const mitte = (l) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)];
const sek = (ms) => (ms / 1000).toFixed(2).replace('.', ',');

export async function ladezeit({ buehne: { basis }, funde, zeilen, laeufe = 3 }) {
  const alle = [];
  const messe = async () => alle.push(...await Promise.all(Array.from({ length: laeufe }, () => lauf(basis))));
  const lcp = () => alle.map((l) => l.lcp.at(-1)?.[0] ?? Infinity);
  await messe();
  if (laeufe > 1 && mitte(lcp()) > GRENZE_S * 1000) await messe();
  const spanne = (was, liste) => `${was} ${sek(Math.min(...liste))} bis ${sek(Math.max(...liste))} s (Mitte ${sek(mitte(liste))})`;
  zeilen.push(`Handy, schwaches Netz, ${alle.length} Läufe: ${spanne('erster Inhalt', alle.map((l) => l.erster))}, ${spanne('größtes Element', lcp())}, ${spanne('Vorhang offen', alle.map((l) => l.offen))}`);

  if (mitte(lcp()) > GRENZE_S * 1000) funde.push(`Das größte Element steht nach ${sek(mitte(lcp()))} s da, erlaubt sind ${sek(GRENZE_S * 1000)} s`);
  // Je Fund eine Zeile, auch wenn ihn alle Läufe melden.
  const melde = new Set();
  for (const { lcp: liste, app, offen, abrufe } of alle) {
    const [wann, was] = liste.at(-1) ?? [0, 'nichts'];
    if (!FOTO.test(was)) melde.add(`Das größte Element ist nicht das Kopffoto, sondern „${was || 'Text'}“`);
    if (!app || wann > app) melde.add('Das größte Element kommt erst mit der App');
    if (!offen) melde.add('Der Vorhang geht nicht auf');
    const fotos = abrufe.filter((a) => FOTO.test(a.pfad));
    if (fotos.length !== 1) melde.add(`Das Kopffoto lädt ${fotos.length}-mal (${fotos.map((a) => a.pfad.split('/').pop()).join(', ')})`);
    if (fotos[0] && !fotos[0].pfad.endsWith('.avif')) melde.add(`Das Handy lädt ${fotos[0].pfad.split('/').pop()} statt der leichteren AVIF-Fassung`);
    const fertig = fotos[0]?.bis ?? 0;
    const app1 = abrufe.find((a) => APP.test(a.pfad));
    if (!app1 || app1.ab < fertig - 0.02) melde.add('Die App lädt nicht erst nach dem Kopffoto');
    // Skripte und Bilder teilen sich mit dem Foto die Leitung. Die Pakete der App nennt schon die Zeile darüber.
    const davor = abrufe.filter((a) => a.ab < fertig - 0.02 && !FOTO.test(a.pfad) && !DAVOR.test(a.pfad) && !a.pfad.endsWith('.js'));
    if (davor.length) melde.add(`Vor dem Kopffoto laden ${davor.length} Dateien, die warten können, zum Beispiel ${davor[0].pfad}`);
  }
  funde.push(...melde);
}
