// ÜBERNAHME: Im Wissensbereich steht der ausgelieferte Inhalt schon da, bevor die App geladen ist (lib/erstaufbau.ts). Hier kommt
// das Paket absichtlich 1,7 s zu spät oder gar nicht. Geprüft wird, dass man den Tausch nicht sieht und nichts verloren geht.
//
// Verglichen wird alles, was vor der App im Fenster steht: jeder Text, jedes Bild, jedes Symbol. Die Liste nennt die Prüfung selbst
// nirgends, sonst fehlte darin genau das, woran niemand gedacht hat (so am 2026-12-29 die drei Knöpfe oben rechts, die beim
// Tausch noch einmal verschwanden und neu eintraten).
//
// WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST: Sie misst Lage und Deckkraft in jedem Bild, nicht die Bildpunkte.
// Ein Foto, das für ein Bild leer bliebe, weil es noch nicht entpackt ist, fiele nur auf Aufnahmen auf. Und sie verzögert nur das
// Paket des Wissensbereichs; ein Hauptskript, das ausfällt, verhält sich gleich, wird aber nicht eigens gestellt. Der Lackschnitt ist
// im HTML für ein Telefon gezeichnet und steht am Rechner bis zur App verkleinert in der Mitte: Dort wird nur sein Rahmen verglichen.
// Zum größten Element (LCP) sieht sie nur, dass die App keines nachliefert. Wie viele Sekunden es im schwachen Netz braucht, misst sie nicht.
import { MIT_BAUSTEINEN } from './bausteine.mjs';
import { UEBERSICHT, adresseVon, mitSeite, warte } from './dienst.mjs';

const ARTIKEL = `${UEBERSICHT}/spot-repair`;
const PAKET = /WissenPage[^/]*\.js/;
const STATISCH = () => Boolean(document.querySelector('script[data-inhalt-steht]')) && !document.querySelector('[data-ortszeile]') && Boolean(document.querySelector('main h1'));

