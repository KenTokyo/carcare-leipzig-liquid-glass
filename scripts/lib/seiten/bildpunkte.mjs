// BILDPUNKTE: Der Vergleich von Lage und Deckkraft (tausch.mjs) sieht nicht, wenn ein Foto für ein oder zwei Bilder fehlt, weil es noch
// nicht entpackt ist. So war es am 2026-12-29 mit dem Foto der Fußzeile am Rechner. Deshalb hier an wenigen Stellen jedes Bild, das
// Chrome ausgibt, gegen eine Aufnahme vor der App. Verglichen werden Kacheln von 16 × 16 Punkten.
//
// Ausgenommen sind die Flächen der Videos (sie laufen erst mit der App) und am Seitenende die Leiste am Handy (sie gleitet hinaus).
import sharp from 'sharp';
import { mitBrowser, vorDerApp, warte } from '../startseite/dienst.mjs';

/** Je Gerät Seite und Stelle: Foto mittig, Foto rechts, Fußzeile, Fotos hinter einer Sektion und in Karten. */
const STELLEN = {
  Handy: [['/unfallinstandsetzung-leipzig', 'oben'], ['/fahrzeugaufbereitung-leipzig', 'oben'], ['/karriere', 'stimmen']],
  Rechner: [['/unfallinstandsetzung-leipzig', 'oben'], ['/unfallinstandsetzung-leipzig', 'ende'], ['/fahrzeugaufbereitung-leipzig', 'oben'], ['/karriere', 'jobbereiche']],
};
const KACHEL = 16;
/** Um so viele der 255 Stufen darf eine Kachel im Mittel abweichen. Dasselbe Foto, zweimal gezeichnet, liegt unter 3. */
const TOLERANZ = 6;

