// TAFELN: npx tsx docs/blog-redesign/aufteilung/tafeln.mjs   (vorher bauen.mjs; rund 20 Sekunden)
// Je Vorschlag ein Bild zum Vergleichen: Übersicht und Artikel, am Rechner und am Handy → output/blog-aufteilung/vorschlag-<nr>-<name>.jpg
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { starteBrowser } from '../vorschau/werkzeug/dienst.mjs';

const WURZEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const ZIEL = path.join(WURZEL, 'output/blog-aufteilung');
const DATEI = pathToFileURL(path.join(ZIEL, 'blog-aufteilung.html')).href;
const SCHRIFT = readFileSync(path.join(WURZEL, 'public/assets/fonts/space-grotesk-latin.woff2')).toString('base64');
const RECHNER = { width: 1440, height: 900 };
const HANDY = { width: 393, height: 851, isMobile: true, hasTouch: true };

// [Ziel, Scrollstelle (null: dort, wohin der Verweis führt), Bildunterschrift, Verzeichnis öffnen]
const TAFELN = [
  {
    nr: 1, name: 'Wegweiser', satz: 'Das Verzeichnis bleibt immer im Bild. Die blaue Marke zeigt Bereich und Artikel.',
    rechner: [
      ['uebersicht', 0, 'Übersicht: drei Bereiche untereinander, jede Zeile ein Artikel'],
      ['karosserie', null, 'Beim Scrollen wandert die Marke mit, hier zu Karosserie'],
      ['artikel-spot-repair', 0, 'Im Artikel ist der Artikel markiert, darunter seine Abschnitte'],
      ['artikel-spot-repair', 1300, 'Mitten im Text: Bereich, Artikel und Abschnitt bleiben sichtbar'],
    ],
    handy: [
      ['uebersicht', 0, 'Übersicht'],
      ['karosserie', null, 'Die blaue Zeile nennt den Bereich'],
      ['artikel-spot-repair', 1260, 'Im Artikel: Bereich und Artikel'],
      ['artikel-spot-repair', 1260, 'Antippen öffnet das Verzeichnis', true],
    ],
  },
  {
    nr: 2, name: 'Register', satz: 'Drei Reiter, einer ist offen. Darin stehen nur die Artikel dieses Bereichs.',
    rechner: [
      ['aufbereitung', 0, 'Übersicht: Aufbereitung ist offen, vier Artikel nebeneinander'],
      ['lack', 0, 'Ein Klick auf Lack zeigt nur die Artikel zu Lack'],
      ['artikel-spot-repair', 0, 'Im Artikel bleibt der Reiter offen, der Artikel ist weiß markiert'],
      ['artikel-spot-repair', 1300, 'Mitten im Text: Das Schild oben links nennt Bereich und Artikel'],
    ],
    handy: [
      ['aufbereitung', 0, 'Übersicht mit drei Reitern'],
      ['lack', 0, 'Anderer Reiter, andere Artikel'],
      ['artikel-spot-repair', 0, 'Artikel, Anfang'],
      ['artikel-spot-repair', 1260, 'Mitten im Text: das Schild'],
    ],
  },
];

const nimm = async (browser, nr, fenster, [ziel, y, , oeffnen]) => {
  const seite = await browser.newPage();
  await seite.setViewport({ ...fenster, deviceScaleFactor: 2 });
  await seite.emulateFocusedPage(true);
  await seite.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await seite.goto(`${DATEI}?vorschlag=${nr}&rein#${ziel}`, { waitUntil: 'load' });
  await seite.evaluate(async (stelle) => {
    await document.fonts.ready;
    await Promise.all([...document.images].filter((b) => b.checkVisibility()).map((b) => b.decode().catch(() => {})));
    if (stelle !== null) scrollTo({ top: stelle, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 300));
  }, y);
  if (oeffnen) { await seite.click('#schild-taste'); await seite.evaluate(() => new Promise((r) => setTimeout(r, 300))); }
  const bild = await seite.screenshot({ type: 'jpeg', quality: 94 });
  await seite.close();
  return `data:image/jpeg;base64,${Buffer.from(bild).toString('base64')}`;
};

await Promise.all(TAFELN.map(async (tafel) => {
  const browser = await starteBrowser();
  const bilder = { rechner: [], handy: [] };
  for (const art of ['rechner', 'handy']) for (const b of tafel[art]) bilder[art].push([await nimm(browser, tafel.nr, art === 'handy' ? HANDY : RECHNER, b), b[2]]);
  const figur = ([quelle, text]) => `<figure><figcaption>${text}</figcaption><img src="${quelle}" alt=""></figure>`;
  const seite = await browser.newPage();
  await seite.setViewport({ width: 1600, height: 1200, deviceScaleFactor: 2 });
  await seite.setContent(`<!DOCTYPE html><html lang="de"><meta charset="utf-8"><style>
    @font-face { font-family: 'Space Grotesk'; font-weight: 300 700; src: url('data:font/woff2;base64,${SCHRIFT}'); }
    * { box-sizing: border-box; margin: 0; }
    body { width: 1600px; padding: 56px 48px 60px; background: #e4e9ef; color: #0b0f14; font-family: 'Space Grotesk', sans-serif; }
    h1 { font-size: 56px; letter-spacing: -.03em; line-height: 1.05; }
    h1 span { color: #0d3b8f; }
    p { margin-top: 12px; font-size: 28px; color: #3a4350; }
    h2 { margin-top: 44px; font-size: 24px; font-weight: 700; }
    .rechner, .handy { display: grid; gap: 32px 32px; margin-top: 16px; }
    .rechner { grid-template-columns: 1fr 1fr; }
    .handy { grid-template-columns: repeat(4, 1fr); }
    figcaption { margin-bottom: 10px; font-size: 21px; font-weight: 500; line-height: 1.25; }
    img { display: block; width: 100%; border-radius: 14px; box-shadow: 0 0 0 1px rgb(11 15 20 / .14), 0 18px 40px -18px rgb(11 15 20 / .4); }
    .handy img { border-radius: 26px; }
  </style><h1><span>Vorschlag ${tafel.nr}</span> ${tafel.name}</h1><p>${tafel.satz}</p>
  <h2>Am Rechner</h2><div class="rechner">${bilder.rechner.map(figur).join('')}</div>
  <h2>Am Handy</h2><div class="handy">${bilder.handy.map(figur).join('')}</div></html>`, { waitUntil: 'load' });
  await seite.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((b) => b.decode())); });
  const datei = path.join(ZIEL, `vorschlag-${tafel.nr}-${tafel.name.toLowerCase()}.jpg`);
  const info = await sharp(await seite.screenshot({ fullPage: true })).jpeg({ quality: 88, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(datei);
  console.log(`${path.relative(WURZEL, datei)}: ${info.width} × ${info.height}, ${(info.size / 1048576).toFixed(1)} MB`);
  await browser.close();
}));