/** Läuft in der Seite, kurz bevor die App übernimmt, und vergleicht ab dann jedes Bild mit dem, was vorher da stand. */
const BEOBACHTE = () => {
  // Diese Teile bewegt ihr Werkzeug selbst, sobald es sich vorführt. Verglichen werden sie nur im ersten Augenblick.
  const BEWEGT = '.wi-regelbild *';
  const text = (e) => ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) ? e.textContent.trim().slice(0, 60) : '');
  // Teile ohne Text, an denen man einen Neubeginn sähe: gezeichnete Striche, wachsende Flächen, Schieberegler.
  const TEILE = 'path[pathLength], .wi-vergleich-spalte, .wi-flaeche-farbe, .wi-schnitt, input[type=range]';
  const name = (e) => {
    const t = text(e);
    if (t) return `„${t}“`;
    if (e.matches(TEILE)) return `Teil ${e.tagName.toLowerCase()} ${e.getAttribute('class') ?? e.getAttribute('aria-label') ?? ''}`;
    if (!/^(img|video|svg)$/i.test(e.tagName)) return '';
    // Die kleine Fassung fürs Telefon heißt wie die große. Im HTML wählt sie das `<picture>`, hinter dem Kopf danach die App.
    return e.tagName.toLowerCase() === 'svg' ? `Symbol ${e.getAttribute('class') ?? ''}` : `Bild ${(e.getAttribute('poster') ?? e.getAttribute('src') ?? '').split('/').pop().replace('-1200.', '.')}`;
  };
  /** Alles Sichtbare mit Namen. Gleiche Namen bekommen eine Nummer, in der ausgelieferten und in der neuen Fassung dieselbe. */
  const karte = () => { const m = new Map(), n = {}; for (const e of document.querySelectorAll('#root *')) { const k = innerWidth > 700 && e.closest('.wi-schnitt') !== e && e.closest('.wi-schnitt') ? '' : name(e); if (k) { n[k] = (n[k] ?? 0) + 1; m.set(`${k}${n[k] > 1 ? ` (${n[k]}.)` : ''}`, e); } } return m; };
  const lage = (e) => { const r = e.getBoundingClientRect(); let d = 1; for (let x = e; x; x = x.parentElement) d *= +getComputedStyle(x).opacity; return [r.left, r.top, r.width, r.height, d]; };
  /** Wie weit ein Teil gezeichnet ist, 0 bis 1: Strichlänge, unverdeckte Höhe, Halbmesser der Farbe, Stellung des Reglers. */
  const fuelle = (e) => {
    if (!e.matches(TEILE)) return null;
    const s = getComputedStyle(e);
    if (e.type === 'range') return e.value / 100;
    if (e.matches('.wi-vergleich-spalte')) { const unten = /inset\(\S+ \S+ ([\d.]+)%/.exec(s.clipPath)?.[1] ?? 0; return 1 - unten / 100; }
    if (e.matches('.wi-flaeche-farbe')) return parseFloat(s.getPropertyValue('--wi-r')) / 1000;
    if (e.matches('.wi-schnitt')) return e.childElementCount / 100;
    return s.strokeDasharray === 'none' ? 1 : Math.min(1, parseFloat(s.strokeDasharray)) * (e.closest('.wi-abhaken') ? 1 : 1 - Math.abs(parseFloat(s.strokeDashoffset) || 0));
  };
  let da = karte();
  const erste = da.values().next().value;
  const soll = [...da].map(([k, e]) => [k, lage(e), e.checkVisibility({ visibilityProperty: true }), fuelle(e)]).filter(([k, l, sichtbar]) => sichtbar && (l[4] > 0.9 || k.startsWith('Teil')) && (l[2] || l[3]) && l[1] < innerHeight && l[1] + l[3] > 0 && l[0] < innerWidth && l[0] + l[2] > 0);
  window.tausch = { stellen: soll.length, bilder: 0, danach: 0, fehler: {} };
  const f = window.tausch.fehler;
  let seit = 0;
  const sieh = () => {
    if (!seit && !erste.isConnected) { da = karte(); seit = performance.now(); }
    for (const [k, alt, , voll] of soll) {
      const e = da.get(k);
      if (!e?.isConnected) { f[k] ??= 'ist weg'; continue; }
      const frisch = performance.now() - (seit || performance.now()) < 220;
      if (!frisch && e.matches(BEWEGT)) continue;
      const neu = lage(e), weg = Math.max(...[0, 1, 2, 3].map((i) => Math.abs(neu[i] - alt[i])));
      if (weg > (e.closest('.wi-schnitt') ? 3 : 1)) f[k] ??= `springt um ${Math.round(weg)} px`;
      if (neu[4] < alt[4] - 0.02) f[k] ??= `verblasst auf ${Math.round(neu[4] * 100)} %`;
      // Kurz nach dem Tausch dürfen sich die Werkzeuge wieder von selbst vorführen, aus der Stellung heraus, in der sie standen.
      if (voll !== null && frisch && Math.abs(fuelle(e) - voll) > 0.02) f[k] ??= `beginnt neu (${fuelle(e).toFixed(2)} statt ${voll.toFixed(2)})`;
    }
    window.tausch.bilder += 1;
    window.tausch.seit = seit;
    if (seit) window.tausch.danach += 1;
    if (!seit || performance.now() - seit < 850) requestAnimationFrame(sieh);
  };
  sieh();
};

/** Das große Foto hinter dem Kopf gehört zum ersten Eindruck: Es steht vor der App da und ist dieselbe Datei wie das Foto davor. */
const DAHINTER = () => {
  const [vorn, hinten] = ['main img[fetchpriority=high]', 'main .wi-kulisse img'].map((w) => document.querySelector(w));
  if (!hinten?.complete || !hinten.naturalWidth) return 'fehlt';
  return hinten.currentSrc === vorn.currentSrc ? '' : `lädt eine zweite Datei (${hinten.currentSrc.split('/').pop()})`;
};
/** Google zählt, wann das größte Element im Fenster steht. Liefert die App ein größeres nach, zählt deren Ankunft. */
const NACHZUEGLER = () => new Promise((fertig) => {
  const liste = [];
  new PerformanceObserver((l) => liste.push(...l.getEntries())).observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => { const letztes = liste.at(-1); fertig(!letztes ? 'nicht gemessen' : letztes.startTime < window.tausch.seit ? '' : `kommt erst mit der App: ${(letztes.url || letztes.element?.textContent || '').split('/').pop().slice(0, 60)}`); }, 100);
});

