// BEDIENUNG: klickt sich durch, wie es ein Mensch täte. Getippt wird mit der Maus an die Stelle, die wirklich obenauf liegt,
// deshalb fällt auch ein verdeckter Knopf auf. `erwarte` wartet auf den richtigen Endzustand, nicht auf eine feste Zeit.
import { ARTIKEL } from '../../../data/wissen/bereiche.ts';
import { MIT_ENTWUERFEN } from '../dist-ordner.mjs';
import { UEBERSICHT, mitSeite, oeffne, warte } from './dienst.mjs';

const helfer = (seite, wo, funde) => {
  const melde = (x) => funde.Bedienung.push(`${wo}: ${x}`);
  const erwarte = async (was, bedingung, ...werte) => {
    try { await seite.waitForFunction(bedingung, { timeout: 4000, polling: 60 }, ...werte); return true; } catch { melde(was); return false; }
  };
  /** Sucht ein sichtbares Element nach Auswahl und Text, rollt es in die Fenstermitte und tippt darauf. */
  const tippe = async (auswahl, text = '', bleib = false) => {
    const griff = await seite.evaluateHandle((a, t) => [...document.querySelectorAll(a)].find((e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('[inert]') && e.getBoundingClientRect().width && (e.getAttribute('aria-label') ?? e.textContent).replace(/\s+/g, ' ').trim().includes(t)) ?? null, auswahl, text);
    const el = griff.asElement();
    if (!el) { melde(`nicht gefunden: ${auswahl} „${text}“`); return false; }
    if (bleib) await el.evaluate((e) => { const kasten = e.closest('[data-lenis-prevent]'); if (kasten) e.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    else if (await el.evaluate((e) => { const r = e.getBoundingClientRect(); if (r.top >= 170 && r.bottom <= innerHeight - 110) return false; window.scrollTo({ top: scrollY + r.top - innerHeight * 0.45, behavior: 'instant' }); return true; })) await warte(800);
    // Fährt eine Leiste gerade herein oder klappt das Verzeichnis erst auf, wartet man, bis der Knopf selbst obenauf liegt.
    await seite.waitForFunction((e) => { const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }, { timeout: 2000, polling: 60 }, el).catch(() => {});
    const ort = await el.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const oben = document.elementFromPoint(x, y);
      return { x, y, frei: Boolean(oben && (oben === document.documentElement ? oben.dataset.wechsel : e.contains(oben) || oben.contains(e))), oben: oben ? `${oben.tagName}.${String(oben.className).slice(0, 40)}` : 'nichts' };
    });
    if (!ort.frei) { melde(`verdeckt: ${auswahl} „${text}“ liegt unter ${ort.oben}`); return false; }
    await seite.mouse.click(ort.x, ort.y);
    await warte(120);
    return true;
  };
  return { melde, erwarte, tippe };
};

const h1 = (t) => document.querySelector('main h1')?.textContent.includes(t);
const ruhig = async (seite) => { let y = -1; for (let i = 0; i < 40; i += 1) { const neu = await seite.evaluate(() => Math.round(scrollY)); if (neu === y) return; y = neu; await warte(110); } };
const oberkante = (seite, auswahl) => seite.evaluate((a) => Math.round(document.querySelector(a)?.getBoundingClientRect().top ?? -1), auswahl);
const springe = async (seite, y) => { await seite.evaluate((z) => window.scrollTo({ top: z, behavior: 'instant' }), y); await warte(500); };
export const regler = (seite, auswahl, wert) => seite.evaluate((a, w) => { const e = document.querySelector(a); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, w); e.dispatchEvent(new Event('input', { bubbles: true })); }, auswahl, String(wert));
export const zeigen = async (seite, auswahl) => { await springe(seite, await seite.evaluate((a) => scrollY + document.querySelector(a).getBoundingClientRect().top - 170, auswahl)); await warte(500); };

