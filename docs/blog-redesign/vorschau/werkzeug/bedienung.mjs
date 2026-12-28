// BEDIENUNG: klickt jedes Bedienelement der Vorschau durch und vergleicht das Ergebnis mit dem, was dort stehen muss.
// Rechner und Handy laufen gleichzeitig; jede Prüfung ist eine Zeile [was, wahr oder falsch].
import { oeffne } from './dienst.mjs';

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
/** Wartet bis zu zehn Sekunden auf eine Bedingung; mehrere Seiten teilen sich den Rechner, feste Pausen reichen da nicht. */
const wird = (s, bedingung) => s.waitForFunction(bedingung, { polling: 40, timeout: 10000 }).then(() => true, () => false);

async function uebersicht(s, pruefe) {
  // Suche
  await s.type('#suche', 'Kratzer');
  let treffer = await s.$$eval('#suchtreffer button', (k) => k.map((x) => x.textContent));
  pruefe('Suche „Kratzer“ findet etwas', treffer.length >= 3);
  pruefe('Suche hebt das Wort hervor', await s.$$eval('#suchtreffer mark', (m) => m.length > 0));
  await s.keyboard.press('Escape');
  pruefe('Escape schließt die Suche', await s.$eval('#suchtreffer', (k) => k.hidden));
  const suche = async (wort) => { await s.$eval('#suche', (f, w) => { f.value = w; f.dispatchEvent(new Event('input', { bubbles: true })); }, wort); return s.$$eval('#suchtreffer button', (k) => k.map((x) => x.textContent)); };
  for (const [wort, soll] of [['beule', /Delle/], ['stinkt', /Ger(u|ü)ch|Innen/], ['polieren', /Politur|Lack/], ['KTL', /KTL|Grundierung/], ['leasing', /Leasing/]]) pruefe(`Suche „${wort}“`, (await suche(wort)).some((x) => soll.test(x)));
  pruefe('Suche ohne Treffer hilft weiter', (await suche('xyzq')).length === 0 && /noch keinen Artikel/.test(await s.$eval('#suchtreffer', (k) => k.textContent)));
  await suche('Beilackierung');
  await s.focus('#suche');
  await s.keyboard.press('Enter');
  pruefe('Enter öffnet den ersten Treffer (Fachwort)', await s.evaluate(() => !!document.querySelector('.stein[open]') || location.hash.startsWith('#artikel-')));
  await s.evaluate(() => { location.hash = 'blog'; });
  await warte(80);
  await s.$eval('#suche', (f) => { f.value = ''; f.dispatchEvent(new Event('input', { bubbles: true })); });
  await s.click('[data-suchwort]');
  pruefe('Stichwort füllt die Suche', await s.$eval('#suche', (f) => f.value.length > 3) && !(await s.$eval('#suchtreffer', (k) => k.hidden)));
  await s.keyboard.press('Escape');

  // Filter: die Zahl auf dem Block muss der Zahl der Karten entsprechen
  for (const umfang of ['heute', 'ausbau']) {
    await s.$eval(`.ausbau-schalter [data-umfang="${umfang}"]`, (k) => k.click());
    const falsch = await s.evaluate(() => {
      const f = [];
      const knoepfe = [...document.querySelectorAll('.filter[data-filter]')].filter((k) => k.checkVisibility());
      for (const k of [...knoepfe, knoepfe[0]]) {
        if (k.getAttribute('aria-pressed') !== 'true') k.click();
        const soll = +[...k.querySelectorAll('.filter-zahl, .filter-zahl b')].filter((z) => !z.querySelector('b') && z.checkVisibility())[0].textContent;
        const ist = [...document.querySelectorAll('#mosaik > *')].filter((e) => e.checkVisibility()).length;
        if (soll !== ist) f.push(`${k.dataset.filter}: ${soll} angekündigt, ${ist} gezeigt`);
        if (innerWidth >= 1100) {
          // Jede Reihe muss voll sein: Summe der Zellen = zwölf mal Zahl der Reihen
          const zellen = [...document.querySelectorAll('#mosaik > *')].filter((e) => e.checkVisibility()).reduce((n, e) => n + (+getComputedStyle(e).getPropertyValue('--sp') || 4) * (+getComputedStyle(e).getPropertyValue('--ze') || 1), 0);
          if (zellen % 12) f.push(`${k.dataset.filter}: Reihe nicht gefüllt (${zellen} Zellen)`);
        }
      }
      return f;
    });
    pruefe(`Filterzahlen (${umfang}) ${falsch.join('; ')}`, !falsch.length);
  }
  await s.$eval('.ausbau-schalter [data-umfang="heute"]', (k) => k.click());
  const bereiche = await s.evaluate(() => [...document.querySelectorAll('.clip[data-filter]')].map((k) => { k.click(); const soll = parseInt([...k.querySelectorAll('.clip-zahl b')].find((b) => b.checkVisibility()).textContent, 10); const ist = [...document.querySelectorAll('#mosaik > *')].filter((e) => e.checkVisibility()).length; return [k.dataset.filter, soll, ist]; }));
  bereiche.forEach(([n, soll, ist]) => pruefe(`Bereich ${n}: ${soll} angekündigt, ${ist} gezeigt`, soll === ist));
  await s.$eval('.filter[data-filter="alle"]', (k) => k.click());

  // Punkte am Auto
  pruefe('Jeder Punkt am Auto zeigt seine Antwort', await s.evaluate(() => [...document.querySelectorAll('.ort')].every((k) => { k.click(); const offen = [...document.querySelectorAll('[data-ortskarte]')].filter((o) => !o.hidden); return offen.length === 1 && offen[0].dataset.ortskarte === k.dataset.punkt && k.getAttribute('aria-pressed') === 'true'; })));

  // Fachwörter: nur eines offen
  await s.evaluate(() => { document.querySelectorAll('details.stein')[2].querySelector('summary').click(); document.querySelectorAll('details.stein')[5].querySelector('summary').click(); });
  await warte(60);
  pruefe('Immer nur ein Fachwort offen', await s.$$eval('.stein[open]', (d) => d.length === 1));
  await s.evaluate(() => document.querySelector('.stein[data-spalt] summary').click());
  await warte(60);
  pruefe('„Spaltmaß“ zeigt den Abstand', await s.$eval('.fach', (f) => f.classList.contains('zeigt-spalt')));

  // Lackschnitt
  const stufen = await s.evaluate(async () => {
    const r = document.querySelector('#schnitt-start-tiefe');
    const namen = [];
    for (const w of [10, 50, 80, 100, 122]) {
      r.value = w;
      r.dispatchEvent(new Event('input', { bubbles: true }));
      // Der Titel wechselt erst mit dem nächsten Bild; auf einem ausgelasteten Rechner reicht eine feste Pause dafür nicht.
      const titel = () => document.querySelector('#schnitt-start [data-titel]').textContent;
      for (let i = 0; i < 50 && titel() === namen.at(-1); i += 1) await new Promise((f) => setTimeout(f, 40));
      await new Promise((f) => setTimeout(f, 60));
      namen.push(titel());
    }
    return namen;
  });
  pruefe(`Lackschnitt nennt fünf Stufen: ${stufen.join(', ')}`, new Set(stufen).size === 5);
  await s.$eval('#schnitt-start [data-tiefe="6"]', (k) => k.click());
  await warte(700);
  pruefe('Beispiel „Waschspur“ stellt den Regler', await s.$eval('#schnitt-start-tiefe', (r) => +r.value < 40));
  const vorFarbe = await s.$eval('#schnitt-start svg', (x) => x.innerHTML);
  await s.$eval('#schnitt-start [data-farbe]:nth-child(3)', (k) => k.click());
  await s.$eval('#schnitt-start [data-haar]', (k) => k.click());
  pruefe('Lackfarbe und Haar ändern das Bild', await s.waitForFunction((vor) => document.querySelector('#schnitt-start svg').innerHTML !== vor, { polling: 40, timeout: 10000 }, vorFarbe).then(() => true, () => false));
}

