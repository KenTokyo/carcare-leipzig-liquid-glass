// Browser und Server für `npm run startseite` und `npm run seiten`.
import puppeteer from 'puppeteer';
import { starteMessserver } from '../messserver.mjs';

export const warte = (ms) => new Promise((r) => { setTimeout(r, ms); });
export const HANDY = { name: 'Handy', width: 393, height: 780, deviceScaleFactor: 1, isMobile: true, hasTouch: true };
export const RECHNER = { name: 'Rechner', width: 1440, height: 900, deviceScaleFactor: 1 };
/** Ab 900 px Fensterhöhe liegt die Fußzeile auch am Handy von Anfang an im Fenster, hinter dem Inhalt (components/Footer.tsx). */
export const HANDY_HOCH = { ...HANDY, name: 'Hohes Handy', width: 412, height: 915 };
/** So breit wie ein Rechner, aber ohne Maus: Der erste Tipp klappt eine Karte auf, statt weiterzuführen. */
export const TABLET_QUER = { ...HANDY, name: 'Tablet quer', width: 1180, height: 820 };
/** Das Hauptpaket der App. Es lädt erst nach dem großen Foto (scripts/lib/erst-der-inhalt.mjs). */
export const APP = /^\/assets\/index-[^/]*\.js$/;
export const FOTO = /hero-leipzig-carcare-(mobile|desktop)\.(avif|webp)$/;

/** Je Lauf ein eigener Browser: Mehrere Seiten in einem Browser bremsen einander, und die Messung schwankt. */
export async function mitBrowser(geraet, arbeit, { fehler } = {}) {
  const { name, ...fenster } = geraet;
  const browser = await puppeteer.launch({ headless: true, protocolTimeout: 30000, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const [seite] = await browser.pages();
    seite.on('pageerror', (e) => fehler?.push(`${name}: Skriptfehler ${String(e.message ?? e).slice(0, 200)}`));
    // Windows meldet am Rechner des Users „Bewegung verringern“. Die Seite muss sich trotzdem bewegen (CLAUDE.md).
    await seite.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await seite.setViewport(fenster);
    return await arbeit(seite);
  } finally { await browser.close(); }
}

/**
 * Eigener Server je Lauf. Wann die App ankommt, bestimmt die Prüfung und keine feste Verspätung: Auf einem beschäftigten Rechner
 * war sie sonst schon da, bevor der frühe Tipp kam. `app('zu')`: Sie bleibt liegen, bis `app('auf')`. `app('fehlt')`: 404.
 * `ohne(muster, ms)`: Diese Dateien kommen nie an, mit `ms` so viel später. `endeSpaet(ms)`: Das Ende der Seite trifft so viel später ein als ihr Rest.
 */
export const starteBuehne = async (ordner, aendere) => {
  let app = 0, auf = () => {}, fehlt = null, dauer = Infinity, ende = 0;
  const server = await starteMessserver(ordner, { aendere, verzug: (p) => (fehlt?.test(p) ? dauer : APP.test(p) ? app : 0), spaet: () => ende });
  return {
    ...server,
    app: (wie) => { auf(0); app = wie === 'zu' ? new Promise((r) => { auf = r; }) : wie === 'fehlt' ? '404' : 0; },
    ohne: (muster, ms = Infinity) => { fehlt = muster; dauer = ms; },
    endeSpaet: (ms) => { ende = ms; },
  };
};

/**
 * Ruft die Adresse auf und wartet höchstens 2,5 s auf das Ende des Dokuments. Steht die App im <head> wie vor dem 2026-12-29, kommt es
 * erst mit ihr: Der alte Stand soll aber mit einem Fund durchfallen und nicht mit einem Abbruch.
 */
export const rufe = (seite, adresse) => Promise.race([seite.goto(adresse, { waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => { /* Was fehlt, melden die Prüfungen danach. */ }), warte(2500)]);

/**
 * Laufen in der Seite. Steht noch die ausgelieferte Fassung da, oder hat die App sie schon getauscht? Nur die ausgelieferte trägt eines der
 * beiden Merkmale (scripts/lib/erst-der-inhalt.mjs): `data-hinter-vorhang` auf der Startseite, `data-vor-der-app` auf den übrigen Seiten.
 */
export const AUSGELIEFERT = () => Boolean(document.querySelector('#root :is([data-hinter-vorhang],[data-vor-der-app])')) && document.querySelector('main h1').checkVisibility();
export const APP_DA = () => Boolean(document.querySelector('main h1')) && !document.querySelector('#root :is([data-hinter-vorhang],[data-vor-der-app])');

/** Ruft die Adresse auf und handelt, solange die App noch liegt. Dann gibt sie die Bühne frei. `false`: Der Vergleich war nicht möglich. */
export const vorDerApp = async ({ seite, buehne, melde }, adresse, handeln) => {
  buehne.app('zu');
  await seite.goto('about:blank');
  await rufe(seite, buehne.basis + adresse);
  try { await seite.waitForFunction(AUSGELIEFERT, { timeout: 2000, polling: 50 }); } catch { melde('Der Inhalt steht nicht da, solange die App lädt'); buehne.app('auf'); return false; }
  await warte(250);
  await handeln();
  buehne.app('auf');
  try { await seite.waitForFunction(APP_DA, { timeout: 10000, polling: 50 }); return true; } catch { melde('Die App übernimmt nicht'); return false; }
};