export const lauf = (arbeit) => ({ breite, hoehe, funde }) => mitSeite({ breite, hoehe, fehler: funde.Browser }, async (seite) => {
  const breit = breite >= 1024;
  const h = helfer(seite, `${breite} px`, funde);
  /** Ein Punkt der Kopfzeile. Am Handy steckt er im Menü. */
  const kopfpunkt = async (name) => {
    if (!breit && await seite.evaluate(() => Boolean(document.querySelector('header [aria-label="Menü öffnen"]')))) { await h.tippe('header button', 'Menü öffnen', true); await warte(700); }
    await h.tippe('header a', name, true);
  };
  const suche = async (wort, ziel) => {
    await h.tippe('header button', 'Suche öffnen', true); await warte(700);
    await seite.keyboard.type(wort, { delay: 15 });
    await h.erwarte(`Suche nach „${wort}“ findet ${ziel} nicht`, (z) => document.querySelector(`[role=option][href="${z}"]`), ziel);
    await h.tippe(`[role=option][href="${ziel}"]`, '', true);
  };
  await arbeit({ seite, breit, kopfpunkt, suche, ...h });
  return 1;
});

export const wege = lauf(async ({ seite, breit, melde, erwarte, tippe }) => {
  await oeffne(seite, UEBERSICHT);
  if (await seite.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches) === false) melde('Prüfung läuft ohne „Bewegung verringern“, am Rechner des Users ist es an');
  // Zählt die Wechsel, bei denen das Foto wirklich wächst, und die, bei denen es ohne Gegenstück stehen bleibt, statt auszublenden.
  await seite.evaluate(() => {
    const echt = document.startViewTransition.bind(document);
    window.fotoWechsel = 0; window.fotoSteht = 0; window.fotoGeht = 0;
    const traeger = () => document.querySelectorAll('[style*="artikelfoto"]').length;
    const laeuft = (teil) => document.getAnimations().some((a) => a.effect?.pseudoElement === `::view-transition-${teil}(artikelfoto)`);
    document.startViewTransition = (f) => {
      const alt = traeger();
      const u = echt(f);
      u.ready.then(() => {
        if (laeuft('group')) window.fotoWechsel += 1;
        if (alt && !traeger()) { if (laeuft('old')) window.fotoGeht += 1; else window.fotoSteht += 1; }
      }, () => {});
      return u;
    };
  });

  // Verzeichnis: Artikel öffnen, zum Abschnitt springen, zurück an die alte Stelle
  await springe(seite, 1500); await warte(400);
  const vorher = await seite.evaluate(() => scrollY);
  if (breit) await tippe('.wi-weg .wi-artikel', 'Lackaufbereitung', true);
  else { await tippe('[data-ortszeile] button', '', true); await erwarte('Blatt „Inhalt“ öffnet nicht', () => document.querySelector('[role=dialog][aria-label=Inhalt]')); await warte(700); await tippe('.wi-blattartikel', 'Lackaufbereitung', true); }
  await erwarte('Artikel öffnet nicht aus dem Verzeichnis', h1, 'Lackaufbereitung');
  await warte(900);
  if (await seite.evaluate(() => scrollY > 4)) melde('Artikel beginnt nicht oben');
  if (breit) await tippe('.wi-weg .wi-abschnitt', 'Kostenfaktoren', true);
  else { await tippe('[data-ortszeile] button', '', true); await warte(700); await tippe('.wi-blattabschnitte a', 'Kostenfaktoren', true); }
  await warte(500); await ruhig(seite);
  const oben = await oberkante(seite, '#kosten-titel');
  if (oben < 100 || oben > 200) melde(`Sprung zu Kostenfaktoren endet bei ${oben} px`);
  if (!breit) await tippe('[data-ortszeile] button', '', true);
  await erwarte('Kostenfaktoren sind im Verzeichnis nicht markiert', () => [...document.querySelectorAll('.wi-abschnitt[data-hier=true], .wi-blattabschnitte [data-hier=true]')].some((e) => e.textContent === 'Kostenfaktoren'));
  await warte(600);
  await tippe(breit ? '.wi-weg .wi-bereich' : '.wi-blattbereich', 'Übersicht', true);
  await erwarte('Übersicht öffnet nicht', h1, 'verständlich erklärt');
  await warte(900);
  const nachher = await seite.evaluate(() => scrollY);
  if (Math.abs(nachher - vorher) > 60) melde(`Rückweg landet bei ${Math.round(nachher)} statt ${Math.round(vorher)} px`);

  // Aus der Zeile in den Artikel, „Weiterlesen“ führt durch alle sieben
  await tippe('[data-artikel]', 'Was ist Autoaufbereitung?');
  await erwarte('Artikel öffnet nicht aus der Übersicht', h1, 'Autoaufbereitung');
  await erwarte('Foto wächst nicht in den Artikel', () => window.fotoWechsel >= 1);
  const gesehen = new Set();
  for (let i = 0; i < 7; i += 1) {
    await warte(700);
    gesehen.add(await seite.evaluate(() => document.querySelector('main h1').textContent));
    const naechster = await seite.evaluate(() => document.querySelector('#weiter [data-artikel]').dataset.artikel);
    await springe(seite, await seite.evaluate(() => document.getElementById('weiter').getBoundingClientRect().top + scrollY - 100)); await warte(400);
    await tippe('#weiter [data-artikel]', '');
    await erwarte(`Weiterlesen öffnet ${naechster} nicht`, (s) => document.querySelector('.wi-artikel[aria-current=page]')?.getAttribute('href')?.endsWith(s), naechster);
  }
  if (gesehen.size !== 7) melde(`Weiterlesen zeigt ${gesehen.size} statt 7 Artikel`);
  await erwarte('Foto wächst beim Weiterlesen nicht jedes Mal', () => window.fotoWechsel >= 8);
  // Zurück an eine Stelle, an der die Zeile des Artikels nicht zu sehen ist: Das große Foto blendet aus, statt stehen zu bleiben.
  const klick = (ziel) => seite.evaluate((a) => document.querySelector(a).click(), ziel);
  await warte(700); await klick('.wi-weg .wi-bereich');
  await erwarte('Übersicht öffnet nicht aus dem Artikel', h1, 'verständlich erklärt');
  await warte(900); await springe(seite, 0);
  await klick('.wi-weg a[href$="/farbtongenauigkeit"]');
  await erwarte('Artikel öffnet nicht von ganz oben', h1, 'Farbton');
  // Gezählt wird ab hier: Auch der Rückweg davor kann schon ohne Gegenstück gewesen sein, je nachdem, wie lang die Übersicht ist.
  await warte(900); const gegangen = await seite.evaluate(() => window.fotoGeht); await klick('.wi-weg .wi-bereich');
  await erwarte('Foto bleibt beim Rückweg ohne Gegenstück stehen, statt auszublenden', (n) => window.fotoGeht === n + 1 && window.fotoSteht === 0, gegangen);

  // Zwei Klicks kurz hintereinander: Der zweite löst den ersten Wechsel ab, läuft selbst sauber durch und räumt am Ende auf.
  await warte(900);
  const mitten = await seite.evaluate(async () => {
    const ruhe = (ms) => new Promise((r) => { setTimeout(r, ms); });
    const los = (s) => document.querySelector(`.wi-weg a[href$="${s}"]`).click();
    los('/innenaufbereitung'); await ruhe(200); los('/spot-repair'); await ruhe(200);
    return document.documentElement.dataset.wechsel;
  });
  if (mitten !== 'vor') melde(`schneller zweiter Klick: Wechsel läuft ohne Richtung (${mitten})`);
  await erwarte('schneller zweiter Klick endet nicht beim zweiten Artikel', h1, 'Spot-Repair');
  await erwarte('Wechsel räumt nicht auf', () => !document.documentElement.dataset.wechsel && ![...document.querySelectorAll('[style*=artikelfoto]')].length);
});