async function artikel(s, pruefe) {
  // Öffnen, lesen, zurück
  await s.evaluate(() => scrollTo(0, document.querySelector('#artikelteil').offsetTop));
  await warte(60);
  const stelle = await s.evaluate(() => scrollY);
  await s.evaluate(() => document.querySelector('#mosaik a[href="#artikel-lackaufbereitung"]').click());
  await s.waitForFunction(() => !document.querySelector('[data-ansicht="artikel-lackaufbereitung"]').hidden);
  pruefe('Artikel öffnet oben mit Fokus auf der Überschrift', await wird(s, () => scrollY === 0 && document.activeElement?.tagName === 'H1'));
  await s.evaluate(() => document.querySelector('.artikel:not([hidden]) [data-sprung$="-kosten"]').click());
  pruefe('Inhaltsverzeichnis springt und markiert', await wird(s, () => { const o = document.querySelector('#lackaufbereitung-kosten').getBoundingClientRect().top; const a = document.querySelector('.artikel:not([hidden]) [aria-current="true"]'); return o >= 0 && o < innerHeight * 0.45 && a?.dataset.sprung === 'lackaufbereitung-kosten'; }));
  await s.goBack();
  await s.waitForFunction(() => !document.querySelector('#blog-ansicht').hidden);
  await warte(80);
  pruefe('Zurück führt an die alte Stelle', Math.abs(await s.evaluate(() => scrollY) - stelle) < 4);

  const gehe = async (h) => { await s.evaluate((x) => { location.hash = x; }, h); await s.waitForFunction((x) => !document.querySelector(`[data-ansicht="${x}"]`).hidden, {}, h); };
  await gehe('artikel-innenaufbereitung');
  pruefe('Trennlinie folgt dem Regler', await s.evaluate(() => { const r = document.querySelector('#geteilt-regler'); r.value = 70; r.dispatchEvent(new Event('input', { bubbles: true })); return document.querySelector('#geteilt').style.getPropertyValue('--teil') === '70%'; }));
  await gehe('artikel-lackaufbereitung');
  const verweise = await s.evaluate(async () => {
    const r = document.querySelector('#schnitt-artikel-tiefe');
    const link = document.querySelector('#schnitt-artikel [data-link]');
    const lies = async (w) => { r.value = w; r.dispatchEvent(new Event('input', { bubbles: true })); for (let i = 0; i < 50; i += 1) { await new Promise((f) => setTimeout(f, 40)); if (r.style.getPropertyValue('--anteil') === `${(w / r.max) * 100}%`) break; } return link.checkVisibility() ? link.hash : 'keiner'; };
    return [await lies(50), await lies(10), await lies(120)].join(' ');
  });
  pruefe(`Lackschnitt im Artikel verweist nie auf den eigenen Artikel (${verweise})`, verweise === '#artikel-spot-repair keiner #artikel-spot-repair');
  await gehe('artikel-leasingrueckgabe-vorbereiten');
  pruefe('Checkliste zählt mit', await s.evaluate(() => { const k = [...document.querySelectorAll('.b-liste input')]; k.slice(0, 5).forEach((x) => x.click()); return document.querySelector('#liste-stand strong').textContent === '5'; }));
  await gehe('artikel-dellen-ohne-lackieren-entfernen');
  const check = await s.evaluate(() => {
    const setze = (o) => Object.entries(o).forEach(([f, a]) => document.querySelector(`#check-${f}-${a}`).click());
    const lies = () => [...document.querySelectorAll('[data-ergebnis]')].filter((d) => !d.hidden).map((d) => d.dataset.ergebnis).join();
    const e = [lies()];
    setze({ lack: 'ja', lage: 'ja', form: 'ja', zugang: 'ja' }); e.push(lies());
    setze({ lage: 'nein' }); e.push(lies());
    setze({ lack: 'nein' }); e.push(lies());
    return e.join(' ');
  });
  pruefe(`Dellenprüfung: ${check}`, check === 'offen gut grenze lack');
  await gehe('artikel-spot-repair');
  pruefe('Fläche schaltet um', await s.evaluate(() => { document.querySelector('.b-flaeche [data-weg="ganz"]').click(); return document.querySelector('.b-flaeche').dataset.flaeche === 'ganz' && !document.querySelector('[data-wegtext="ganz"]').hidden && document.querySelector('[data-wegtext="spot"]').hidden; }));
  await gehe('artikel-farbtongenauigkeit');
  pruefe('Farbton kippt und schaltet um', await s.evaluate(() => { const r = document.querySelector('#winkel'); r.value = 90; r.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('[data-ton="gemessen"]').click(); const b = document.querySelector('#b-farbton-block'); return b.style.getPropertyValue('--w') === '0.9' && b.dataset.weg === 'gemessen' && !document.querySelector('[data-tontext="gemessen"]').hidden; }));
}