const lauf = (arbeit) => ({ breite, hoehe, funde }) => mitSeite({ breite, hoehe, fehler: funde.Browser, geduldet: PAKET, neuLaden: true }, async (seite) => {
  const melde = (x) => funde.Bedienung.push(`${breite} px: ${x}`);
  /** `spät` und `nie`: das Paket des Wissensbereichs. `Schrift` und `Fotos`: Diese kommen 7 s zu spät. */
  let modus = 'spät';
  const stelle = (m) => { modus = m; };
  await seite.setRequestInterception(true);
  seite.on('request', async (a) => {
    if (PAKET.test(a.url())) { if (modus === 'nie') { await a.abort(); return; } if (modus === 'spät') await warte(1700); }
    if ((modus === 'Schrift' && a.resourceType() === 'font') || (modus === 'Fotos' && a.resourceType() === 'image')) await warte(7000);
    await a.continue().catch(() => { /* Seite schon weg */ });
  });

  const abwarten = async (pfad) => { try { await seite.waitForFunction(() => document.querySelector('[data-ortszeile]'), { timeout: 8000, polling: 50 }); return true; } catch { melde(`${pfad}: Die App übernimmt nicht`); return false; } };
  /** Ruft die Adresse auf, handelt in der Zeit vor der App und wartet dann auf sie. */
  const vorDerApp = async (pfad, handeln = async () => {}) => {
    await seite.goto('about:blank');
    await seite.goto(adresseVon(pfad), { waitUntil: 'domcontentloaded', timeout: 20000 });
    await warte(350);
    if (!await seite.evaluate(STATISCH)) { melde(`${pfad}: Der Inhalt steht nicht da, solange die App lädt`); return false; }
    await handeln();
    return abwarten(pfad);
  };
  await arbeit({ seite, breit: breite >= 1024, melde, stelle, abwarten, vorDerApp });
  return 1;
});

export const tausch = lauf(async ({ seite, melde, vorDerApp }) => {
  // Man sieht den Tausch nicht: Alles, was im Fenster steht, bleibt Bild für Bild, wie und wo es war. Oben auf der Seite und
  // ebenso dort, wohin jemand vor der App gescrollt hat: an jedem Werkzeug, an den Haken, an den Fragen.
  const stellen = [[UEBERSICHT], [ARTIKEL], [ARTIKEL, '#wann'], [ARTIKEL, '#fragen'], [UEBERSICHT, '#fachwoerter'],
    ...['was-ist-autoaufbereitung', 'innenaufbereitung', 'lackaufbereitung', 'leasingrueckgabe-vorbereiten', 'dellen-ohne-lackieren-entfernen', 'spot-repair', 'farbtongenauigkeit', ...MIT_BAUSTEINEN.map((a) => a.slug)].map((s) => [`${UEBERSICHT}/${s}`, '#werkzeug'])];
  for (const [pfad, ziel] of stellen) {
    const wo = pfad + (ziel ?? '');
    if (!await vorDerApp(pfad, async () => {
      // Das Ziel steht mit der Mitte in der Fenstermitte, ist es höher als das Fenster, mit seinem oberen Drittel.
      if (ziel) await seite.evaluate((z) => { const r = document.querySelector(z).getBoundingClientRect(); window.scrollTo({ top: r.top + Math.min(r.height / 2, innerHeight * 0.8) - innerHeight / 2, behavior: 'instant' }); }, ziel);
      await warte(ziel ? 350 : 700);
      const dahinter = ziel ? '' : await seite.evaluate(DAHINTER);
      if (dahinter) melde(`${wo}: Das Foto hinter dem Kopf ${dahinter}, solange die App lädt`);
      await seite.evaluate(BEOBACHTE);
    })) continue;
    await warte(1000);
    const { stellen: anzahl, bilder, danach, fehler } = await seite.evaluate(() => window.tausch);
    if (bilder < 40 || danach < 15 || anzahl < 8) melde(`${wo}: Tausch nur in ${bilder} Bildern (${danach} danach) an ${anzahl} Stellen gesehen`);
    // Eine Zeile je Art des Fehlers, sonst stünde hier jedes einzelne Wort.
    const arten = Map.groupBy(Object.entries(fehler), ([, was]) => was);
    for (const [was, liste] of arten) melde(`${wo}: Beim Tausch ${was}: ${liste[0][0]}${liste.length > 1 ? ` und ${liste.length - 1} weitere` : ''}`);
    const nachzuegler = ziel ? '' : await seite.evaluate(NACHZUEGLER);
    if (nachzuegler) melde(`${wo}: Das größte Element ${nachzuegler}`);
    // Weiter unten blendet noch ein, was ins Fenster kommt.
    if (!ziel && !await seite.evaluate(() => [...document.querySelectorAll('[data-auftritt]')].some((e) => +getComputedStyle(e).opacity < 0.1))) melde(`${wo}: Weiter unten blendet nichts mehr ein`);
  }
});