export const werkzeuge = lauf(async ({ seite, erwarte, tippe, melde }) => {
  await oeffne(seite, '/wissen/lackaufbereitung#werkzeug'); await zeigen(seite, '.wi-lackregler');
  await warte(1300); await regler(seite, '.wi-lackregler input', 100);
  await erwarte('Lackschnitt reagiert nicht auf den Regler', () => /Kurz vor dem Blech/.test(document.querySelector('#werkzeug [data-an=true]').textContent));
  await tippe('#werkzeug button', 'Mit einem Haar vergleichen');
  await erwarte('Haar erscheint nicht', () => document.querySelector('.wi-schnitt .haar'));

  await oeffne(seite, '/wissen/innenaufbereitung#werkzeug'); await zeigen(seite, '.wi-regelbild'); await warte(2800);
  const bild = await seite.evaluate(() => { const r = document.querySelector('.wi-regelbild').getBoundingClientRect(); return { x: r.left, y: r.top + Math.min(260, r.height / 2), b: r.width }; });
  await seite.mouse.move(bild.x + bild.b / 2, bild.y); await seite.mouse.down(); await seite.mouse.move(bild.x + bild.b * 0.2, bild.y, { steps: 6 }); await seite.mouse.up();
  await erwarte('Vorher/Nachher folgt dem Ziehen nicht', () => Math.abs(document.querySelector('.wi-regelbild input').value - 20) < 3);

  await oeffne(seite, '/wissen/leasingrueckgabe-vorbereiten#werkzeug'); await zeigen(seite, '.wi-abhaken');
  await seite.evaluate(() => document.querySelectorAll('.wi-abhaken').forEach((l) => l.click()));
  await erwarte('Checkliste zählt nicht mit', () => { const n = document.querySelectorAll('.wi-abhaken').length; return document.querySelector('#werkzeug b').textContent === String(n); });

  // Alle Fragen und Ergebnisse stehen im HTML, zu sehen ist immer nur eine Lage: `data-an`.
  const ergebnis = (titel) => document.querySelector('#werkzeug [data-an=true] [data-an=true] h3')?.textContent === titel;
  await oeffne(seite, '/wissen/dellen-ohne-lackieren-entfernen#werkzeug');
  for (let i = 0; i < 4; i += 1) { await tippe('#werkzeug button', 'Ja'); await warte(450); }
  await erwarte('Dellencheck kommt mit vier Ja nicht zu „Gute Voraussetzungen“', ergebnis, 'Gute Voraussetzungen.');
  await tippe('#werkzeug button', 'Noch einmal'); await warte(450);
  await tippe('#werkzeug button', 'Nein'); await warte(450);
  for (let i = 0; i < 3; i += 1) { await tippe('#werkzeug button', 'Ja'); await warte(450); }
  await erwarte('Dellencheck nennt bei beschädigtem Lack nicht „Drücken allein reicht hier nicht“', ergebnis, 'Drücken allein reicht hier nicht.');
  await tippe('#werkzeug a', 'Was ist Spot-Repair?');
  await erwarte('Dellencheck führt nicht zu Spot-Repair', h1, 'Spot-Repair');
  // Nur mit der Tastatur: Der gedrückte Knopf verschwindet, der Platz darf es nicht.
  await oeffne(seite, '/wissen/dellen-ohne-lackieren-entfernen#werkzeug');
  const auf = (text) => seite.evaluate((t) => [...document.querySelectorAll('#werkzeug button')].find((b) => b.textContent.trim() === t).focus({ preventScroll: true }), text);
  await auf('Ja');
  for (let i = 0; i < 4; i += 1) { await seite.keyboard.press('Enter'); await warte(450); }
  await erwarte('Dellencheck: Mit der Tastatur geht der Platz nach der letzten Antwort verloren', () => document.activeElement?.matches('#werkzeug [data-an=true] > [tabindex="-1"]'));
  await auf('Noch einmal'); await seite.keyboard.press('Enter');
  await erwarte('Dellencheck: Mit der Tastatur geht der Platz nach „Noch einmal“ verloren', () => document.activeElement?.textContent.trim() === 'Ja');

  const farbkreis = (soll) => { const r = parseFloat(getComputedStyle(document.querySelector('.wi-flaeche-farbe')).getPropertyValue('--wi-r')); return Math.abs(r / document.querySelector('.wi-flaeche').clientWidth - soll) < 0.02; };
  await oeffne(seite, '/wissen/spot-repair#werkzeug'); await zeigen(seite, '.wi-flaeche');
  await tippe('#werkzeug [role=radio]', 'Spot-Repair');
  await erwarte('Spot-Repair färbt nicht nur die Stelle', farbkreis, 0.15);
  await tippe('#werkzeug [role=radio]', 'Ganzes Bauteil');
  await erwarte('Ganzes Bauteil färbt nicht die ganze Tür', farbkreis, 1.18);
  await erwarte('Fläche schaltet nicht um', () => document.querySelector('.wi-flaeche').dataset.art === 'ganz' && /komplette Tür/.test(document.querySelector('#werkzeug [data-an=true]').textContent));
  await oeffne(seite, '/wissen/farbtongenauigkeit#werkzeug'); await zeigen(seite, '.wi-effektlack');
  await tippe('#werkzeug [role=radio]', 'Gemessen');
  await erwarte('Farbton schaltet nicht um', () => document.querySelector('#werkzeug [aria-checked=true]').textContent.includes('Gemessen') && /Ist-Ton/.test(document.querySelector('#werkzeug [data-an=true]').textContent));
  // Handys nehmen einer Seite im Hintergrund die Grafik weg. Bekommt sie sie zurück, muss das Blech von selbst wieder dastehen.
  const deckung = await seite.evaluate(async () => {
    const c = document.querySelector('.wi-effektlack'), gl = c.getContext('webgl'), hebel = gl.getExtension('WEBGL_lose_context'), punkt = new Uint8Array(4);
    const auf = (was, tun = () => {}) => new Promise((r) => { c.addEventListener(was, () => { tun(); r(); }, { once: true }); setTimeout(r, 1500); });
    const weg = auf('webglcontextlost'); hebel.loseContext(); await weg; await new Promise((r) => { setTimeout(r, 100); });
    const da = auf('webglcontextrestored', () => gl.readPixels(gl.drawingBufferWidth >> 2, gl.drawingBufferHeight >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, punkt)); hebel.restoreContext(); await da;
    return punkt[3];
  });
  if (deckung < 200) melde(`Farbton bleibt leer, nachdem der Browser die Grafik entzogen und zurückgegeben hat (Deckung ${deckung})`);
});