async function plan(s, pruefe) {
  const gehe = async (h) => { await s.evaluate((x) => { location.hash = x; }, h); await s.waitForFunction((x) => !document.querySelector(`[data-ansicht="${x}"]`).hidden, {}, h); };
  await gehe('konzept');
  pruefe('Probierfeld sortiert um und wieder zurück', await s.evaluate(() => { const lage = () => [...document.querySelectorAll('.probe i')].map((x) => Math.round(x.getBoundingClientRect().left + x.getBoundingClientRect().top * 3)).join(); const k = document.querySelector('[data-probe]'); const a = lage(); k.click(); const b = lage(); k.click(); return a !== b && a === lage(); }));
  await gehe('themen');
  const wellen = await s.evaluate(() => [...document.querySelectorAll('[data-welle-filter]')].map((k) => { k.click(); return [+k.querySelector('b').textContent, [...document.querySelectorAll('.thema')].filter((x) => x.checkVisibility()).length]; }));
  pruefe(`Themenfilter ${JSON.stringify(wellen)}`, wellen.every(([a, b]) => a === b));
  await gehe('texte');
  pruefe('Website-Rahmen fehlt in den Planansichten', await s.evaluate(() => ['.seitenkopf', '.abschluss', '.mobilleiste'].every((x) => !document.querySelector(x).checkVisibility())));
  await s.evaluate(() => { navigator.clipboard.writeText = (x) => { window.kopiert = x; return Promise.resolve(); }; document.querySelector('[data-kopiere="text-lackaufbereitung"]').closest('details').open = true; document.querySelector('[data-kopiere="text-lackaufbereitung"]').click(); });
  const kopie = await s.evaluate(() => window.kopiert ?? '');
  pruefe('Kopieren liefert den ganzen Artikel', ['Wie funktioniert', 'Definition', 'Ablauf', 'Kostenfaktoren', 'Häufige Fehler', 'Kann eine Lackaufbereitung Kratzer entfernen?'].every((x) => kopie.includes(x)) && !kopie.includes('Text kopieren'));
}

