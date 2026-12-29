// BEDIENUNG: klickt sich durch, wie es ein Mensch täte. Getippt wird mit der Maus an die Stelle, die wirklich obenauf liegt,
// deshalb fällt auch ein verdeckter Knopf auf. `erwarte` wartet auf den richtigen Endzustand, nicht auf eine feste Zeit.
import { mitSeite, oeffne, warte } from './dienst.mjs';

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

const regler = (seite, auswahl, wert) => seite.evaluate((a, w) => { const e = document.querySelector(a); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, w); e.dispatchEvent(new Event('input', { bubbles: true })); }, auswahl, String(wert));
const zeigen = async (seite, auswahl) => { await seite.evaluate((a) => { const r = document.querySelector(a).getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top - 170, behavior: 'instant' }); }, auswahl); await warte(1000); };

const lauf = (arbeit) => ({ breite, hoehe, funde }) => mitSeite({ breite, hoehe, fehler: funde.Browser }, async (seite) => {
  await arbeit({ seite, breit: breite >= 1024, ...helfer(seite, `${breite} px`, funde) });
  return 1;
});

export const wege = lauf(async ({ seite, breit, melde, erwarte, tippe }) => {
  if (await seite.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)) melde('Bewegungen sind abgeschaltet');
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
  await seite.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await warte(900);
  const vorher = await seite.evaluate(() => scrollY);
  if (breit) await tippe('.wi-weg .wi-artikel', 'Lackaufbereitung', true);
  else { await tippe('[data-ortszeile] button', '', true); await erwarte('Blatt „Inhalt“ öffnet nicht', () => document.querySelector('[role=dialog][aria-label=Inhalt]')); await warte(700); await tippe('.wi-blattartikel', 'Lackaufbereitung', true); }
  await erwarte('Artikel öffnet nicht aus dem Verzeichnis', h1, 'Lackaufbereitung');
  await warte(900);
  if (await seite.evaluate(() => scrollY > 4)) melde('Artikel beginnt nicht oben');
  if (breit) await tippe('.wi-weg .wi-abschnitt', 'Kostenfaktoren', true);
  else { await tippe('[data-ortszeile] button', '', true); await warte(700); await tippe('.wi-blattabschnitte a', 'Kostenfaktoren', true); }
  await warte(500); await ruhig(seite);
  const oben = await seite.evaluate(() => Math.round(document.getElementById('kosten-titel').getBoundingClientRect().top));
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
    await seite.evaluate(() => window.scrollTo({ top: document.getElementById('weiter').getBoundingClientRect().top + scrollY - 100, behavior: 'instant' }));
    await warte(900);
    await tippe('#weiter [data-artikel]', '');
    await erwarte(`Weiterlesen öffnet ${naechster} nicht`, (s) => document.querySelector('.wi-artikel[aria-current=page]')?.getAttribute('href')?.endsWith(s), naechster);
  }
  if (gesehen.size !== 7) melde(`Weiterlesen zeigt ${gesehen.size} statt 7 Artikel`);
  await erwarte('Foto wächst beim Weiterlesen nicht jedes Mal', () => window.fotoWechsel >= 8);
  // Zurück an eine Stelle, an der die Zeile des Artikels nicht zu sehen ist: Das große Foto blendet aus, statt stehen zu bleiben.
  const klick = (ziel) => seite.evaluate((a) => document.querySelector(a).click(), ziel);
  await warte(700); await klick('.wi-weg .wi-bereich');
  await erwarte('Übersicht öffnet nicht aus dem Artikel', h1, 'verständlich erklärt');
  await warte(900); await seite.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await warte(400); await klick('.wi-weg a[href$="/farbtongenauigkeit"]');
  await erwarte('Artikel öffnet nicht von ganz oben', h1, 'Farbton');
  await warte(900); await klick('.wi-weg .wi-bereich');
  await erwarte('Foto bleibt beim Rückweg ohne Gegenstück stehen, statt auszublenden', () => window.fotoGeht === 1 && window.fotoSteht === 0);

  // Zwei Klicks kurz hintereinander: Der zweite löst den ersten Wechsel ab, läuft selbst sauber durch und räumt am Ende auf.
  await warte(900);
  const mitten = await seite.evaluate(async () => {
    const ruhe = (ms) => new Promise((r) => { setTimeout(r, ms); });
    const klick = (s) => document.querySelector(`.wi-weg a[href$="${s}"]`).click();
    klick('/innenaufbereitung'); await ruhe(200); klick('/spot-repair'); await ruhe(200);
    return document.documentElement.dataset.wechsel;
  });
  if (mitten !== 'vor') melde(`schneller zweiter Klick: Wechsel läuft ohne Richtung (${mitten})`);
  await erwarte('schneller zweiter Klick endet nicht beim zweiten Artikel', h1, 'Spot-Repair');
  await erwarte('Wechsel räumt nicht auf', () => !document.documentElement.dataset.wechsel && ![...document.querySelectorAll('[style*=artikelfoto]')].length);
});

