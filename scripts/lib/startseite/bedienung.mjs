// BEDIENUNG VOR DER APP: Wer tippt, scrollt oder neu lädt, bevor die App da ist, verliert nichts (lib/erstaufbau.ts). Und wenn die
// Schrift oder das Foto ausbleibt, hängt weder der Text noch die App daran (scripts/lib/erst-der-inhalt.mjs).
import { APP_DA, FOTO, mitBrowser, rufe, vorDerApp, warte } from './dienst.mjs';

/** Rollt das Ziel in die Mitte und tippt oder klickt es wirklich an. */
export const tippe = async (seite, geraet, auswahl) => {
  const punkt = await seite.evaluate((a) => {
    const e = [...document.querySelectorAll(a)].find((x) => x.getBoundingClientRect().width);
    if (!e) return null;
    const mitte = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    if (!e.closest('header')) window.scrollTo({ top: mitte(e.getBoundingClientRect()).y + scrollY - innerHeight / 2, behavior: 'instant' });
    return { ...mitte(e.getBoundingClientRect()), scroll: Math.round(scrollY) };
  }, auswahl);
  if (!punkt) return null;
  await warte(150);
  if (geraet.hasTouch) await seite.touchscreen.tap(punkt.x, punkt.y); else await seite.mouse.click(punkt.x, punkt.y);
  return punkt.scroll;
};
export const sichtbar = (auswahl) => [...document.querySelectorAll(auswahl)].some((e) => e.checkVisibility({ visibilityProperty: true }) && e.getBoundingClientRect().width);

