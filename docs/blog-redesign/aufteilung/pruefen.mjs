// PRÜFEN: npx tsx docs/blog-redesign/aufteilung/pruefen.mjs   (vorher bauen.mjs; unter einer Minute)
// Beide Vorschläge, Übersicht und alle sieben Artikel: Standort an jeder Scrollstelle, Maße, Bedienung, Textregeln, Kontrast.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
//  1. „Standort lesbar“ heißt: Name von Bereich und Artikel stehen ganz im Fenster, nichts liegt darüber, der Wortlaut stimmt.
//     Ob ein Besucher sie dort auch wahrnimmt, zeigt nur der Blick auf die Aufnahmen.
//  2. Ob die Aufteilung schön ist, misst sie nicht. Löcher, schlechte Bildausschnitte und Unruhe sieht nur das Auge.
//  3. Gemessen wird nur in Chrome und ohne Übergänge. Bewegung und Safari bleiben ungeprüft.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { pruefe } from '../../../scripts/lib/lektorat-pruefung.mjs';
import { oeffne, starteBrowser } from '../vorschau/werkzeug/dienst.mjs';
import { BEREICHE } from './inhalt.mjs';

const DATEI = pathToFileURL(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../output/blog-aufteilung/blog-aufteilung.html')).href;
const ARTIKEL = BEREICHE.flatMap((b) => b.artikel);
const FENSTER = [[360, 640], [393, 851], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 940]];
const funde = { Standort: [], Maße: [], Bedienung: [], Text: [], Kontrast: [], Browser: [] };
const zeilen = [];

/* läuft im Browser: scrollt in 100-px-Schritten und prüft, ob Bereich und Artikel lesbar im Bild stehen */
const standort = async ({ slug, bereich }) => {
  const { artikel, bereiche } = window.VERZEICHNIS;
  const lesbar = (el) => {
    const k = el.getBoundingClientRect();
    if (!k.width || k.top < -0.5 || k.bottom > innerHeight + 0.5 || k.left < -0.5 || k.right > innerWidth + 0.5 || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return false;
    if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).textOverflow === 'ellipsis') return false;
    const oben = document.elementFromPoint(k.left + k.width / 2, k.top + k.height / 2);
    return !!oben && (el.contains(oben) || oben.contains(el));
  };
  const namen = (wort) => [...document.querySelectorAll('[data-schild], .wegweiser [aria-current] span, .wegweiser [data-hier] .w-kopf span, .reiterkarte[aria-current] .r-name, .be-geschwister [aria-current], .be-ort a, h1')].filter((e) => e.textContent.replaceAll('\u00a0', ' ').trim() === wort);
  const ort = slug ? document.querySelector(`[data-beitrag="artikel-${slug}"]`) : null;
  const ende = slug ? ort.querySelector('.be-weiter').getBoundingClientRect().top + scrollY - innerHeight / 2 : 0;
  let stellen = 0; let gut = 0; const fehlt = [];
  for (let y = 0; y < ende; y += 100) {
    scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => { requestAnimationFrame(() => setTimeout(r, 0)); });
    stellen += 1;
    const b = namen(bereiche[bereich].titel).some(lesbar);
    const a = [artikel[`artikel-${slug}`].titel, ort.querySelector('h1').textContent.trim()].some((w) => namen(w).some(lesbar));
    if (a && b) gut += 1; else fehlt.push(`${y} px${a ? '' : ' ohne Artikel'}${b ? '' : ' ohne Bereich'}`);
  }
  return { stellen, gut, fehlt };
};

