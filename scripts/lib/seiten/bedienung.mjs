// BEDIENUNG VOR DER APP: Wer tippt, ein Formular ausfüllt, scrollt oder neu lädt, bevor die App da ist, verliert nichts
// (lib/erstaufbau.ts). Und wenn Schrift, Foto oder App ausbleiben, bleibt die Seite lesbar (scripts/lib/erst-der-inhalt.mjs).
import { sichtbar, tippe } from '../startseite/bedienung.mjs';
import { APP, APP_DA, mitBrowser, rufe, vorDerApp, warte } from '../startseite/dienst.mjs';

const FOTO = /-hochkant\.avif$|unfallinstandsetzung-hintergrund-leipzig-carcare\.webp$/;
const MIT_FOTO = '/unfallinstandsetzung-leipzig';
/** Irgendeine Datei zum Anhängen. Verschickt wird nichts. */
const ANHANG = 'public/assets/carcare-center-favicon-192.png';

/** Läuft in der Seite: Layout-Sprünge bis jetzt, und ob der Browser schon gezeichnet hatte, bevor das Ende der Seite kam. */
const SPRUNG = () => new Promise((fertig) => {
  const liste = [];
  new PerformanceObserver((l) => liste.push(...l.getEntries())).observe({ type: 'layout-shift', buffered: true });
  setTimeout(() => {
    const groesster = liste.sort((a, b) => b.value - a.value)[0]?.sources?.[0]?.node;
    fertig({
      wert: liste.reduce((summe, e) => summe + e.value, 0),
      wo: groesster ? `${groesster.nodeName.toLowerCase()} „${groesster.textContent.trim().slice(0, 30)}“` : '',
      gezeichnet: performance.getEntriesByName('first-contentful-paint')[0]?.startTime < performance.getEntriesByType('navigation')[0].domInteractive,
    });
  }, 100);
});