const kacheln = async (png) => {
  const { data, info } = await sharp(Buffer.from(png, 'base64')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const [spalten, reihen] = [Math.floor(info.width / KACHEL), Math.floor(info.height / KACHEL)];
  const mittel = new Float32Array(spalten * reihen * 3);
  for (let y = 0; y < reihen * KACHEL; y += 1) {
    for (let x = 0; x < spalten * KACHEL; x += 1) {
      const [von, nach] = [(y * info.width + x) * 3, (Math.floor(y / KACHEL) * spalten + Math.floor(x / KACHEL)) * 3];
      for (let f = 0; f < 3; f += 1) mittel[nach + f] += data[von + f] / KACHEL ** 2;
    }
  }
  return { mittel, spalten };
};
const unterschied = (a, b, ausser) => {
  let zahl = 0, stufen = 0, feld = [Infinity, Infinity, 0, 0];
  for (let k = 0; k < a.mittel.length / 3; k += 1) {
    const [x, y] = [(k % a.spalten) * KACHEL, Math.floor(k / a.spalten) * KACHEL];
    if (ausser.some(([l, o, r, u]) => x + KACHEL > l && x < r && y + KACHEL > o && y < u)) continue;
    const d = Math.max(...[0, 1, 2].map((f) => Math.abs(a.mittel[k * 3 + f] - b.mittel[k * 3 + f])));
    if (d <= TOLERANZ) continue;
    zahl += 1;
    stufen = Math.max(stufen, d);
    feld = [Math.min(feld[0], x), Math.min(feld[1], y), Math.max(feld[2], x + KACHEL), Math.max(feld[3], y + KACHEL)];
  }
  return { zahl, stufen: Math.round(stufen), feld };
};

const ROLLE = (wohin) => {
  const ende = document.documentElement.scrollHeight - innerHeight;
  const ziel = wohin === 'ende' ? ende : wohin === 'oben' ? 0 : document.querySelector(`[data-auftritt=${wohin}]`).getBoundingClientRect().top + scrollY - 100;
  if (ziel) scrollTo({ top: Math.min(ende, ziel), behavior: 'instant' });
};
/** Läuft in der Seite: Fotos im Fenster geladen, das Foto hinter der Seite ganz eingeblendet, keine Überblendung mehr im Gang. Was nur mit dem Scrollen läuft, zählt nicht. */
const RUHIG = () => {
  const imFenster = [...document.querySelectorAll('#root img')].filter((b) => { const r = b.getBoundingClientRect(); return b.checkVisibility() && r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; });
  let d = 1;
  for (let e = document.querySelector('img[data-seitenfoto]'); e; e = e.parentElement) d *= +getComputedStyle(e).opacity;
  return d > 0.99 && imFenster.every((b) => b.complete && b.naturalWidth) && !document.getAnimations().some((a) => a.timeline === document.timeline && a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity);
};
const AUSSER = () => [...document.querySelectorAll('#root video,[data-feste-leiste=unten]')].map((e) => e.getBoundingClientRect()).filter((r) => r.width).map((r) => [r.left - 4, r.top - 4, r.right + 4, r.bottom + 4]);

export const bildpunkte = ({ buehne, geraet, funde, zeilen, stellen = STELLEN[geraet.name] }) => mitBrowser(geraet, async (seite) => {
  await seite.setCacheEnabled(false);
  const cdp = await seite.createCDPSession();
  let bilder = [], vor = '', gesamt = 0;
  cdp.on('Page.screencastFrame', (e) => {
    bilder.push({ zeit: e.metadata.timestamp, png: e.data });
    cdp.send('Page.screencastFrameAck', { sessionId: e.sessionId }).catch(() => { /* schon angehalten */ });
  });
  for (const [pfad, wohin] of stellen) {
    const melde = (x) => funde.push(`${geraet.name}, ${pfad}${wohin === 'oben' ? '' : ` (${wohin})`}: ${x}`);
    bilder = [];
    if (!await vorDerApp({ seite, buehne, melde }, pfad, async () => {
      await seite.evaluate(ROLLE, wohin);
      await seite.evaluate(() => { const alt = document.querySelector('main'); window.getauscht = 0; new MutationObserver(() => { if (!alt.isConnected) window.getauscht ||= Date.now() / 1000; }).observe(document.getElementById('root'), { childList: true, subtree: true }); });
      await seite.waitForFunction(RUHIG, { timeout: 6000, polling: 50 }).catch(() => melde('Die Seite kommt vor der App nicht zur Ruhe'));
      await warte(200);
      // Eine eigene Aufnahme, nicht das letzte Bild der Aufzeichnung: Die lässt einzelne Bilder aus, auch das letzte vor der App.
      vor = (await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })).data;
      await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
    })) { await cdp.send('Page.stopScreencast'); continue; }
    await warte(900);
    await cdp.send('Page.stopScreencast');
    const [getauscht, ausser] = [await seite.evaluate(() => window.getauscht), await seite.evaluate(AUSSER)];
    const nach = bilder.filter((b) => b.zeit >= getauscht - 0.02);
    if (nach.length < 3) { melde(`Bildpunkte nicht geprüft (${bilder.length} Bilder, ${nach.length} nach dem Tausch)`); continue; }
    gesamt += nach.length;
    const grund = await kacheln(vor);
    let schlimmstes = { zahl: 0 };
    for (const b of nach) { const u = unterschied(grund, await kacheln(b.png), ausser); if (u.zahl > schlimmstes.zahl) schlimmstes = { ...u, ms: Math.round((b.zeit - getauscht) * 1000) }; }
    if (schlimmstes.zahl) melde(`${schlimmstes.ms} ms nach dem Tausch sehen ${schlimmstes.zahl} Kacheln anders aus, bis zu ${schlimmstes.stufen} von 255 Stufen, im Feld ${schlimmstes.feld.join(', ')}`);
  }
  zeilen.push(`${geraet.name}: Bildpunkte an ${stellen.length} ${stellen.length === 1 ? 'Stelle' : 'Stellen'} in ${gesamt} Bildern verglichen`);
}, { fehler: funde });