export const bedienung = ({ buehne, geraet, funde, zeilen }) => mitBrowser(geraet, async (seite) => {
  const melde = (x) => funde.push(`${geraet.name}, Bedienung: ${x}`);
  await seite.setCacheEnabled(false);
  const ADRESSE = '/?preloader=0';

  // 1. Ein früher Tipp wirkt, sobald die App da ist, und die Seite bleibt, wo sie war.
  const KARTE = '#leistungen a[data-akk-offen=false]';
  const tipps = [
    ['„Termin anfragen“', '#leistungen a[href="#contact-termin"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[role=dialog]')],
    geraet.hasTouch
      ? ['Der Menüknopf', 'header [aria-label="Menü öffnen"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[aria-label="Menü schließen"]')]
      : ['Die Suche', 'header [aria-label="Suche öffnen"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[role=dialog] input, [role=combobox]')],
    // Am Handy klappt der erste Tipp die Karte auf. Mit der Maus führt der Klick weiter, dort klappt sie schon beim Zeigen auf.
    geraet.hasTouch
      ? ['Eine geschlossene Karte', KARTE, (name) => seite.waitForFunction((n) => location.pathname === '/' && document.querySelector(`#leistungen a[aria-label="${n}"]`)?.dataset.akkOffen === 'true', { timeout: 3000 }, name)]
      : ['Eine geschlossene Karte', KARTE, () => seite.waitForFunction(() => location.pathname !== '/', { timeout: 3000 })],
  ];
  for (const [was, auswahl, wirkung] of tipps) {
    let name = '', scroll = null;
    if (!await vorDerApp({ seite, buehne, melde: (x) => melde(`${was}: ${x}`) }, ADRESSE, async () => {
      name = await seite.evaluate((a) => document.querySelector(a)?.getAttribute('aria-label'), auswahl);
      scroll = await tippe(seite, geraet, auswahl);
      await warte(100);
    })) continue;
    if (scroll === null) { melde(`${was}: nicht geprüft, das Ziel fehlt`); continue; }
    if (auswahl !== KARTE) {
      const y = await seite.evaluate(() => Math.round(scrollY));
      if (Math.abs(y - scroll) > 4) melde(`${was}: Die Seite springt beim Tausch von ${scroll} auf ${y} px`);
    }
    try { await wirkung(name); } catch { melde(`${was}, vor der App angetippt, bleibt ohne Wirkung`); }
  }

  // 2. Neu geladen mitten im Ablauf nach einem Unfall: vor und mit der App an derselben Stelle, und danach beim richtigen Schritt.
  await seite.evaluateOnNewDocument(() => {
    window.spur = [];
    const sieh = () => { if (document.querySelector('main h1')?.checkVisibility()) window.spur.push([Math.round(scrollY), !document.querySelector('#root [data-hinter-vorhang]')]); if (performance.now() < 5000) requestAnimationFrame(sieh); };
    requestAnimationFrame(sieh);
  });
  let stelle = 0;
  if (await vorDerApp({ seite, buehne, melde }, ADRESSE, async () => {})) {
    await warte(500);
    stelle = await seite.evaluate(() => { const y = Math.round(document.getElementById('unfall-schaden').getBoundingClientRect().top + scrollY + innerHeight * 2.2); window.scrollTo({ top: y, behavior: 'instant' }); return y; });
    await warte(400);
    buehne.app('zu');
    await seite.reload({ waitUntil: 'domcontentloaded' });
    await warte(600);
    buehne.app('auf');
    await seite.waitForFunction(APP_DA, { timeout: 10000, polling: 50 }).catch(() => melde('Neu geladen: Die App übernimmt nicht'));
    await warte(1200);
    const spur = await seite.evaluate(() => window.spur);
    const vor = spur.filter(([, app]) => !app);
    // Der Browser stellt die alte Stelle selbst wieder her, meist mit dem zweiten Bild. Davor steht die Seite oben.
    const falsch = spur.slice(6).find(([y]) => Math.abs(y - stelle) > 4);
    if (vor.length < 10 || spur.length < 20) melde(`Neu geladen: nicht geprüft (${vor.length} Bilder vor der App, ${spur.length} insgesamt)`);
    if (falsch) melde(`Neu geladen: ${falsch[1] ? 'mit' : 'vor'} der App bei ${falsch[0]} statt ${stelle} px`);
    // 2,2 von 4 Fensterhöhen des Wegs, also Schritt 3 von 5.
    const schritt = await seite.evaluate(() => [...document.querySelectorAll('#unfall-schaden article')].filter((k) => +getComputedStyle(k).opacity > 0.9 && getComputedStyle(k).pointerEvents !== 'none').map((k) => /Schritt (\d+)/.exec(k.textContent)?.[1]).join() || 'keiner');
    if (schritt !== '03') melde(`Neu geladen: Im Ablauf steht Schritt ${schritt} statt 03`);
  }

  // 3. Eine Datei, auf die der Rest wartet, bleibt aus oder kommt später.
  const ohne = async (muster, bedingung, ms, spaeter) => {
    buehne.ohne(muster, spaeter);
    await seite.goto('about:blank');
    await rufe(seite, buehne.basis + ADRESSE);
    const da = await seite.waitForFunction(bedingung, { timeout: ms, polling: 50 }).then(() => true, () => false);
    buehne.ohne(null);
    return da;
  };
  if (!await ohne(/\.woff2$/, () => document.querySelector('main h1')?.checkVisibility(), 1600)) melde('Kommt die Schrift nicht, bleibt die Seite leer');
  // Die App liegt noch, sie selbst wartet nicht auf die Schrift. `document.fonts.check` taugt hier nicht: Es meldet auch eine Schrift als
  // da, die noch lädt.
  buehne.app('zu');
  if (await ohne(/\.woff2$/, () => document.querySelector('main h1')?.checkVisibility() && [...document.fonts].some((f) => f.status === 'loading'), 1400, 700)) melde('Kommt die Schrift 0,7 s später, steht der Text erst in der Ersatzschrift da und springt dann um');
  buehne.app('auf');
  if (!await ohne(FOTO, APP_DA, 6000)) melde('Kommt das Kopffoto nicht, startet die App nicht');

  // 4. Die Gestaltung ist da, das Ende der Seite mit dem Startskript noch nicht. Zeichnete der Browser jetzt schon, lüden alle Fotos
  // neben dem großen (`textWartet`, scripts/lib/erst-der-inhalt.mjs).
  buehne.app('zu');
  buehne.endeSpaet(800);
  await seite.goto('about:blank');
  await rufe(seite, buehne.basis + ADRESSE);
  const frueh = await seite.evaluate(() => performance.getEntriesByType('resource').filter((e) => e.initiatorType === 'img' && e.startTime < performance.getEntriesByType('navigation')[0].domInteractive - 100).map((e) => e.name.split('/').pop()));
  buehne.endeSpaet(0);
  buehne.app('auf');
  if (!frueh.some((name) => FOTO.test(name))) melde(`Das Kopffoto lädt nicht als Erstes (${frueh.join(', ') || 'nichts'})`);
  if (frueh.length > 1) melde(`${frueh.length - 1} Fotos laden neben dem Kopffoto, bevor das Startskript da ist, zum Beispiel ${frueh.find((name) => !FOTO.test(name))}`);
  zeilen.push(`${geraet.name}: ${tipps.length} frühe Tipps, neu geladen bei ${stelle} px, ohne oder mit später Schrift, ohne Foto und mit spätem Seitenende bedient`);
}, { fehler: funde });