export const bedienung = ({ buehne, geraet, funde, zeilen }) => mitBrowser(geraet, async (seite) => {
  const melde = (x) => funde.push(`${geraet.name}, Bedienung: ${x}`);
  await seite.setCacheEnabled(false);
  const vor = (was, pfad, handeln) => vorDerApp({ seite, buehne, melde: (x) => melde(`${was}: ${x}`) }, pfad, handeln);

  // 1. Ein früher Tipp wirkt, sobald die App da ist, und die Seite bleibt, wo sie war.
  const FRAGE = '[data-auftritt^=faq-] button[aria-expanded=false]';
  const tipps = [
    ['„Auch als Gutschein“', '/fahrzeugaufbereitung-leipzig', 'main a[href="#gutschein"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[role=dialog]')],
    geraet.hasTouch
      ? ['Der Menüknopf', '/kontakt', 'header [aria-label="Menü öffnen"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[aria-label="Menü schließen"]')]
      : ['Die Suche', '/kontakt', 'header [aria-label="Suche öffnen"]', () => seite.waitForFunction(sichtbar, { timeout: 3000 }, '[role=dialog] input, [role=combobox]')],
    ['Eine Frage', '/leistungen', FRAGE, (frage) => seite.waitForFunction((f) => [...document.querySelectorAll('[data-auftritt^=faq-] button')].find((b) => b.textContent === f)?.getAttribute('aria-expanded') === 'true', { timeout: 3000 }, frage)],
  ];
  for (const [was, pfad, auswahl, wirkung] of tipps) {
    let text = '', scroll = null;
    if (!await vor(was, pfad, async () => { text = await seite.evaluate((a) => document.querySelector(a)?.textContent, auswahl); scroll = await tippe(seite, geraet, auswahl); await warte(100); })) continue;
    if (scroll === null) { melde(`${was}: nicht geprüft, das Ziel fehlt`); continue; }
    try { await wirkung(text); } catch { melde(`${was}, vor der App angetippt, bleibt ohne Wirkung`); }
  }

  // 2. Was schon im Formular steht, bleibt stehen, auch für React: Nach dem Tausch wird weitergetippt, und alles muss noch da sein.
  if (await vor('Bewerbung', '/karriere', async () => {
    await seite.evaluate(() => document.getElementById('bewerbung-name').scrollIntoView({ block: 'center', behavior: 'instant' }));
    await seite.type('#bewerbung-name', 'Erika Muster');
    await seite.select('#bewerbung-position', 'lackierer');
    await (await seite.$('#bewerbung-anhang')).uploadFile(ANHANG);
    await seite.type('#bewerbung-phone', '0341 12');
  })) {
    await warte(300);
    await seite.keyboard.type('3');
    await warte(100);
    const f = await seite.evaluate((anhang) => ({ name: document.getElementById('bewerbung-name').getAttribute('value'), stelle: document.getElementById('bewerbung-position').value, telefon: document.getElementById('bewerbung-phone').value, anhang: document.querySelector('form').textContent.includes(anhang) }), ANHANG.split('/').pop());
    if (f.name !== 'Erika Muster' || f.stelle !== 'lackierer' || f.telefon !== '0341 123' || !f.anhang) melde(`Im Formular geht Eingetragenes verloren: Name „${f.name}“, Stelle „${f.stelle}“, Telefon „${f.telefon}“, Anhang ${f.anhang ? 'da' : 'weg'}`);
  }
  const GUTSCHEIN = '/gutschein-fahrzeugaufbereitung-leipzig';
  const waehle = () => document.querySelector('input[name=gutschein-fahrzeug][value=gross]').click();
  if (await vor('Gutschein', GUTSCHEIN, () => seite.evaluate(waehle))) {
    await warte(300);
    if (!await seite.evaluate(() => document.querySelector('input[name=gutschein-fahrzeug][value=gross]').checked)) melde('Gutschein: Das vor der App gewählte Fahrzeug geht verloren');
  }
  // „Weiter“ wirkt, sobald die App da ist: Sie nennt, was noch fehlt. Der Browser allein lüde die Seite neu, mit der Auswahl in der Adresse.
  if (await vor('Gutschein', GUTSCHEIN, async () => { await seite.evaluate(waehle); await seite.evaluate(() => document.querySelector('form [type=submit]').click()); await warte(300); })) {
    await warte(300);
    const [adresse, antwort] = await seite.evaluate(() => [location.search, Boolean(document.querySelector('form [role=alert]'))]);
    if (adresse) melde(`Gutschein: „Weiter“ lädt die Seite vor der App neu, mit den Angaben in der Adresse (${adresse.slice(0, 40)})`);
    else if (!antwort) melde('Gutschein: „Weiter“, vor der App angetippt, bleibt ohne Wirkung');
  }

  // 3. Im ausgelieferten HTML steht immer der erste Reiter. Führt der Link auf einen anderen, darf der falsche nicht zu sehen sein.
  const REITER = () => { const e = document.querySelector('[data-reiter]'); return e.checkVisibility({ visibilityProperty: true }) ? (e.querySelector('button.cc-gradient-button')?.textContent ?? '') : 'verborgen'; };
  let reiter = '';
  if (await vor('Reiter', '/kontakt#contact-termin', async () => { reiter = await seite.evaluate(REITER); })) {
    const danach = await seite.evaluate(REITER);
    if (reiter !== 'verborgen') melde(`/kontakt#contact-termin zeigt vor der App den Reiter „${reiter.slice(0, 20)}“`);
    if (!/aufbereitung/i.test(danach)) melde(`/kontakt#contact-termin zeigt mit der App den Reiter „${danach.slice(0, 20)}“`);
  }

  // 4. Wer vom verlinkten Abschnitt schon weitergescrollt hat, wird nicht zurückgeholt.
  let ziel = 0;
  if (await vor('Abschnitt', '/fahrzeugaufbereitung-leipzig#preise', async () => { ziel = await seite.evaluate(() => { scrollBy({ top: 900, behavior: 'instant' }); return Math.round(scrollY); }); await warte(100); })) {
    await warte(700);
    const y = await seite.evaluate(() => Math.round(scrollY));
    if (Math.abs(y - ziel) > 4) melde(`Vom Abschnitt weitergescrollt auf ${ziel} px, mit der App steht die Seite bei ${y} px`);
  }

  // 5. Neu geladen mitten in der Seite: vor und mit der App an derselben Stelle.
  await seite.evaluateOnNewDocument(() => {
    window.spur = [];
    const sieh = () => { if (document.querySelector('main h1')?.checkVisibility()) window.spur.push([Math.round(scrollY), !document.querySelector('#root [data-vor-der-app]')]); if (performance.now() < 5000) requestAnimationFrame(sieh); };
    requestAnimationFrame(sieh);
  });
  if (await vor('Neu geladen', MIT_FOTO, async () => {})) {
    await warte(400);
    const LESEN = 2400;
    await seite.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), LESEN);
    await warte(300);
    buehne.app('zu');
    await seite.reload({ waitUntil: 'domcontentloaded' });
    await warte(500);
    buehne.app('auf');
    await seite.waitForFunction(APP_DA, { timeout: 10000, polling: 50 }).catch(() => melde('Neu geladen: Die App übernimmt nicht'));
    await warte(700);
    const spur = await seite.evaluate(() => window.spur);
    // Der Browser stellt die alte Stelle selbst wieder her, meist mit dem zweiten Bild. Davor steht die Seite oben.
    const falsch = spur.slice(6).find(([y]) => Math.abs(y - LESEN) > 4);
    if (spur.length < 20 || spur.filter(([, app]) => !app).length < 8) melde(`Neu geladen: nicht geprüft (${spur.length} Bilder)`);
    if (falsch) melde(`Neu geladen: ${falsch[1] ? 'mit' : 'vor'} der App bei ${falsch[0]} statt ${LESEN} px`);
  }

  // 6. Eine Datei, auf die der Rest wartet, bleibt aus oder kommt später.
  const ohne = async (muster, pfad, bedingung, ms, spaeter) => {
    buehne.ohne(muster, spaeter);
    await seite.goto('about:blank');
    await rufe(seite, buehne.basis + pfad);
    const da = await seite.waitForFunction(bedingung, { timeout: ms, polling: 50 }).then(() => true, () => false);
    buehne.ohne(null);
    return da;
  };
  if (!await ohne(/\.woff2$/, MIT_FOTO, () => document.querySelector('main h1')?.checkVisibility(), 1600)) melde('Kommt die Schrift nicht, bleibt die Seite leer');
  buehne.app('zu');
  if (await ohne(/\.woff2$/, MIT_FOTO, () => document.querySelector('main h1')?.checkVisibility() && [...document.fonts].some((f) => f.status === 'loading'), 1400, 700)) melde('Kommt die Schrift 0,7 s später, steht der Text erst in der Ersatzschrift da und springt dann um');
  buehne.app('auf');
  if (!await ohne(FOTO, MIT_FOTO, APP_DA, 6000)) melde('Kommt das Foto hinter der Seite nicht, startet die App nicht');

  // 7. Die App kommt gar nicht an: Alles bleibt lesbar, auch was sonst auf sie wartet, und wer scrollt, bekommt die Fotos.
  buehne.app('fehlt');
  await seite.goto('about:blank');
  await rufe(seite, `${buehne.basis}/karriere`);
  const verborgen = () => seite.waitForFunction(() => [...document.querySelectorAll('[data-ohne-versand],[data-reiter]')].every((e) => e.checkVisibility({ visibilityProperty: true })), { timeout: 3000, polling: 50 }).then(() => false, () => true);
  if (await verborgen()) melde('Ohne die App fehlt der Hinweis, wie die Bewerbung ankommt');
  await seite.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await warte(300);
  if (await seite.evaluate(() => [...document.querySelectorAll('#root img')].some((b) => b.style.translate))) melde('Ohne die App fehlen die Fotos weiter unten auch beim Scrollen');
  await seite.goto('about:blank');
  await rufe(seite, `${buehne.basis}/kontakt#contact-termin`);
  if (await verborgen()) melde('Ohne die App bleibt der Anfragebereich auf /kontakt#contact-termin leer');
  buehne.app('auf');

  // 8. Die Gestaltung ist da, das Ende der Seite mit dem Startskript noch nicht. Zeichnete der Browser jetzt schon, lüden alle Fotos auf
  // einmal (`textWartet`, scripts/lib/erst-der-inhalt.mjs).
  buehne.app('zu');
  buehne.endeSpaet(800);
  await seite.goto('about:blank');
  await rufe(seite, buehne.basis + MIT_FOTO);
  const frueh = await seite.evaluate(() => performance.getEntriesByType('resource').filter((e) => e.initiatorType === 'img' && e.startTime < performance.getEntriesByType('navigation')[0].domInteractive - 100).map((e) => e.name.split('/').pop()));
  buehne.endeSpaet(0);
  buehne.app('auf');
  if (frueh.length) melde(`${frueh.length} Fotos laden, bevor das Startskript da ist, zum Beispiel ${frueh[0]}`);

  // 9. Wer wiederkommt, sieht den Inhalt, noch bevor das Startskript da ist. Legt es dann die Fußzeile hinter die Seite, darf Chrome das
  // nicht als Sprung zählen: Google rechnete mit 0,87, erlaubt sind 0,1, obwohl ihn niemand sieht. Alle Seiten teilen sich das
  // Skript. Am Handy passt die Fußzeile nicht ins Fenster.
  if (!geraet.hasTouch) {
    await seite.evaluate(() => sessionStorage.setItem('cc-preloader-v1', '1'));
    buehne.endeSpaet(600);
    for (const pfad of [MIT_FOTO, '/kontakt', '/', '/autoaufbereitung-wissen']) {
      let sprung, versuch = 0;
      do {
        await seite.goto('about:blank');
        await rufe(seite, buehne.basis + pfad);
        await warte(200);
        sprung = await seite.evaluate(SPRUNG);
      } while (!sprung.gezeichnet && ++versuch < 3);
      if (!sprung.gezeichnet) melde(`${pfad}, wiederbesucht: nicht geprüft, der Browser zeichnet erst mit dem Startskript`);
      else if (sprung.wert > 0.05) melde(`${pfad}, wiederbesucht: Chrome zählt vor der App einen Layout-Sprung von ${sprung.wert.toFixed(2)}${sprung.wo && ` (${sprung.wo})`}`);
    }
    buehne.endeSpaet(0);
    await seite.goto(`${buehne.basis}/kontakt`, { waitUntil: 'domcontentloaded' });
    await seite.evaluate(() => sessionStorage.removeItem('cc-preloader-v1'));
  }

  // 10. Die zweite Seite des Besuchs: Die App liegt im Zwischenspeicher und wartet nicht noch auf das Foto.
  await seite.setCacheEnabled(true);
  await seite.goto(`${buehne.basis}/leistungen`, { waitUntil: 'load', timeout: 20000 });
  await seite.waitForFunction(APP_DA, { timeout: 10000, polling: 50 }).catch(() => { /* meldet schon der Teil Tausch */ });
  const zweite = [];
  const merke = (a) => { if (APP.test(new URL(a.url()).pathname)) zweite.push(Date.now()); };
  buehne.ohne(FOTO);
  seite.on('request', merke);
  const seit = Date.now();
  await rufe(seite, buehne.basis + MIT_FOTO);
  if (!await seite.waitForFunction(APP_DA, { timeout: 1800, polling: 50 }).then(() => true, () => false)) melde(`Zweite Seite des Besuchs: Die App wartet auf das Foto, obwohl sie schon da ist (${zweite.length ? `Start nach ${zweite[0] - seit} ms` : 'kein Start'})`);
  seite.off('request', merke);
  buehne.ohne(null);
  zeilen.push(`${geraet.name}: ${tipps.length} frühe Tipps, zwei Formulare, Reiter, Abschnitt, Neuladen, fehlende Dateien${geraet.hasTouch ? '' : ', Wiederkommen'} und die zweite Seite des Besuchs bedient`);
}, { fehler: funde });
