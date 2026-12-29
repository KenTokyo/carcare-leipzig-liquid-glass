// RÜCKKEHR: Wo steht man, und was ist eingerahmt, nachdem man eine Seite verlassen hat und wiederkommt? Dazu der Doppelklick,
// dessen zweiter Klick schon die neue Seite trifft.
//
// WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST: Sie läuft in Chrome. Chrome behält die Stelle einer Seite aus dem
// Zwischenspeicher immer, Safari nur, wenn `scrollRestoration` beim Verlassen auf `auto` steht. Und den blauen Rahmen nach einem Tipp
// zeichnet nur Safari. Beides wird hier an der Voraussetzung geprüft (Einstellung, Merkmal am Ziel), gesehen hat es nur, wer es auf
// einem iPhone ausprobiert.
import { UEBERSICHT, mitSeite, oeffne, warte } from './dienst.mjs';

const ARTIKEL = `${UEBERSICHT}/spot-repair`;

export const rueckkehr = ({ breite, hoehe, funde }) => mitSeite({ breite, hoehe, fehler: funde.Browser }, async (seite) => {
  const melde = (x) => funde.Bedienung.push(`${breite} px: ${x}`);
  const bis = async (was, bedingung, ...werte) => { try { await seite.waitForFunction(bedingung, { timeout: 5000, polling: 50 }, ...werte); return true; } catch { melde(was); return false; } };
  const pfad = (p) => location.pathname === p;
  const springe = async (y) => { await seite.evaluate((z) => window.scrollTo({ top: z, behavior: 'instant' }), y); await warte(500); };
  const tippe = async (x, y) => { if (breite < 1024) await seite.touchscreen.tap(x, y); else await seite.mouse.click(x, y); };

  // 1. Auf eine Leistungsseite und wieder zurück. Der Browser holt den Artikel aus seinem Zwischenspeicher, kein Skript läuft neu an.
  await oeffne(seite, ARTIKEL);
  await springe(2400);
  await seite.evaluate(() => {
    addEventListener('pagehide', () => { window.beimGehen = history.scrollRestoration; });
    addEventListener('pageshow', (e) => { window.ausSpeicher = e.persisted; });
    document.querySelector('main a[href="/smart-repair-leipzig"]').click();
  });
  if (await bis('Der Artikel führt nicht auf die Leistungsseite', pfad, '/smart-repair-leipzig')) {
    await warte(900);
    await seite.goBack();
    await bis('Zurück führt nicht in den Artikel', pfad, ARTIKEL);
    await warte(1500);
    const { beimGehen, ausSpeicher, y, danach } = await seite.evaluate(() => ({ beimGehen: window.beimGehen, ausSpeicher: window.ausSpeicher, y: Math.round(scrollY), danach: history.scrollRestoration }));
    if (!ausSpeicher) melde('Der Browser hat den Artikel nicht aus dem Zwischenspeicher geholt, das Zurückwischen ist nicht geprüft');
    else if (beimGehen !== 'auto') melde(`Beim Verlassen stellt die Seite „${beimGehen}“ ein: Safari zeigt sie beim Zurückwischen am Anfang`);
    else if (danach !== 'manual') melde('Nach der Rückkehr bestimmt die Seite ihre Stelle nicht wieder selbst');
    if (Math.abs(y - 2400) > 20) melde(`Zurück von der Leistungsseite steht der Artikel bei ${y} statt 2400 px`);
    // Wer gleich nach dem Scrollen geht, ohne auf der Seite zu tippen (Wischgeste, Adresszeile, Lesezeichen), kommt an die letzte Stelle.
    await seite.evaluate(() => { window.scrollTo({ top: 3100, behavior: 'instant' }); setTimeout(() => { location.href = '/kontakt'; }, 40); });
    if (await bis('Der Artikel führt nicht auf die Kontaktseite', pfad, '/kontakt')) {
      await warte(900); await seite.goBack();
      await bis('Zurück von der Kontaktseite führt nicht in den Artikel', pfad, ARTIKEL); await warte(1200);
      const z = await seite.evaluate(() => Math.round(scrollY));
      if (Math.abs(z - 3100) > 20) melde(`Gleich nach dem Scrollen verlassen: Der Artikel steht bei ${z} statt 3100 px`);
    }
  }

  // 2. Kein Rahmen um das Ziel eines Sprungs. Mit der Tastatur geöffnet, zeichnet ihn auch Chrome, sobald das Merkmal fehlt.
  const rahmen = () => seite.evaluate(() => { const e = document.activeElement; return { wer: e.id || e.dataset.artikel || e.tagName, an: getComputedStyle(e).outlineStyle !== 'none', merkmal: e.hasAttribute('data-sprungziel') }; });
  const ZEILE = '[data-artikel="farbtongenauigkeit"]';
  const zurZeile = () => seite.evaluate((z) => { const r = document.querySelector(z).getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - innerHeight * 0.4, behavior: 'instant' }); }, ZEILE);
  await oeffne(seite, UEBERSICHT);
  await zurZeile(); await warte(900);
  await seite.focus(ZEILE); await seite.keyboard.press('Enter');
  await bis('Enter öffnet den Artikel nicht', pfad, `${UEBERSICHT}/farbtongenauigkeit`); await warte(900);
  let r = await rahmen();
  if (r.wer !== 'kopf' || r.an) melde(`Nach dem Öffnen mit der Tastatur steht der Fokus auf ${r.wer}${r.an ? ', mit Rahmen um den ganzen Artikelkopf' : ''}`);
  await seite.keyboard.press('Shift'); // Die letzte Eingabe war die Tastatur: Der Rahmen um die Zeile gehört dazu.
  await seite.goBack(); await warte(1100);
  r = await rahmen();
  if (r.wer !== 'farbtongenauigkeit' || r.merkmal) melde(`Zurück mit der Tastatur: Fokus auf ${r.wer}, Rahmen ${r.merkmal ? 'unterdrückt' : 'erlaubt'}`);
  const mitte = await seite.evaluate((z) => { const k = document.querySelector(z).getBoundingClientRect(); return [k.left + k.width / 2, k.top + k.height / 2]; }, ZEILE);
  await tippe(...mitte);
  await bis('Tippen öffnet den Artikel nicht', pfad, `${UEBERSICHT}/farbtongenauigkeit`); await warte(900);
  await seite.goBack(); await warte(1100);
  r = await rahmen();
  if (r.wer !== 'farbtongenauigkeit' || r.an || !r.merkmal) melde(`Zurück nach einem Tipp: Fokus auf ${r.wer}, in Safari ${r.merkmal ? 'ohne' : 'mit'} Rahmen`);

  // 3. Doppelklick auf eine Zeile, genau dort, wo im Artikel gleich „Termin anfragen“ steht. Er darf das Anfragefenster nicht öffnen.
  // Auf kleinen Telefonen liegt der Knopf unter dem Fensterrand, deshalb hier ein langes.
  if (breite < 700) await seite.setViewport({ width: breite, height: 930, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await oeffne(seite, `${UEBERSICHT}/farbtongenauigkeit`);
  const [x, y, frei] = await seite.evaluate(() => { const k = document.querySelector('[data-kopfknopf]'), r = k.getBoundingClientRect(), ort = [r.left + r.width / 2, r.top + r.height / 2]; return [...ort, Boolean(document.elementFromPoint(...ort)?.closest('[data-kopfknopf]'))]; });
  if (!frei) melde('Doppelklick nicht geprüft: „Termin anfragen“ liegt unter dem Fensterrand oder einer Leiste');
  for (const pause of [90, 260]) {
    await oeffne(seite, UEBERSICHT);
    await seite.evaluate((z, ziel) => { const k = document.querySelector(z).getBoundingClientRect(); window.scrollTo({ top: scrollY + k.top + k.height / 2 - ziel, behavior: 'instant' }); }, ZEILE, y);
    await warte(900);
    const trifft = await seite.evaluate((z, a, b) => Boolean(document.elementFromPoint(a, b)?.closest(z)), ZEILE, x, y);
    if (!trifft) { melde('Doppelklick nicht geprüft: Die Zeile liegt nicht unter der Maus'); continue; }
    if (breite < 1024) { await tippe(x, y); await warte(pause); await tippe(x, y); } else { await seite.mouse.click(x, y, { delay: 5 }); await warte(pause); await seite.mouse.move(x, y); await seite.mouse.down({ clickCount: 2 }); await seite.mouse.up({ clickCount: 2 }); }
    await warte(1700);
    const danach = await seite.evaluate(() => ({ ort: location.pathname, fenster: Boolean(document.querySelector('[role=dialog]')) }));
    if (danach.ort !== `${UEBERSICHT}/farbtongenauigkeit` || danach.fenster) melde(`Doppelklick (${pause} ms) auf eine Zeile endet auf ${danach.ort}${danach.fenster ? ' mit offenem Anfragefenster' : ''}`);
  }
  return 7;
});