export const nachschlagen = lauf(async ({ seite, breit, erwarte, tippe, melde }) => {
  await oeffne(seite, '/wissen/innenaufbereitung#fragen');
  await tippe('#fragen button[aria-expanded=false]', '');
  await erwarte('Frage klappt nicht auf', () => document.querySelector('#fragen [aria-expanded=true]'));
  await oeffne(seite, '/wissen#am-auto'); await zeigen(seite, breit ? '.wi-auto' : '[aria-label="Stelle am Auto wählen"]');
  await tippe(breit ? '.wi-stelle' : '[aria-label="Stelle am Auto wählen"] button', 'Felge');
  await erwarte('Stelle am Auto zeigt nicht die Antwort zur Felge', () => { const k = document.querySelector('.wi-antwort[data-da=true] [data-an=true]'); return k && /^Felge/.test(k.textContent) && k.checkVisibility({ visibilityProperty: true, opacityProperty: true }); });
  // Sieben Antworten liegen übereinander. Zu sehen und zu lesen sein darf nur eine.
  await warte(1200);
  const da = await seite.evaluate(() => [...document.querySelectorAll('.wi-antwort h3')].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })).length);
  if (da !== 1) melde(`am Auto sind ${da} Antworten zugleich zu sehen`);
  const erreichbar = await seite.evaluate(() => [...document.querySelectorAll('.wi-stelle')].filter((e) => !e.closest('[inert]') && e.tabIndex >= 0).length);
  if (erreichbar !== 1) melde(`am Auto erreicht die Tabulatortaste nach der Wahl ${erreichbar} Punkte, zu sehen ist einer`);
  await tippe('.wi-antwort [data-an=true] h3 ~ a', '');
  await erwarte('Stelle am Auto führt nicht zum Artikel', () => document.querySelector('[data-kopffoto]'));
  await oeffne(seite, '/wissen#fachwoerter'); await tippe('.wi-wort', 'Klarlack');
  await erwarte('Fachwort wird nicht erklärt', (b) => (b ? document.querySelector('#fachwoerter [data-an=true] h3') : document.querySelector('[role=dialog][aria-label=Fachwort] h3'))?.textContent === 'Klarlack', breit);
  await warte(700);
  const worte = await seite.evaluate(() => [...document.querySelectorAll('#fachwoerter h3, [role=dialog] h3')].filter((e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true })).length);
  if (worte !== 1) melde(`${worte} Fachwörter zugleich erklärt`);
  if (!breit) { await seite.keyboard.press('Escape'); await erwarte('Blatt schließt nicht mit Escape', () => !document.querySelector('[role=dialog][aria-label=Fachwort]')); }
});

