/**
 * Kleiner Server für Messungen, bei denen die Übertragung zählt (`npm run startseite`).
 *
 * WARUM NICHT `vite preview`: Es schickt Texte unkomprimiert, die App wöge dort 800 statt 200 KB. Dieser Server antwortet wie
 * der im Netz: Texte mit Brotli, jede Datei mit ihrer Größe (`Content-Length`), Videos in Teilen, Haltbarkeit wie in `vercel.json`.
 * Ohne die Größe zählte Chrome ein Foto erst, wenn die App da war (2026-12-29, docs/messwerkzeuge.md).
 *
 * `aendere(text, pfad)`: baut für eine Gegenprobe einen Fehler in HTML oder CSS ein, ohne `dist/` anzufassen.
 * `verzug(pfad)`: so viele ms wartet die Antwort, oder ein Promise, bis zu dem sie wartet. `Infinity`: Sie kommt nie. `'404'`: Die
 * Datei fehlt.
 * `spaet()`: so viele ms nach dem Rest kommt das Ende einer Seite, ab ihrem letzten Skript. So trifft sie über ein schwaches Netz
 * manchmal ein.
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { brotliCompress, constants } from 'node:zlib';
import { promisify } from 'node:util';

const TYP = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', xml: 'application/xml', txt: 'text/plain; charset=utf-8',
  svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', png: 'image/png', jpg: 'image/jpeg', ico: 'image/x-icon', mp4: 'video/mp4', woff2: 'font/woff2', pdf: 'application/pdf',
};
const TEXT = new Set(['html', 'js', 'css', 'json', 'xml', 'txt', 'svg']);
const packe = promisify(brotliCompress);
/** Fertig gepackte Dateien, für alle Server dieses Laufs gemeinsam. */
const lager = new Map();

export async function starteMessserver(ordner, { aendere, verzug = () => 0, spaet = () => 0 } = {}) {
  const wurzel = path.resolve(ordner) + path.sep;
  const lies = (datei, pfad) => {
    const art = path.extname(datei).slice(1);
    const anders = aendere && (art === 'html' || art === 'css');
    const schluessel = anders ? Symbol(datei) : datei;
    if (!lager.has(schluessel)) {
      lager.set(schluessel, (async () => {
        const roh = fs.readFileSync(datei);
        const inhalt = anders ? Buffer.from(aendere(roh.toString('utf8'), pfad)) : roh;
        return { art, inhalt, gepackt: TEXT.has(art) ? await packe(inhalt, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }) : null };
      })());
    }
    return lager.get(schluessel);
  };
  const server = http.createServer(async (anfrage, antwort) => {
    const pfad = decodeURIComponent(new URL(anfrage.url, 'http://x').pathname);
    let datei = path.join(wurzel, pfad);
    if (fs.existsSync(datei) && fs.statSync(datei).isDirectory()) datei = path.join(datei, 'index.html');
    const warten = await verzug(pfad);
    if (warten === Infinity) return;
    // Nur, was im Ordner liegt: Eine Adresse mit `..%2F` führte sonst hinaus.
    if (warten === '404' || !datei.startsWith(wurzel) || !fs.existsSync(datei)) { antwort.writeHead(404, { 'content-type': 'text/plain', 'content-length': 0 }); antwort.end(); return; }
    if (warten) await new Promise((r) => { setTimeout(r, warten); });
    const { art, inhalt, gepackt } = await lies(datei, pfad);
    const kopf = {
      'content-type': TYP[art] ?? 'application/octet-stream', 'accept-ranges': 'bytes', vary: 'accept-encoding',
      'cache-control': !pfad.startsWith('/assets/') ? 'public, max-age=0, must-revalidate' : art === 'js' || art === 'css' ? 'public, max-age=31536000, immutable' : 'public, max-age=86400, stale-while-revalidate=604800',
    };
    const teil = /bytes=(\d+)-(\d*)/.exec(anfrage.headers.range ?? '');
    if (teil && !gepackt) {
      const [von, bis] = [+teil[1], teil[2] ? Math.min(+teil[2], inhalt.length - 1) : inhalt.length - 1];
      antwort.writeHead(206, { ...kopf, 'content-range': `bytes ${von}-${bis}/${inhalt.length}`, 'content-length': bis - von + 1 });
      antwort.end(inhalt.subarray(von, bis + 1));
      return;
    }
    if (art === 'html' && spaet()) {
      const naht = inhalt.lastIndexOf('<script');
      antwort.writeHead(200, { ...kopf, 'content-length': inhalt.length });
      antwort.write(inhalt.subarray(0, naht));
      setTimeout(() => antwort.end(inhalt.subarray(naht)), spaet());
      return;
    }
    const mitBrotli = gepackt && /\bbr\b/.test(anfrage.headers['accept-encoding'] ?? '');
    antwort.writeHead(200, { ...kopf, ...(mitBrotli ? { 'content-encoding': 'br' } : {}), 'content-length': (mitBrotli ? gepackt : inhalt).length });
    antwort.end(mitBrotli ? gepackt : inhalt);
  });
  await new Promise((r) => { server.listen(0, '127.0.0.1', r); });
  return { basis: `http://localhost:${server.address().port}`, stopp: () => { server.closeAllConnections(); server.close(); } };
}