async function rahmen(s, pruefe, breite) {
  await s.evaluate(() => { location.hash = 'texte'; });
  await s.waitForFunction(() => !document.querySelector('[data-ansicht="texte"]').hidden);
  await s.evaluate(() => { location.hash = 'artikel-spot-repair'; });
  await s.waitForFunction(() => !document.querySelector('[data-ansicht="artikel-spot-repair"]').hidden);
  await s.evaluate(() => [...document.querySelectorAll('[data-suche-oeffnen]')].find((k) => k.checkVisibility()).click());
  pruefe('Suche in der Navigation führt zum Suchfeld', await wird(s, () => document.activeElement?.id === 'suche' && !document.querySelector('#blog-ansicht').hidden));
  if (breite < 1100) {
    await s.evaluate(() => document.querySelector('[popovertarget="menue"]').click());
    await warte(120);
    pruefe('Menü öffnet', await s.$eval('#menue', (m) => m.matches(':popover-open') && m.getBoundingClientRect().height > 200));
    await s.keyboard.press('Escape');
  }
  await s.evaluate(() => document.querySelector('#neu-markieren').click());
  pruefe('„Neues markieren“ schaltet ein', await s.evaluate(() => document.documentElement.classList.contains('zeigt-neu')));
}

/** Clips laufen nur ohne „weniger Bewegung“; diese Prüfung öffnet deshalb eine eigene Seite. */
async function bewegung(s, pruefe) {
  pruefe('Clips laufen, sobald man sie sieht', await s.evaluate(() => { document.querySelector('.clip').scrollIntoView({ block: 'center' }); }) || await wird(s, () => { const v = document.querySelector('.clip video'); return !v.paused && v.currentTime > 0; }));
  await s.click('[data-clip-halt]');
  pruefe('Pausenknopf hält alle Clips an', await s.evaluate(() => [...document.querySelectorAll('.clip video')].every((v) => v.paused) && document.querySelector('[data-clip-halt]').getAttribute('aria-label') === 'Clips abspielen'));
  await s.click('[data-clip-halt]');
  pruefe('Zweiter Druck spielt wieder ab', await wird(s, () => !document.querySelector('.clip video').paused));
  // Übergang in einen Artikel mit Bewegung: Die Ansicht muss wechseln, oben stehen und ohne Rest des Übergangs enden
  await s.evaluate(() => document.querySelector('#mosaik a').click());
  pruefe('Übergang in den Artikel endet sauber', await wird(s, () => !document.querySelector('.artikel:not([hidden])')?.hidden && scrollY === 0 && !document.documentElement.hasAttribute('data-wechsel') && !document.getAnimations().some((a) => a.effect?.pseudoElement?.startsWith('::view-transition'))));
  // Leerlauf: Einmalige Bewegungen dürfen auslaufen, danach darf keine Bildschleife im Hauptprogramm bleiben.
  // Gemessen in Fenstern von 400 ms; eine Endlosschleife hat in keinem davon null Anforderungen.
  const schleifen = await s.evaluate(async () => {
    const echt = window.requestAnimationFrame;
    let n = 0;
    window.requestAnimationFrame = (f) => { n += 1; return echt.call(window, f); };
    const reihe = [];
    for (let i = 0; i < 8; i += 1) { n = 0; await new Promise((r) => setTimeout(r, 400)); reihe.push(n); if (!n) break; }
    return reihe;
  });
  pruefe(`Im Leerlauf steht die Seite still (Anforderungen je 400 ms: ${schleifen.join(', ')})`, schleifen.at(-1) === 0);
}

export async function pruefeBedienung({ browser, basis, fehler }) {
  const funde = [];
  let anzahl = 0;
  const teile = [uebersicht, artikel, plan, rahmen, bewegung];
  await Promise.all([[390, 664], [1440, 900]].flatMap(([breite, hoehe]) => teile.map(async (teil) => {
    const s = await oeffne(browser, basis, { breite, hoehe, fehler, ruhig: teil !== bewegung });
    const pruefe = (was, gut) => { anzahl += 1; if (!gut) funde.push(`${breite} px · ${was}`); };
    try { await teil(s, pruefe, breite); } catch (e) { funde.push(`${breite} px · ${teil.name} bricht ab: ${e.message.split('\n')[0]}`); }
    await s.close();
  })));
  console.log(`${anzahl} Bedienprüfungen`);
  return funde;
}