/** Kopfzeile, Suche und der Weg hinaus und wieder zurück. */
export const kopf = lauf(async ({ seite, erwarte, tippe, kopfpunkt, suche }) => {
  await oeffne(seite, '/wissen/lackaufbereitung');
  await springe(seite, 1200);
  await kopfpunkt('Karriere');
  await erwarte('„Karriere“ führt nicht auf die Seite', () => location.pathname === '/karriere' && !document.querySelector('[data-ortszeile], .wi-weg'));
  await erwarte('Karriere behält die Angaben des Wissensbereichs für Suchmaschinen', () => document.querySelector('meta[name=robots]').content === 'index, follow' && document.querySelector('link[rel=canonical]').href.endsWith('/karriere') && ![...document.querySelectorAll('script[type="application/ld+json"]')].some((s) => /"Article"/.test(s.textContent)));
  await warte(700);
  await seite.goBack();
  await erwarte('Zurück-Taste führt nicht in den Artikel', h1, 'Lackaufbereitung');
  await erwarte('Zurück-Taste führt nicht an die alte Stelle', () => Math.abs(scrollY - 1200) < 60);
  // Wer gleich nach dem Scrollen tippt, muss auch an diese Stelle zurückkommen. Beides im selben Augenblick.
  await seite.evaluate(() => { window.scrollTo({ top: 2100, behavior: 'instant' }); [...document.querySelectorAll('header a')].find((a) => a.getAttribute('href') === '/').click(); });
  await erwarte('Logo führt nicht auf die Startseite', () => location.pathname === '/');
  await warte(700); await seite.goBack();
  await erwarte('Zurück-Taste vergisst die Stelle, wenn man gleich nach dem Scrollen tippt', () => Math.abs(scrollY - 2100) < 60);
  await kopfpunkt('Wissen');
  await erwarte('„Wissen“ im Kopf führt nicht zur Übersicht', h1, 'verständlich erklärt');
  await warte(1000);
  await suche('Dreischichtlack', '/wissen#fachwoerter');
  await erwarte('Suchtreffer springt nicht zu den Fachwörtern', () => { const o = document.getElementById('fachwoerter-titel')?.getBoundingClientRect().top ?? -1; return o > 90 && o < 230; });
  await warte(700);
  await suche('Farbtongenauigkeit', '/wissen/farbtongenauigkeit');
  await erwarte('Suchtreffer öffnet den Artikel nicht', h1, 'Farbton');
  await erwarte('Artikel ohne eigene Angaben für Suchmaschinen', (entwurf) => (entwurf ? /noindex/.test(document.querySelector('meta[name=robots]').content) : /max-image-preview:large/.test(document.querySelector('meta[name=robots]').content) && document.querySelector('link[rel=canonical]').href.endsWith('/wissen/farbtongenauigkeit')) && /wissen-farbtongenauigkeit/.test(document.querySelector('meta[property="og:image"]').content), MIT_ENTWUERFEN);
  // Absichtlich mitten im Seitenwechsel: Der Klick darf nicht verloren gehen.
  await warte(700); await springe(seite, 0);
  await tippe('[data-kopfknopf]', '');
  await erwarte('„Termin anfragen“ öffnet das Anfragefenster nicht', () => document.querySelector('[role=dialog][aria-label="Anfrage stellen"]'));
  await warte(500); await seite.keyboard.press('Escape');
  await erwarte('Anfragefenster schließt nicht mit Escape', () => !document.querySelector('[role=dialog][aria-label="Anfrage stellen"]'));
});

