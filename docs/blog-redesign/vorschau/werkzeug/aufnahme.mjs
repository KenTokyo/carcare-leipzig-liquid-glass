// AUFNAHME: Bildschirmfotos der Vorschau in einen Ordner, mehrere gleichzeitig.
// npx tsx docs/blog-redesign/vorschau/werkzeug/aufnahme.mjs <ordner> <ansicht>,<breite>,<höhe>[,ganz|<scrollstelle>] …
import path from 'node:path';
import { ladeBilder, mitBrowser, oeffne, starteBrowser } from './dienst.mjs';

const [ordner, ...auftraege] = process.argv.slice(2);
await mitBrowser(async ({ basis }) => {
  await Promise.all(auftraege.map(async (auftrag) => {
    const [ansicht, b, h, art] = auftrag.split(',');
    const fehler = [];
    const browser = await starteBrowser(); // je Aufnahme einer, siehe kontrast.mjs
    const seite = await oeffne(browser, `${basis}#${ansicht}`, { breite: +b, hoehe: +h, fehler });
    if (art && art !== 'ganz') await seite.evaluate((y) => scrollTo(0, y), +art);
    const leer = await ladeBilder(seite);
    await new Promise((r) => setTimeout(r, 250));
    const datei = path.join(ordner, `${ansicht}-${b}${art ? `-${art}` : ''}.png`);
    await seite.screenshot({ path: datei, fullPage: art === 'ganz' });
    const hoch = await seite.evaluate(() => document.documentElement.scrollHeight);
    console.log(`${path.basename(datei)}: Seite ${hoch} px hoch${leer.length ? `, ${leer.length} Bilder leer` : ''}${fehler.length ? `, ${fehler.join('; ')}` : ''}`);
    await browser.close();
  }));
});