/* Übersicht: Der angezeigte Bereich muss im Fenster stehen, und über seinem Namen darf keine Zeile eines anderen Bereichs mehr zu lesen sein */
const uebersicht = async (vorschlag) => {
  const teile = [...document.querySelectorAll('.bereich')].filter((e) => e.checkVisibility({ visibilityProperty: true }));
  const f = []; let stellen = 0;
  const von = teile[0].getBoundingClientRect().top + scrollY - innerHeight * 0.4;
  const bis = teile.at(-1).getBoundingClientRect().bottom + scrollY - innerHeight * 0.6;
  for (let y = Math.max(0, von); y < bis; y += 100) {
    scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => { requestAnimationFrame(() => setTimeout(r, 0)); });
    if (scrollY <= 60) continue;
    stellen += 1;
    const zeigt = vorschlag === '1' ? document.querySelector('.w-bereich[data-hier]')?.dataset.w : document.querySelector('.reiterkarte[aria-current]').dataset.r;
    const unterkante = document.querySelector('.schild').checkVisibility({ visibilityProperty: true }) ? document.querySelector('.schild-taste').getBoundingClientRect().bottom : document.querySelector('.reiter').getBoundingClientRect().bottom;
    const im = teile.filter((e) => { const k = e.getBoundingClientRect(); return k.bottom > unterkante + 10 && k.top < innerHeight - 90; }).map((e) => e.dataset.bereich);
    const oberste = [...document.querySelectorAll('.faecher .eintrag')].find((e) => { const k = e.getBoundingClientRect(); return e.checkVisibility({ visibilityProperty: true }) && k.bottom - unterkante > k.height / 2 && k.top < innerHeight - 90; })?.closest('.bereich').dataset.bereich;
    if (zeigt && !im.includes(zeigt)) f.push(`${Math.round(y)} px: zeigt ${zeigt}, im Fenster ${im.join('+')}`);
    if (zeigt && oberste && teile.findIndex((t) => t.dataset.bereich === oberste) < teile.findIndex((t) => t.dataset.bereich === zeigt)) f.push(`${Math.round(y)} px: zeigt ${zeigt}, darunter steht noch eine Zeile aus ${oberste}`);
  }
  return { stellen, f };
};

const masse = (wo) => {
  const f = [];
  const kurz = (e) => `${e.className?.split?.(' ')[0] || e.tagName} „${(e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40)}“`;
  if (document.documentElement.scrollWidth > innerWidth) f.push(`${wo}: Seite ${document.documentElement.scrollWidth} px breit`);
  const sichtbar = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gang.nextNode()) {
    const el = gang.currentNode.parentElement;
    if (!gang.currentNode.data.trim() || el.closest('script, style, svg, .nur-vorlesen, .waehler') || !sichtbar(el) || el.closest('.bereich-kopf')?.offsetWidth === 1) continue;
    const r = document.createRange(); r.selectNodeContents(gang.currentNode); const k = r.getBoundingClientRect();
    if (!k.width || (k.width < 3 && k.height < 3)) continue;
    if (parseFloat(getComputedStyle(el).fontSize) < 13) f.push(`${wo}: Schrift ${getComputedStyle(el).fontSize}, ${kurz(el)}`);
    if (!el.closest('.be-geschwister, .bereich-kopf') && (k.right > innerWidth + 1 || k.left < -1)) f.push(`${wo}: Text außerhalb, ${kurz(el)}`);
    const huelle = el.closest('.eintrag, .reiterkarte, .schild-taste, .w-kopf, .w-bereich li > a, .knopf, .block');
    if (huelle) { const b = huelle.getBoundingClientRect(); if (k.right > b.right + 1 || k.left < b.left - 1 || k.bottom > b.bottom + 1 || k.top < b.top - 1) f.push(`${wo}: Text ragt heraus, ${kurz(el)}`); }
  }
  const finger = matchMedia('(max-width: 1023.98px)').matches;
  document.querySelectorAll('a[href], button, summary, label:has(input)').forEach((e) => {
    if (!sichtbar(e) || e.closest('.waehler, .fuss, .aussparung') || getComputedStyle(e).display === 'inline') return;
    const r = e.getBoundingClientRect(); const soll = finger ? 43.5 : 24;
    if (r.width && (r.height < soll || r.width < soll)) f.push(`${wo}: Trefferfläche ${Math.round(r.width)}×${Math.round(r.height)}, ${kurz(e)}`);
  });
  const kennungen = [...document.querySelectorAll('[id]')].map((e) => e.id);
  kennungen.filter((id, i) => kennungen.indexOf(id) !== i).forEach((id) => f.push(`Kennung doppelt: ${id}`));
  document.querySelectorAll('[data-sprung], [aria-labelledby], [popovertarget]').forEach((e) => [e.dataset.sprung, e.getAttribute('aria-labelledby'), e.getAttribute('popovertarget')].filter(Boolean).forEach((id) => { if (!document.getElementById(id)) f.push(`Verweis auf nichts: ${id}`); }));
  if ([...document.querySelectorAll('h1')].filter(sichtbar).length !== 1) f.push(`${wo}: nicht genau eine h1`);
  return [...new Set(f)];
};