export const uebernahme = lauf(async ({ seite, breit, melde, stelle, abwarten, vorDerApp }) => {
  // 1. Wer schon gescrollt hat, bleibt dort. Wer auf einen Abschnitt verlinkt ist, steht schon vor der App richtig.
  // Lage im Seitenfluss, ohne die Verschiebung, mit der ein Abschnitt weiter unten später einblendet.
  const oben = (id = 'kosten') => seite.evaluate((i) => { let y = -window.scrollY; for (let e = document.querySelector(`#${i}-titel`); e; e = e.offsetParent) y += e.offsetTop; return Math.round(y); }, id);
  let vorher = 0;
  if (await vorDerApp(ARTIKEL, async () => { await seite.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' })); await warte(100); vorher = await oben(); })) {
    await warte(700);
    const nachher = await oben();
    if (Math.abs(nachher - vorher) > 3) melde(`Wer vor der App scrollt, wird um ${nachher - vorher} px versetzt`);
  }
  for (const [pfad, id] of [[ARTIKEL, 'kosten'], [`${UEBERSICHT}/lackaufbereitung`, 'fragen'], [UEBERSICHT, 'lack'], [UEBERSICHT, 'fachwoerter']]) {
    if (!await vorDerApp(`${pfad}#${id}`, async () => { await warte(500); vorher = await oben(id); })) continue;
    await warte(700);
    const nachher = await oben(id);
    if (nachher < 90 || nachher > 230) melde(`${pfad}#${id} steht nach der Übernahme bei ${nachher} px`);
    if (Math.abs(nachher - vorher) > 3) melde(`${pfad}#${id} steht vor der App bei ${vorher} px, danach bei ${nachher} px`);
  }
  // Neu geladen mitten im Artikel, und zurück von einer Leistungsseite, wenn der Browser den Artikel nicht aufgehoben hat. Die Spur
  // hält jedes Bild fest, in dem Text zu sehen ist: Zurück liegt das Paket bereit, vor der App bleiben nur wenige Bilder.
  const LESEN = 2400;
  await seite.evaluateOnNewDocument(() => {
    window.spur = [];
    const sieh = () => { if (document.querySelector('main h1')?.checkVisibility()) window.spur.push([Math.round(scrollY), Boolean(document.querySelector('[data-ortszeile]'))]); if (performance.now() < 5000) requestAnimationFrame(sieh); };
    requestAnimationFrame(sieh);
  });
  if (await vorDerApp(ARTIKEL)) {
    const zurueck = async (was, los) => {
      await warte(600); await seite.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), LESEN); await warte(500);
      await los();
      if (!await abwarten(was)) return;
      await warte(700);
      const { spur, neu } = await seite.evaluate(() => ({ spur: window.spur, neu: performance.getEntriesByType('navigation')[0].type }));
      if (neu === 'navigate' || !spur.some(([, app]) => !app) || spur.length < 20) melde(`${was}: nicht geprüft (${neu}, ${spur.length} Bilder, ${spur.filter(([, app]) => !app).length} vor der App)`);
      const falsch = spur.find(([y]) => Math.abs(y - LESEN) > 4);
      if (falsch) melde(`${was}: ${falsch[1] ? 'mit' : 'vor'} der App bei ${falsch[0]} statt ${LESEN} px`);
    };
    await zurueck('Neu geladen', () => seite.reload({ waitUntil: 'domcontentloaded' }));
    await zurueck('Zurück von der Leistungsseite', async () => {
      // Nicht `waitForNavigation`: Die Seite merkt sich beim Klick ihre Stelle, und schon das gilt dort als Seitenwechsel.
      const angekommen = (p) => seite.waitForFunction((q) => location.pathname === q && document.readyState !== 'loading', { timeout: 10000, polling: 50 }, p);
      await seite.evaluate(() => document.querySelector('main a[href="/smart-repair-leipzig"]').click());
      await angekommen('/smart-repair-leipzig'); await warte(900);
      await seite.goBack({ waitUntil: 'domcontentloaded' }); await angekommen(ARTIKEL);
    });
  }

  // 2. Tastaturfokus und ein früher Tipp gehen nicht verloren.
  if (await vorDerApp(ARTIKEL, () => seite.focus('main [data-kopfknopf]'))) {
    await warte(300);
    if (!await seite.evaluate(() => document.activeElement?.matches('main [data-kopfknopf]'))) melde('Der Tastaturfokus geht beim Tausch verloren');
  }
  const [knopf, folge] = breit ? ['Suche öffnen', '[role=combobox], [role=dialog] input'] : ['Menü öffnen', '[aria-label="Menü schließen"]'];
  if (await vorDerApp(ARTIKEL, () => seite.click(`header [aria-label="${knopf}"]`))) {
    try { await seite.waitForSelector(folge, { visible: true, timeout: 3000 }); } catch { melde(`„${knopf}“, vor der App angetippt, bleibt ohne Wirkung`); }
  }
  if (await vorDerApp(`${UEBERSICHT}/leasingrueckgabe-vorbereiten`, () => seite.evaluate(() => [...document.querySelectorAll('.wi-abhaken')].filter((_, i) => i % 4 === 1).forEach((l) => l.click())))) {
    await warte(500);
    const { gesetzt, soll, zahl } = await seite.evaluate(() => { const l = [...document.querySelectorAll('.wi-abhaken input')]; return { gesetzt: l.map((e, i) => (e.checked ? i : -1)).filter((i) => i >= 0).join(), soll: l.map((_, i) => i).filter((i) => i % 4 === 1).join(), zahl: document.querySelector('#werkzeug b').textContent }; });
    if (gesetzt !== soll || zahl !== String(soll.split(',').length)) melde(`Haken, vor der App gesetzt, gehen verloren (${gesetzt || 'keiner'} statt ${soll}, Zähler ${zahl})`);
  }

  // 3. Kommt das Paket gar nicht an, bleibt der Artikel lesbar, und seine Links führen weiter.
  stelle('nie');
  await seite.goto('about:blank');
  await seite.goto(adresseVon(ARTIKEL), { waitUntil: 'load', timeout: 20000 });
  await warte(1200);
  if (!await seite.evaluate(() => /Spot-Repair/.test(document.querySelector('main h1')?.textContent ?? '') && document.querySelector('main').textContent.length > 3000)) melde('Ohne das Paket ist der Artikel nicht mehr zu lesen');
  const blass = await seite.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && !e.closest('[inert]') && e.checkVisibility({ visibilityProperty: true })).filter((e) => { let d = 1; for (let x = e; x; x = x.parentElement) d *= +getComputedStyle(x).opacity; return d < 0.99; }).map((e) => e.textContent.trim().slice(0, 40)));
  if (blass.length) melde(`Ohne das Paket bleiben ${blass.length} Texte unsichtbar, zum Beispiel „${blass[0]}“`);
  // Die Fotos weiter unten hat das Startskript zurückgestellt. Wer scrollt, bekommt sie auch ohne die App.
  await seite.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await warte(300);
  if (await seite.evaluate(() => [...document.querySelectorAll('#root img')].some((b) => b.style.display === 'none'))) melde('Ohne das Paket fehlen die Fotos weiter unten auch beim Scrollen');
  stelle('spät');
  await Promise.all([seite.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 8000 }).catch(() => melde('Ohne die App führt ein Link nicht weiter')), seite.evaluate(() => document.querySelector('main a[href="/wissen"], main a[href^="/wissen/"], main a[href="/smart-repair-leipzig"]').click())]);

  // 4. Eine Datei, auf die der Rest wartet, bleibt aus: Weder Text noch App dürfen daran hängen (scripts/lib/erst-der-inhalt.mjs).
  const ohne = async (was, ms, bedingung) => {
    stelle(was);
    await seite.goto('about:blank');
    await seite.goto(adresseVon(ARTIKEL), { waitUntil: 'domcontentloaded', timeout: 20000 });
    return seite.waitForFunction(bedingung, { timeout: ms, polling: 50 }).then(() => true, () => false);
  };
  if (!await ohne('Schrift', 900, () => document.querySelector('main h1')?.checkVisibility())) melde('Kommt die Schrift nicht, bleibt die Seite leer');
  if (!await ohne('Fotos', 5000, () => document.querySelector('[data-ortszeile]'))) melde('Kommt das große Foto nicht, startet die App nicht');
});