export const werkzeuge = lauf(async ({ seite, erwarte, tippe }) => {
  await oeffne(seite, 'probe/lackaufbereitung'); await zeigen(seite, '.wi-lackregler');
  await warte(1300); await regler(seite, '.wi-lackregler input', 100);
  await erwarte('Lackschnitt reagiert nicht auf den Regler', () => /Kurz vor dem Blech/.test(document.getElementById('werkzeug').textContent));
  await tippe('#werkzeug button', 'Mit einem Haar vergleichen');
  await erwarte('Haar erscheint nicht', () => document.querySelector('.wi-schnitt .haar'));

  await oeffne(seite, 'probe/innenaufbereitung'); await zeigen(seite, '.wi-regelbild'); await warte(2800);
  const bild = await seite.evaluate(() => { const r = document.querySelector('.wi-regelbild').getBoundingClientRect(); return { x: r.left, y: r.top + Math.min(260, r.height / 2), b: r.width }; });
  await seite.mouse.move(bild.x + bild.b / 2, bild.y); await seite.mouse.down(); await seite.mouse.move(bild.x + bild.b * 0.2, bild.y, { steps: 6 }); await seite.mouse.up();
  await erwarte('Vorher/Nachher folgt dem Ziehen nicht', () => Math.abs(document.querySelector('.wi-regelbild input').value - 20) < 3);

  await oeffne(seite, 'probe/leasingrueckgabe-vorbereiten'); await zeigen(seite, '.wi-abhaken');
  await seite.evaluate(() => document.querySelectorAll('.wi-abhaken').forEach((l) => l.click()));
  await erwarte('Checkliste zählt nicht mit', () => { const n = document.querySelectorAll('.wi-abhaken').length; return document.querySelector('#werkzeug b').textContent === String(n); });

  await oeffne(seite, 'probe/dellen-ohne-lackieren-entfernen');
  for (let i = 0; i < 4; i += 1) { await tippe('#werkzeug button', 'Ja'); await warte(450); }
  await erwarte('Dellencheck kommt nicht zum Ergebnis', () => /Delle zeigen/.test(document.getElementById('werkzeug').textContent));
  await tippe('#werkzeug button', 'Noch einmal'); await warte(450);
  await tippe('#werkzeug button', 'Nein'); await warte(450);
  for (let i = 0; i < 3; i += 1) { await tippe('#werkzeug button', 'Ja'); await warte(450); }
  await tippe('#werkzeug a', 'Was ist Spot-Repair?');
  await erwarte('Dellencheck führt nicht zu Spot-Repair', h1, 'Spot-Repair');

  const farbkreis = (soll) => { const r = parseFloat(getComputedStyle(document.querySelector('.wi-flaeche-farbe')).getPropertyValue('--wi-r')); return Math.abs(r / document.querySelector('.wi-flaeche').clientWidth - soll) < 0.02; };
  await oeffne(seite, 'probe/spot-repair'); await zeigen(seite, '.wi-flaeche');
  await tippe('#werkzeug [role=radio]', 'Spot-Repair');
  await erwarte('Spot-Repair färbt nicht nur die Stelle', farbkreis, 0.15);
  await tippe('#werkzeug [role=radio]', 'Ganzes Bauteil');
  await erwarte('Ganzes Bauteil färbt nicht die ganze Tür', farbkreis, 1.18);
  await erwarte('Fläche schaltet nicht um', () => document.querySelector('.wi-flaeche').dataset.art === 'ganz' && /komplette Tür/.test(document.getElementById('werkzeug').textContent));
  await oeffne(seite, 'probe/farbtongenauigkeit'); await zeigen(seite, '.wi-effektlack');
  await tippe('#werkzeug [role=radio]', 'Gemessen');
  await erwarte('Farbton schaltet nicht um', () => document.querySelector('#werkzeug [aria-checked=true]').textContent.includes('Gemessen'));

});

