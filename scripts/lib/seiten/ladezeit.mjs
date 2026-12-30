// LADEZEIT: Wann steht auf jeder Seite am Handy mit schwachem Netz das größte Element da, und was lädt davor?
//
// Nachgestellt ist, wer von Google kommt: leerer Zwischenspeicher, 1,6 MBit/s, 150 ms, Prozessor 4× gebremst, wie bei
// `npm run startseite`. Jede Seite lädt einmal, drei zugleich. Stimmt etwas am größten Element nicht, folgen drei weitere Läufe, und
// mindestens die Hälfte muss in Ordnung sein: Ein zweites Programm auf demselben Rechner verzögert einzelne Läufe um mehrere Zehntel,
// und bei voller Last meldet Chrome in einem von 25 Läufen den ersten Text gar nicht und zählt dann erst den der App.
import { APP, APP_DA, HANDY, mitBrowser, warte } from '../startseite/dienst.mjs';

/** SEO-GEO-STANDARDS.md 2.2. */
const GRENZE_S = 2.5;
const NETZ = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 0.75e6 / 8 };
/** Was vor dem Foto laden darf: die Seite selbst, ihre Gestaltung, die Schrift, das Logo in der Kopfzeile und das Zeichen für den Reiter des Browsers (3 KB, das holt er selbst). */
const DAVOR = /\.css$|\.woff2$|carcare-center-(mark|wordmark)[\w-]*\.webp$|favicon/;

const BEOBACHTER = () => {
  window.zeiten = { lcp: [], erster: 0, app: 0, foto: 0 };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => window.zeiten.lcp.push([e.startTime, e.url.split('/').pop()]))).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.name === 'first-contentful-paint') window.zeiten.erster = e.startTime; })).observe({ type: 'paint', buffered: true });
  const sieh = () => {
    const z = window.zeiten;
    if (!z.app && window.appDa()) z.app = performance.now();
    const bild = document.querySelector('img[data-seitenfoto]');
    if (!z.foto && bild?.naturalWidth) { let d = 1; for (let e = bild; e; e = e.parentElement) d *= +getComputedStyle(e).opacity; if (d > 0.99) z.foto = performance.now(); }
    if (!z.app || (bild && !z.foto)) requestAnimationFrame(sieh);
  };
  requestAnimationFrame(sieh);
};