/* Text je Block, damit Titel und Beschreibung nicht zu einem Satz zusammenlaufen */
const sammleTexte = () => {
  const jeBlock = new Map(); const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gang.nextNode()) {
    let block = gang.currentNode.parentElement;
    if (!gang.currentNode.data.trim() || block.closest('script, style')) continue;
    while (block.parentElement && block.tagName !== 'text' && /^(inline|contents)$/.test(getComputedStyle(block).display) && !/^(flex|grid)/.test(getComputedStyle(block.parentElement).display)) block = block.parentElement;
    jeBlock.set(block, (jeBlock.get(block) ?? '') + gang.currentNode.data);
  }
  const liste = [...jeBlock].map(([e, text]) => ({ ort: e.className?.baseVal ?? (e.className || e.tagName), text: text.replace(/[ \n\t]+/g, ' ').trim() }));
  document.querySelectorAll('[aria-label], [alt]').forEach((e) => ['aria-label', 'alt'].forEach((m) => { if (e.getAttribute(m)) liste.push({ ort: m, text: e.getAttribute(m) }); }));
  return liste;
};

/* KONTRAST: Schrift gegen die Bildpunkte dahinter (WCAG AA) */
const kanal = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const licht = (r, g, b) => 0.2126 * kanal(r) + 0.7152 * kanal(g) + 0.0722 * kanal(b);
const sammle = () => {
  const leinwand = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { leinwand.clearRect(0, 0, 1, 1); leinwand.fillStyle = c; leinwand.fillRect(0, 0, 1, 1); return [...leinwand.getImageData(0, 0, 1, 1).data]; };
  const stellen = []; const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gang.nextNode()) {
    const el = gang.currentNode.parentElement;
    if (!gang.currentNode.data.trim() || el.closest('script, style, .mobilleiste, .waehler, .nur-vorlesen') || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || el.closest('.bereich-kopf')?.offsetWidth === 1) continue;
    const stil = getComputedStyle(el); const r = document.createRange(); r.selectNodeContents(gang.currentNode);
    for (const k of r.getClientRects()) if (k.width > 4 && k.height > 6 && k.left >= 0 && k.right <= innerWidth) stellen.push({ x: k.left, y: k.top + scrollY, b: k.width, h: k.height, farbe: rgba(el.closest('svg') ? stil.fill : stil.color), px: parseFloat(stil.fontSize), fett: +stil.fontWeight, text: gang.currentNode.data.trim().slice(0, 40) });
  }
  return stellen;
};
const kontrast = async (seite, wo, versuch = 1) => {
  await seite.evaluate(() => { scrollTo({ top: 0, behavior: 'instant' }); document.querySelectorAll('.klappe, .faqfrage').forEach((d) => { d.open = true; }); return new Promise((r) => setTimeout(r, 120)); });
  const stellen = await seite.evaluate(sammle);
  const stil = await seite.addStyleTag({ content: '*, *::before, *::after { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; transition: none !important; } svg text { fill: transparent !important; } .mobilleiste { display: none !important; }' });
  await seite.evaluate(() => new Promise((r) => setTimeout(r, 120)));
  const { data, info } = await sharp(await seite.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  await stil.evaluate((e) => e.remove());
  // Rückt noch etwas nach, liegen die Stellen neben der Aufnahme: neu messen, nie falsch urteilen.
  const lage = (l) => l.map((s) => `${Math.round(s.x)},${Math.round(s.y)}`).join();
  if (lage(stellen) !== lage(await seite.evaluate(sammle))) {
    if (versuch === 5) { funde.Kontrast.push(`${wo}: kommt nicht zur Ruhe, nicht gemessen`); return 0; }
    return kontrast(seite, wo, versuch + 1);
  }
  for (const s of stellen) {
    const werte = [];
    for (let y = Math.max(0, Math.round(s.y)); y < Math.min(info.height, s.y + s.h); y += 2) for (let x = Math.round(s.x); x < Math.min(info.width, s.x + s.b); x += 3) {
      const i = (y * info.width + x) * 3; const g = [data[i], data[i + 1], data[i + 2]]; const a = s.farbe[3] / 255;
      const [h, d] = [licht(...g), licht(...s.farbe.slice(0, 3).map((c, n) => c * a + g[n] * (1 - a)))].sort((p, q) => q - p);
      werte.push((h + 0.05) / (d + 0.05));
    }
    if (!werte.length) continue;
    const wert = werte.sort((p, q) => p - q)[Math.floor(werte.length * 0.04)]; const soll = s.px >= 24 || (s.px >= 18.66 && s.fett >= 700) ? 3 : 4.5;
    if (wert < soll) funde.Kontrast.push(`${wo}: ${wert.toFixed(2)} statt ${soll}, „${s.text}“`);
  }
  return stellen.length;
};

const beginn = Date.now();
let kontraststellen = 0;
const messungen = ['1', '2'].flatMap((v) => FENSTER.map(([breite, hoehe]) => async (browser) => {
  const wo = `Vorschlag ${v}, ${breite} × ${hoehe}`;
  const seite = await oeffne(browser, `${DATEI}?vorschlag=${v}&rein`, { breite, hoehe, fehler: funde.Browser });
  // Vor allen Eingriffen, frisch geöffnet: Am Seitenanfang liegt das Schild nie über den Reitern.
  if (v === '2') {
    const frisch = await oeffne(browser, `${DATEI}?vorschlag=2&rein#artikel-spot-repair`, { breite, hoehe, fehler: funde.Browser });
    await frisch.evaluate(() => new Promise((r) => setTimeout(r, 300)));
    if (await frisch.evaluate(() => document.getElementById('schild').checkVisibility({ visibilityProperty: true }))) funde.Standort.push(`${wo}: Schild liegt am Seitenanfang über den Reitern`);
    await frisch.close();
  }
  // Gemessen wird der ruhende Zustand: Das Schild braucht 0,25 s zum Einfahren, die Klappen 0,35 s zum Öffnen.
  await seite.addStyleTag({ content: '*, *::before, *::after, ::details-content { transition: none !important; }' });
  let stellen = 0; let gut = 0; let texte = 0;
  for (const ziel of [v === '1' ? 'uebersicht' : 'aufbereitung', ...(v === '2' ? ['karosserie', 'lack'] : []), ...ARTIKEL.map((a) => `artikel-${a}`)]) {
    await seite.evaluate((z) => { location.hash = z; return new Promise((r) => setTimeout(r, 60)); }, ziel);
    if (!await seite.evaluate((z) => { const o = document.documentElement.dataset; return z.startsWith('artikel-') ? !document.querySelector(`[data-beitrag="${z}"]`).hidden : o.ansicht === 'uebersicht'; }, ziel)) funde.Bedienung.push(`${wo}: ${ziel} öffnet nicht`);
    funde.Maße.push(...await seite.evaluate(masse, `${wo}, ${ziel}`));
    if (ziel.startsWith('artikel-')) {
      const slug = ziel.slice(8);
      const r = await seite.evaluate(standort, { slug, bereich: BEREICHE.find((b) => b.artikel.includes(slug)).id });
      stellen += r.stellen; gut += r.gut;
      if (r.fehlt.length) funde.Standort.push(`${wo}, ${slug}: ${r.fehlt.slice(0, 3).join('; ')}${r.fehlt.length > 3 ? ` und ${r.fehlt.length - 3} weitere` : ''}`);
    } else {
      const r = await seite.evaluate(uebersicht, v);
      if (r.f.length) funde.Standort.push(`${wo}, Übersicht: ${r.f.slice(0, 3).join('; ')} (${r.f.length} von ${r.stellen})`);
    }
    if ([393, 1440].includes(breite)) texte += await kontrast(seite, `${wo}, ${ziel}`);
  }
  kontraststellen += texte;
  zeilen.push([v, breite, `${wo}: Bereich und Artikel an ${gut} von ${stellen} Stellen im Bild (${(gut / stellen * 100).toFixed(1)} %)`]);
}));

/* Bedienung einmal je Vorschlag am Handy und am Rechner */
const bedienung = ['1', '2'].map((v) => async (browser) => {
  const fehler = (bedingung, text) => { if (!bedingung) funde.Bedienung.push(`Vorschlag ${v}: ${text}`); };
  const lage = (s) => s.evaluate(() => ({ ansicht: document.documentElement.dataset.ansicht, bereich: document.documentElement.dataset.bereich, h1: [...document.querySelectorAll('h1')].find((e) => e.checkVisibility()).textContent, schild: document.querySelector('[data-schild="artikel"]').textContent, y: scrollY }));
  const handy = await oeffne(browser, `${DATEI}?vorschlag=${v}#artikel-spot-repair`, { breite: 393, hoehe: 851, fehler: funde.Browser });
  await handy.evaluate(() => { scrollTo({ top: 1500, behavior: 'instant' }); return new Promise((r) => setTimeout(r, 500)); });
  await handy.click('#schild-taste');
  await new Promise((r) => setTimeout(r, 200));
  if (v === '1') {
    fehler(await handy.evaluate(() => document.getElementById('wegweiser').matches(':popover-open')), 'Schild öffnet den Wegweiser nicht');
    await handy.click('.wegweiser [data-ziel="artikel-innenaufbereitung"]');
    await new Promise((r) => setTimeout(r, 200));
    const l = await lage(handy);
    fehler(l.bereich === 'aufbereitung' && l.schild === 'Innenaufbereitung' && l.y === 0, `Wegweiser führt nicht zum Artikel (${JSON.stringify(l)})`);
    fehler(!await handy.evaluate(() => document.getElementById('wegweiser').matches(':popover-open')), 'Wegweiser bleibt nach der Wahl offen');
  } else {
    const l = await lage(handy);
    const reiter = await handy.evaluate(() => document.querySelector('.register').getBoundingClientRect().top);
    fehler(l.ansicht === 'artikel' && l.schild === 'Was ist Spot-Repair?' && reiter > 60 && reiter < 300, `Schild führt nicht zu den Reitern des Artikels (${JSON.stringify(l)}, Reiter bei ${reiter} px)`);
  }
  const rechner = await oeffne(browser, `${DATEI}?vorschlag=${v}#uebersicht`, { breite: 1440, hoehe: 900, fehler: funde.Browser });
  // Jeder Eintrag des Verzeichnisses führt zu seinem Bereich, und genau der ist danach markiert
  if (v === '1') for (const [name, seite] of [['Handy', handy], ['Rechner', rechner]]) for (const ziel of ['lack', 'karosserie', 'nachschlagen', 'aufbereitung']) {
    const r = await seite.evaluate(async (z) => {
      document.querySelector(`.wegweiser [data-ziel="${z}"]`).click();
      await new Promise((f) => setTimeout(f, 250));
      return { markiert: document.querySelector('.w-bereich[data-hier]')?.dataset.w, oben: Math.round(document.getElementById(`titel-${z}`).getBoundingClientRect().top), kopf: Math.round(Math.max(document.querySelector('.reiter').getBoundingClientRect().bottom, document.getElementById('schild-taste').getBoundingClientRect().bottom)) };
    }, ziel);
    fehler(r.markiert === ziel && r.oben > r.kopf && r.oben < r.kopf + 90, `${name}, Verzeichnis zu ${ziel}: ${JSON.stringify(r)}`);
  }
  await rechner.click(v === '1' ? '.wegweiser [data-ziel="lack"]' : '.reiterkarte[data-r="lack"]');
  await new Promise((r) => setTimeout(r, 200));
  await rechner.click('.bereich[data-bereich="lack"] .eintrag:last-child');
  await new Promise((r) => setTimeout(r, 200));
  fehler((await lage(rechner)).schild === 'Farbtongenauigkeit beim Lackieren', 'Weg Übersicht, Lack, Farbtongenauigkeit');
  await rechner.goBack(); await new Promise((r) => setTimeout(r, 200));
  fehler((await lage(rechner)).ansicht === 'uebersicht', 'Zurück-Taste führt nicht zur Übersicht');
  await rechner.click(`[data-waehle="${v === '1' ? 2 : 1}"]`); await new Promise((r) => setTimeout(r, 200));
  fehler(await rechner.evaluate((w) => document.documentElement.dataset.vorschlag === w, v === '1' ? '2' : '1'), 'Wähler schaltet nicht um');
  if (v === '1') {
    const texte = await rechner.evaluate(sammleTexte);
    funde.Text.push(...new Set(pruefe(texte).filter((x) => x.art === 'K').map((x) => `${x.ort}: ${x.regel} … ${x.ausschnitt}`)));
    texte.filter((x) => /\s[\u2012-\u2015]\s|\s-\s/.test(x.text.replaceAll(/0341[\s\u00a0]-[\s\u00a0]261/g, ''))).forEach((x) => funde.Text.push(`Gedankenstrich: ${x.text.slice(0, 80)}`));
  }
});
/* Höchstens fünf Browser zugleich, die Fenster mit Kontrastmessung zuerst, weil sie am längsten dauern. Stürzt unter Last ein Browser ab,
   wird genau diese Messung wiederholt; nach drei Abstürzen steht sie als Fund da und gilt nie als bestanden. */
const reihe = [...messungen.filter((_, i) => [1, 5].includes(i % FENSTER.length)), ...messungen.filter((_, i) => ![1, 5].includes(i % FENSTER.length)), ...bedienung];
const messe = async (arbeit, versuch = 1) => {
  const browser = await starteBrowser();
  try { await arbeit(browser); } catch (fehler) {
    if (versuch === 3) funde.Browser.push(`dreimal abgebrochen: ${fehler.message}`); else await messe(arbeit, versuch + 1);
  } finally { await browser.close().catch(() => {}); }
};
await Promise.all(Array.from({ length: 5 }, async () => { while (reihe.length) await messe(reihe.shift()); }));

zeilen.sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach((z) => console.log(z[2]));
console.log(`Kontrast an ${kontraststellen} Textstellen gemessen.`);
let summe = 0;
for (const [name, liste] of Object.entries(funde)) { const l = [...new Set(liste)]; summe += l.length; console.log(`${l.length ? '✗' : '✓'} ${name}${l.length ? `: ${l.length}\n   ${l.slice(0, 14).join('\n   ')}` : ''}`); }
console.log(`${summe ? `${summe} Funde` : 'Alles in Ordnung'}, ${Math.round((Date.now() - beginn) / 1000)} s`);
process.exitCode = summe ? 1 : 0;