export const nachschlagen = lauf(async ({ seite, breit, erwarte, tippe }) => {
  // Fragen, Auto, Fachwörter
  await oeffne(seite, 'innenaufbereitung');
  const offen = await seite.evaluate(() => document.querySelectorAll('#fragen [aria-expanded=true]').length);
  await tippe('#fragen button[aria-expanded=false]', '');
  await erwarte('Frage klappt nicht auf', (n) => document.querySelectorAll('#fragen [aria-expanded=true]').length !== n || document.querySelectorAll('#fragen button')[1].ariaExpanded === 'true', offen);
  await oeffne(seite, 'am-auto'); await zeigen(seite, breit ? '.wi-auto' : '[aria-label="Stelle am Auto wählen"]');
  await tippe(breit ? '.wi-stelle' : '[aria-label="Stelle am Auto wählen"] button', 'Felge');
  await erwarte('Stelle am Auto zeigt keine Antwort', () => document.querySelector('#am-auto h3'));
  await warte(1200); await tippe('#am-auto h3 ~ a', '');
  await erwarte('Stelle am Auto führt nicht zum Artikel', () => document.querySelector('[data-kopffoto]'));
  await oeffne(seite, 'fachwoerter'); await tippe('.wi-wort', 'Klarlack');
  await erwarte('Fachwort wird nicht erklärt', (b) => (b ? document.querySelector('#fachwoerter h3') : document.querySelector('[role=dialog][aria-label=Fachwort] h3'))?.textContent === 'Klarlack', breit);
  if (!breit) { await seite.keyboard.press('Escape'); await erwarte('Blatt schließt nicht mit Escape', () => !document.querySelector('[role=dialog][aria-label=Fachwort]')); }

});

export const kopf = lauf(async ({ seite, breit, erwarte, tippe }) => {
  await oeffne(seite, 'lackaufbereitung');
  const menue = async () => { if (!breit && await seite.evaluate(() => Boolean(document.querySelector('header [aria-label="Menü öffnen"]')))) { await tippe('header button', 'Menü öffnen', true); await warte(700); } };
  await menue();
  await tippe('header a', 'Karriere', true);
  await erwarte('Hinweis zu anderen Seiten fehlt', () => /gehört nicht zur Vorschau/.test(document.querySelector('[role=status]')?.textContent ?? ''));
  await warte(700); await menue();
  await tippe('header a', 'Wissen', true);
  await erwarte('„Wissen“ im Kopf führt nicht zur Übersicht', h1, 'verständlich erklärt');
  await warte(1000);
  await tippe('header button', 'Suche öffnen', true); await warte(700);
  await seite.keyboard.type('Dreischichtlack', { delay: 15 });
  await erwarte('Suche findet nichts', () => document.querySelector('[role=option][href*="/wissen/spot-repair"]'));
  await tippe('[role=option][href*="/wissen/spot-repair"]', '', true);
  await erwarte('Suchtreffer öffnet den Artikel nicht', h1, 'Spot-Repair');
  await erwarte('Suchtreffer springt nicht zur Definition', () => { const o = document.getElementById('definition-titel')?.getBoundingClientRect().top ?? -1; return o > 90 && o < 230; });
  // Absichtlich mitten im Seitenwechsel: Der Klick darf nicht verloren gehen.
  await oeffne(seite, 'spot-repair');
  await tippe('[data-kopfknopf]', '');
  await erwarte('Anfragefenster öffnet nicht', () => document.querySelector('[role=dialog][aria-label="Anfrage stellen"]'));
  await warte(500); await seite.keyboard.press('Escape');
  await erwarte('Anfragefenster schließt nicht', () => !document.querySelector('[role=dialog][aria-label="Anfrage stellen"]'));
});

