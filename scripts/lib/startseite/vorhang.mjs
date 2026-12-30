// VORHANG, der erste Aufruf im Tab: Er deckt das Fenster, bis die App da ist, zeigt dabei dasselbe Foto wie die Seite dahinter und
// geht auf wie vor dem 2026-12-29. Neu ist nur, wann das Foto kommt. Dasselbe noch einmal ohne App: Sie kommt gar nicht an.
import { AUSGELIEFERT, mitBrowser, rufe, warte } from './dienst.mjs';

/** Läuft in der Seite. Was sieht man, was liegt dahinter, welche Datei zeigt der Vorhang? */
const LAGE = () => {
  const datei = (e) => /([^/"]+\.(?:avif|webp))/.exec(e ? getComputedStyle(e).backgroundImage : '')?.[1] ?? 'kein Foto';
  const punkte = [0.05, 0.5, 0.95].flatMap((x) => [0.05, 0.5, 0.95].map((y) => document.elementFromPoint(innerWidth * x, innerHeight * y)));
  const gezeichnet = [...document.querySelectorAll('#root *')].filter((e) => e.checkVisibility({ visibilityProperty: true }));
  const foto = document.querySelector('#root picture img[fetchpriority=high]');
  return {
    vorhang: document.documentElement.classList.contains('cc-preloading'),
    gedeckt: punkte.filter((e) => e?.closest('#cc-boot, [data-preloader]')).length,
    fotos: [...new Set([...document.querySelectorAll('#cc-boot.cc-photo-veil, [data-preloader] .cc-photo-veil')].map(datei))].join(', '),
    kopffoto: foto?.complete && foto.naturalWidth ? foto.currentSrc.split('/').pop() : 'nicht geladen',
    dahinter: gezeichnet.filter((e) => e !== foto && (e.tagName === 'IMG' || [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()))).length,
    gesperrt: getComputedStyle(document.body).overflow.includes('hidden'),
  };
};
/** Nach dem Vorhang: Kopf der Seite vollständig da, Videos laufen, Seite rollt. */
const DANACH = async () => {
  const voll = (e) => { let d = 1; for (let x = e; x; x = x.parentElement) d *= +getComputedStyle(x).opacity; return d > 0.99 && e.checkVisibility({ visibilityProperty: true }); };
  const kopf = [...document.querySelectorAll('header, #home h1, #home a')];
  const videos = [...document.querySelectorAll('#root video')].filter((v) => { const r = v.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; });
  window.scrollTo({ top: 600, behavior: 'instant' });
  await new Promise((r) => { setTimeout(r, 300); });
  return { blass: kopf.filter((e) => e.getBoundingClientRect().width && !voll(e)).length, kopf: kopf.length, videos: videos.length, laufen: videos.filter((v) => !v.paused && v.currentTime > 0).length, y: Math.round(scrollY), gemerkt: sessionStorage.getItem('cc-preloader-v1') === '1' };
};
const OFFEN = () => !document.documentElement.classList.contains('cc-preloading');
/** Läuft vor der Seite. Wann übernimmt die App den Vorhang, und wann ist er auf? Von außen gemessen kämen Wartezeiten dazu. */
const UHR = () => {
  window.uhr = { app: 0, auf: 0 };
  new MutationObserver(() => {
    if (!window.uhr.app && document.querySelector('[data-preloader]')) window.uhr.app = performance.now();
    if (window.uhr.app && !window.uhr.auf && !document.documentElement.classList.contains('cc-preloading')) window.uhr.auf = performance.now();
  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
};

export const vorhang = ({ buehne, geraet, funde, zeilen }) => mitBrowser(geraet, async (seite) => {
  const melde = (x) => funde.push(`${geraet.name}, Vorhang: ${x}`);
  const oeffne = (app) => { buehne.app(app); return rufe(seite, `${buehne.basis}/`); };
  await seite.setCacheEnabled(false);
  await seite.evaluateOnNewDocument(UHR);

  // 1. Solange die App lädt.
  await oeffne('zu');
  await warte(500);
  const vor = await seite.evaluate(LAGE);
  if (!vor.vorhang || vor.gedeckt < 9) melde(`Er deckt vor der App nur ${vor.gedeckt} von 9 Punkten des Fensters`);
  if (vor.kopffoto !== vor.fotos) melde(`Er zeigt vor der App „${vor.fotos}“, die Seite dahinter „${vor.kopffoto}“`);
  if (vor.dahinter) melde(`Dahinter zeichnet der Browser vor der App schon ${vor.dahinter} Texte und Bilder, die niemand sieht`);
  if (!vor.gesperrt) melde('Die Seite rollt schon hinter ihm');

  // 2. Mit der App: dieselbe Datei, dieselbe Dauer. 600 ms Marke, 1165 ms Treppen (Preloader.tsx), dazu Rechenzeit.
  buehne.app('auf');
  try { await seite.waitForSelector('[data-preloader]', { timeout: 10000 }); } catch { melde('Die App übernimmt ihn nicht'); return; }
  const mit = await seite.evaluate(LAGE);
  if (mit.fotos !== vor.fotos) melde(`Er wechselt mit der App das Foto: erst „${vor.fotos}“, dann „${mit.fotos}“`);
  try { await seite.waitForFunction(OFFEN, { timeout: 8000, polling: 50 }); } catch { melde('Er geht nicht auf'); return; }
  const dauer = await seite.evaluate(() => Math.round(window.uhr.auf - window.uhr.app));
  if (dauer < 1650 || dauer > 4000) melde(`Er geht ${dauer} ms nach der App auf, üblich sind rund 1800`);
  if (await seite.evaluate(AUSGELIEFERT)) melde('Die ausgelieferte Fassung steht noch da');
  await warte(1300);
  const nach = await seite.evaluate(DANACH);
  if (nach.kopf < 4 || nach.blass) melde(`Danach sind ${nach.blass} von ${nach.kopf} Teilen des Seitenkopfs nicht voll zu sehen`);
  if (!nach.videos || nach.laufen < nach.videos) melde(`Danach laufen ${nach.laufen} von ${nach.videos} Videos im Fenster`);
  if (Math.abs(nach.y - 600) > 4) melde(`Danach rollt die Seite nicht (${nach.y} statt 600 px)`);
  if (!nach.gemerkt) melde('Er merkt sich nicht, dass er gezeigt wurde');

  // 3. Noch einmal im selben Tab: kein Vorhang, der Inhalt steht gleich da.
  await oeffne('zu');
  await warte(500);
  if (!await seite.evaluate(OFFEN)) melde('Er kommt beim zweiten Aufruf wieder');
  if (!await seite.evaluate(AUSGELIEFERT)) melde('Beim zweiten Aufruf steht der Inhalt nicht da, solange die App lädt');

  // 4. Die App fehlt: Er geht trotzdem auf, der Inhalt ist zu lesen, und die Links führen weiter.
  await seite.evaluate(() => sessionStorage.clear());
  await oeffne('fehlt');
  try { await seite.waitForFunction(OFFEN, { timeout: 5000, polling: 50 }); } catch { melde('Er bleibt für immer zu, wenn die App nicht ankommt'); return; }
  await warte(200);
  const ohne = await seite.evaluate(() => ({ titel: document.querySelector('#home h1')?.checkVisibility({ visibilityProperty: true }), text: document.querySelector('main')?.innerText.length ?? 0, fehlt: [...document.querySelectorAll('#root img')].filter((b) => b.style.display === 'none').length, app: Boolean(document.querySelector('[data-preloader]')) }));
  if (ohne.app) melde('Ohne die App nicht geprüft: Sie kam doch an');
  if (!ohne.titel || ohne.text < 3000) melde(`Ohne die App ist der Inhalt nicht zu lesen (${ohne.text} Zeichen)`);
  if (ohne.fehlt) melde(`Ohne die App fehlen ${ohne.fehlt} Fotos`);
  await seite.evaluate(() => document.querySelector('#leistungen a[data-akk-offen=false]').click());
  await warte(800);
  if (new URL(seite.url()).pathname === '/') melde('Ohne die App führt eine Leistungskarte nicht weiter');
  buehne.app('auf');
  zeilen.push(`${geraet.name}: Vorhang mit „${vor.fotos}“, offen ${dauer} ms nach der App, auch ohne App`);
}, { fehler: funde });