const lauf = (basis, pfad) => mitBrowser({ ...HANDY, deviceScaleFactor: 2.75 }, async (seite) => {
  const cdp = await seite.createCDPSession();
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', NETZ);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const abrufe = new Map();
  let beginn = 0;
  cdp.on('Network.requestWillBeSent', (e) => { beginn ||= e.timestamp; abrufe.set(e.requestId, { pfad: new URL(e.request.url).pathname, ab: e.timestamp - beginn, bis: Infinity }); });
  cdp.on('Network.loadingFinished', (e) => { const a = abrufe.get(e.requestId); if (a) a.bis = e.timestamp - beginn; });
  await seite.evaluateOnNewDocument(`window.appDa = ${APP_DA}`);
  await seite.evaluateOnNewDocument(BEOBACHTER);
  await seite.goto(basis + pfad, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await seite.waitForFunction(() => window.zeiten.app, { polling: 100, timeout: 15000 }).catch(() => { /* kommt nie: `app` bleibt 0 und wird gemeldet */ });
  // Vor dem 2026-12-29 blendete das Foto erst nach der App ein, und dann zählte Chrome es.
  await warte(1000);
  return { ...await seite.evaluate(() => window.zeiten), abrufe: [...abrufe.values()] };
});

const mitte = (l) => [...l].sort((a, b) => a - b)[Math.floor((l.length - 1) / 2)];
const sek = (ms) => (ms / 1000).toFixed(2).replace('.', ',');
const groesstes = (l) => l.lcp.at(-1)?.[0] ?? Infinity;

/** Was in einem Lauf nicht stimmt, unabhängig von den Sekunden. */
const maengel = ({ lcp, app, abrufe }, foto) => {
  const l = [];
  const name = (a) => a.pfad.split('/').pop();
  const [wann, was] = lcp.at(-1) ?? [0, 'nichts'];
  if (!app) l.push('Die App übernimmt nicht');
  if (wann > app) l.push('Das größte Element kommt erst mit der App');
  const paket = abrufe.find((a) => APP.test(a.pfad));
  const schrift = abrufe.find((a) => a.pfad.endsWith('.woff2'));
  if (foto) {
    // Beide Fassungen tragen denselben Namen bis auf das Ende.
    const fotos = abrufe.filter((a) => name(a).startsWith(foto) && /^(-hochkant\.avif|\.webp)$/.test(name(a).slice(foto.length)));
    if (!was.startsWith(foto)) l.push(`Das größte Element ist nicht das Foto hinter der Seite, sondern „${was || 'Text'}“`);
    if (fotos.length !== 1) l.push(`Das Foto hinter der Seite lädt ${fotos.length}-mal (${fotos.map(name).join(', ')})`);
    if (fotos[0] && !name(fotos[0]).endsWith('.avif')) l.push(`Das Handy lädt ${name(fotos[0])} statt des leichten Ausschnitts`);
    if (fotos[0] && fotos[0].ab < (schrift?.bis ?? 0) - 0.02) l.push('Das Foto lädt schon neben der Schrift, der Text kommt dadurch später');
    if (!paket || paket.ab < (fotos[0]?.bis ?? 0) - 0.02) l.push('Die App lädt nicht erst nach dem Foto');
  }
  // Pakete der App nennt schon die Zeile darüber.
  const bis = foto ? abrufe.find((a) => name(a).startsWith(foto))?.bis ?? 0 : paket?.ab ?? 0;
  const davor = abrufe.slice(1).filter((a) => a.ab < bis - 0.02 && !DAVOR.test(a.pfad) && !(foto && name(a).startsWith(foto)) && !a.pfad.endsWith('.js'));
  if (davor.length) l.push(`Vor ${foto ? 'dem Foto' : 'der App'} laden ${davor.length} Dateien, die warten können, zum Beispiel ${name(davor[0])}`);
  return l;
};

/** `seiten`: Liste aus `{ pfad, foto }`, `foto` ist der Dateiname ohne Endung oder leer. */
export async function ladezeit({ buehne: { basis }, seiten, funde, zeilen, nachmessen = true }) {
  const alle = new Map(seiten.map((s) => [s, []]));
  const messe = async (liste) => {
    const offen = [...liste];
    await Promise.all(Array.from({ length: 3 }, async () => { for (let s = offen.shift(); s; s = offen.shift()) alle.get(s).push(await lauf(basis, s.pfad)); }));
  };
  await messe(seiten);
  const wackelt = (satz) => satz.startsWith('Das größte Element');
  if (nachmessen) await messe(seiten.filter((s) => groesstes(alle.get(s)[0]) > GRENZE_S * 1000 || maengel(alle.get(s)[0], s.foto).some(wackelt)).flatMap((s) => [s, s, s]));
  const werte = seiten.map((s) => {
    const laeufe = alle.get(s);
    const lcp = mitte(laeufe.map(groesstes));
    if (lcp > GRENZE_S * 1000) funde.push(`${s.pfad}: Das größte Element steht nach ${sek(lcp)} s da, erlaubt sind ${sek(GRENZE_S * 1000)} s (${laeufe.length} ${laeufe.length === 1 ? 'Lauf' : 'Läufe'})`);
    // Je Fund eine Zeile, auch wenn ihn alle Läufe melden.
    const gemeldet = laeufe.flatMap((l) => maengel(l, s.foto));
    new Set(gemeldet).forEach((x) => { if (!wackelt(x) || gemeldet.filter((y) => y === x).length * 2 > laeufe.length) funde.push(`${s.pfad}: ${x}`); });
    return { pfad: s.pfad, lcp, ...Object.fromEntries(['erster', 'foto', 'app'].map((f) => [f, mitte(laeufe.map((l) => l[f]))])) };
  });
  const spanne = (feld, liste = werte) => `${sek(Math.min(...liste.map((w) => w[feld])))} bis ${sek(Math.max(...liste.map((w) => w[feld])))} s`;
  const mitFoto = werte.filter((w) => w.foto);
  const langsam = werte.reduce((a, b) => (b.lcp > a.lcp ? b : a));
  zeilen.push(`Handy, schwaches Netz, ${werte.length} Seiten: erster Inhalt ${spanne('erster')}, größtes Element ${spanne('lcp')} (am spätesten ${langsam.pfad})${mitFoto.length ? `, Foto ganz eingeblendet ${spanne('foto', mitFoto)}` : ''}, App ${spanne('app')}`);
  return werte;
}