/** Der Rahmen: alle Ansichten mit dem Pfeil, Liste, Gerätewechsel, Einstieg über die Adresse. */
export const rahmenPruefen = async ({ funde, ab, bis }) => {
  const melde = (x) => funde.Bedienung.push(`Rahmen: ${x}`);
  const zahl = (seite) => seite.evaluate(() => ({ nr: parseInt(document.getElementById('wahl-zahl').textContent, 10), name: document.getElementById('wahl-name').textContent, geraet: document.body.dataset.geraet }));
  await mitSeite({ breite: 1440, hoehe: 900, rahmen: true, fehler: funde.Browser }, async (seite) => {
    const alle = await seite.evaluate(() => document.querySelectorAll('#gruppen button').length);
    if (alle < 20) melde(`nur ${alle} Ansichten in der Liste`);
    const innen = () => seite.frames().find((f) => f !== seite.mainFrame());
    if (ab > 1) { await seite.evaluate((n) => document.querySelectorAll('#gruppen button')[n - 1].click(), ab); await warte(1600); }
    for (let i = ab + 1; i <= Math.min(bis, alle + 1); i += 1) {
      const soll = i > alle ? 1 : i;
      await seite.click('#vor');
      const da = await seite.waitForFunction((n) => parseInt(document.getElementById('wahl-zahl').textContent, 10) === n, { timeout: 4500, polling: 60 }, soll).then(() => true, () => false);
      if (!da) { const z = await zahl(seite); melde(`Pfeil führt zu ${z.nr} „${z.name}“ statt zu ${soll}`); break; }
      await warte(350);
      const id = await seite.evaluate(() => document.querySelector('#gruppen [aria-current=true]').dataset.id);
      const ziel = id.startsWith('probe/') ? 'werkzeug' : /^[a-z-]+$/.test(id) && !id.includes('/') ? id : null;
      if (ziel) {
        await warte(900);
        const lage = await innen().evaluate((z) => { const e = document.getElementById(z) ?? document.querySelector('[data-kopffoto]'); return e ? Math.round(e.getBoundingClientRect().top) : null; }, ziel);
        if (id === 'fuss') { if (!await innen().evaluate(() => scrollY + innerHeight >= document.documentElement.scrollHeight - 4)) melde('Fußzeile ist nicht ganz zu sehen'); }
        else if (lage === null || lage > 760 || lage < -200) melde(`${id} steht bei ${lage} px`);
        // Über der Überschrift soll kein Rest des vorigen Fotos hereinragen. Was der weiße Seitenrahmen verdeckt, zählt nicht.
        const rest = await innen().evaluate((z) => { const e = document.getElementById(z), h = e?.querySelector('h2')?.getBoundingClientRect(); if (!h || z === 'start') return 0; const rahmen = document.querySelector('.solidroad-shell-border-top').offsetHeight; return Math.max(0, ...[...document.querySelectorAll('[data-foto], #start > :last-child, .wi-auto')].map((b) => b.getBoundingClientRect()).filter((r) => r.width && r.bottom < h.top).map((r) => r.bottom - rahmen)); }, id);
        if (rest > 0.5) melde(`über ${id} ragen noch ${Math.round(rest)} px Foto herein`);
      }
    }
    if (bis <= alle) return;
    await seite.evaluate(() => { document.querySelector('.schalter [data-geraet=handy]').click(); });
    await warte(500);
    const b = await innen().evaluate(() => innerWidth);
    if (b !== 390) melde(`Handy ist ${b} px breit`);
    await seite.click('#neu');
    if (await seite.evaluate(() => document.getElementById('neues').hidden)) melde('„Neu in Version 3“ öffnet nicht');
    await seite.click('#wahl');
    await seite.click('#gruppen [data-id="spot-repair"]');
    await seite.waitForFunction(() => /Spot-Repair/.test(document.getElementById('wahl-name').textContent), { timeout: 4000 }).catch(() => melde('Auswahl aus der Liste springt nicht'));
  });
  if (ab > 1) await mitSeite({ breite: 1168, hoehe: 941, rahmen: true, anker: '#handy/bedienung/inhalt', balken: true, fehler: funde.Browser }, async (seite) => {
    await warte(1200);
    const z = await zahl(seite);
    const innen = seite.frames().find((f) => f !== seite.mainFrame());
    if (z.geraet !== 'handy' || !await innen.evaluate(() => Boolean(document.querySelector('[role=dialog][aria-label=Inhalt]')))) melde(`Einstieg über die Adresse zeigt „${z.name}“ (${z.geraet})`);
    // Erst ohne Blatt: Solange es offen ist, scrollt die Seite nicht und hat ohnehin keinen Balken.
    await innen.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
    await warte(900);
    const platz = await innen.evaluate(() => document.documentElement.clientWidth);
    if (platz !== 390) melde(`Scrollbalken im Handybild, ${platz} statt 390 px`);
  });
  // Die Datei auf einem echten Handy geöffnet: kein Handybild, die Seite füllt das Fenster. Lange Namen dürfen nichts über den Rand schieben.
  if (ab === 1) await mitSeite({ breite: 393, hoehe: 780, rahmen: true, fehler: funde.Browser }, async (seite) => {
    for (const id of await seite.evaluate(() => [...document.querySelectorAll('#gruppen button')].map((k) => k.dataset.id))) {
      await seite.evaluate((z) => document.querySelector(`#gruppen [data-id="${z}"]`).click(), id);
      const da = await seite.waitForFunction((z) => document.querySelector('#gruppen [aria-current=true]')?.dataset.id === z, { timeout: 4500, polling: 60 }, id).then(() => true, () => false);
      const rand = await seite.evaluate(() => Math.round(Math.max(...['#leiste', '#geraet', '#wahl'].map((w) => document.querySelector(w).getBoundingClientRect().right))));
      if (!da) melde(`auf dem Handy geöffnet springt „${id}“ nicht`);
      if (rand > 393) melde(`auf dem Handy geöffnet ragt „${id}“ ${rand - 393} px über den Rand`);
    }
  });
  return 1;
};