/** Einstieg von außen: jede Adresse, die jemand haben kann, und der erste Klick von einer anderen Seite. */
export const adressen = lauf(async ({ seite, breit, melde, erwarte, kopfpunkt }) => {
  // Auch die Sprungziele der Seite bis 2026-12-29 (`#artikel`, `#definition-heading`) müssen noch an der richtigen Stelle landen.
  for (const [pfad, id] of [['/wissen#lack', 'lack'], ['/wissen#artikel', 'aufbereitung'], ['/wissen/spot-repair#kosten', 'kosten'], ['/wissen/spot-repair#definition-heading', 'definition']]) {
    await oeffne(seite, pfad); await warte(500);
    const oben = await oberkante(seite, `#${id}-titel`);
    if (oben < 90 || oben > 230) melde(`${pfad} steht bei ${oben} px`);
  }
  // Google und KI-Suchen verlinken gern auf einen Satz (`#:~:text=`). Der Browser rollt schon vor der App dorthin, sie darf ihn nicht
  // zurückholen, auch nicht auf den übrigen Seiten. Steht der Satz in einer geschlossenen Antwort, geht sie auf. Zweimal, denn beim
  // zweiten Aufruf liegt alles bereit und die Reihenfolge ist eine andere.
  for (const [pfad, text] of [
    ['/wissen/lackaufbereitung', 'Polieren ohne gründliche'], ['/wissen/lackaufbereitung', ARTIKEL.find((a) => a.slug === 'lackaufbereitung').faqs.at(-1).answer.slice(0, 40).replace(/\s\S*$/, '')],
    ['/smart-repair-leipzig', 'Farbtongenaue Lackinstandsetzung mit langlebigem'], ['/smart-repair-leipzig', 'Nicht immer kann Spot-Repair angewendet werden'],
  ]) {
    for (const mal of ['ersten', 'zweiten']) {
      await oeffne(seite, `${pfad}#:~:text=${encodeURIComponent(text).replaceAll('-', '%2D')}`); await warte(1200);
      const [satz, unten] = await seite.evaluate((t) => [Math.round([...document.querySelectorAll('main li, main p, main span')].filter((e) => e.textContent.includes(t) && e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })).at(-1)?.getBoundingClientRect().top ?? -1), innerHeight - 60], text);
      if (satz < 90 || satz > unten) melde(`Link auf „${text}“ in ${pfad} landet beim ${mal} Aufruf falsch, ${satz < 0 ? 'der Satz ist nicht zu sehen' : `der Satz steht bei ${satz} px`}`);
    }
  }
  await oeffne(seite, '/wissen/');
  await erwarte('Adresse mit Schrägstrich zeigt die Übersicht nicht', h1, 'verständlich erklärt');
  if (!MIT_ENTWUERFEN) await erwarte('Adresse mit Schrägstrich nennt nicht /wissen als bevorzugte', () => document.querySelector('link[rel=canonical]').href.endsWith('/wissen'));
  await oeffne(seite, '/wissen/gibt-es-nicht');
  await erwarte('unbekannter Artikel zeigt keine Fehlerseite', () => /nicht gefunden/.test(document.querySelector('main h1').textContent) && /noindex/.test(document.querySelector('meta[name=robots]').content));

  // Von der Startseite, während das Paket noch lädt: Die alte Seite bleibt stehen, bis die neue da ist.
  await seite.setRequestInterception(true);
  seite.on('request', async (a) => { if (/WissenPage[^/]*\.js/.test(a.url())) await warte(1200); await a.continue(); });
  await oeffne(seite, '/'); await springe(seite, 900);
  await seite.evaluate(() => {
    window.leer = 0; window.gezaehlt = 0;
    const sieh = () => { window.gezaehlt += 1; if ((document.querySelector('main')?.textContent ?? '').trim().length < 400) window.leer += 1; requestAnimationFrame(sieh); };
    sieh();
  });
  await kopfpunkt('Wissen');
  if (await seite.evaluate(() => /verständlich erklärt/.test(document.querySelector('main h1').textContent))) melde('Das Paket war schon da, der langsame Fall ist nicht geprüft');
  await erwarte('„Wissen“ öffnet von der Startseite nicht', h1, 'verständlich erklärt');
  await warte(900);
  const { leer, gezaehlt, y } = await seite.evaluate(() => ({ leer: window.leer, gezaehlt: window.gezaehlt, y: scrollY }));
  if (leer) melde(`Beim Wechsel von der Startseite war die Seite ${leer} von ${gezaehlt} Bildern lang leer`);
  if (gezaehlt < 5) melde(`Beim Wechsel von der Startseite nur ${gezaehlt} Bilder gezählt`);
  if (y > 4) melde(`Übersicht beginnt von der Startseite aus bei ${Math.round(y)} px`);
  if (breit && !await seite.evaluate(() => Boolean(document.querySelector('.wi-weg [aria-current]')))) melde('Verzeichnis markiert nach dem Wechsel nichts');
  await seite.goBack();
  await erwarte('Zurück-Taste führt nicht auf die Startseite', () => location.pathname === '/' && !document.querySelector('.wi-weg'));
});
