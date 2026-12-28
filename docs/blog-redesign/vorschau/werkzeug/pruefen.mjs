// PRÜFEN: npx tsx docs/blog-redesign/vorschau/werkzeug/pruefen.mjs   (vorher bauen.mjs; dauert unter einer Minute)
// Aufbau (Kennungen, Verweise, Überschriften), Textregeln, Maße in neun Breiten, Bedienung, Kontrast.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
//  1. Sie sieht nicht, ob etwas gut aussieht. Falsche Bildausschnitte, Löcher im Raster oder ein leerer Fleck fallen
//     nur auf Aufnahmen auf (werkzeug/aufnahme.mjs).
//  2. Textregeln prüft sie über Muster. Fachlich Falsches und die meisten Kommafehler findet sie nicht.
//  3. Gemessen wird nur in Chrome. Die Aufteilung in Safari vergleicht werkzeug/safari.mjs, ein echtes iPhone bleibt eine Prüfung von Hand.
import { pruefe } from '../../../../scripts/lib/lektorat-pruefung.mjs';
import { mitBrowser, oeffne } from './dienst.mjs';
import { pruefeBedienung } from './bedienung.mjs';
import { pruefeKontrast } from './kontrast.mjs';

// 1211 px misst das Artefaktfenster der Claude-App, 1280 px ist die schmalste Breite mit ausgeschriebenen Menüpunkten
const FENSTER = [[360, 740], [390, 664], [700, 900], [768, 1024], [1100, 760], [1211, 860], [1280, 720], [1440, 900], [1920, 940]];
const funde = { Aufbau: [], Text: [], Maße: [], Bedienung: [], Kontrast: [], Browser: [] };

/* läuft im Browser */
const aufbau = () => {
  const f = [];
  const zahl = new Map();
  document.querySelectorAll('[id]').forEach((e) => zahl.set(e.id, (zahl.get(e.id) ?? 0) + 1));
  zahl.forEach((n, id) => { if (n > 1) f.push(`Kennung doppelt: ${id} (${n}×)`); });
  const ansichten = new Set([...document.querySelectorAll('[data-ansicht]')].map((e) => e.dataset.ansicht));
  document.querySelectorAll('a[href^="#"]').forEach((a) => { if (!ansichten.has(a.hash.slice(1))) f.push(`Verweis ins Leere: ${a.hash}`); });
  document.querySelectorAll('[data-sprung]').forEach((a) => { if (!zahl.has(a.dataset.sprung)) f.push(`Sprungziel fehlt: ${a.dataset.sprung}`); });
  for (const merkmal of ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for', 'popovertarget']) {
    document.querySelectorAll(`[${merkmal}]`).forEach((e) => e.getAttribute(merkmal).split(/\s+/).forEach((id) => { if (!zahl.has(id)) f.push(`${merkmal} zeigt auf nichts: ${id}`); }));
  }
  document.querySelectorAll('[data-ansicht]').forEach((v) => {
    const name = v.dataset.ansicht;
    const h1 = v.querySelectorAll('h1').length;
    if (h1 !== 1) f.push(`${name}: ${h1} h1`);
    let letzte = 0;
    v.querySelectorAll('h1,h2,h3,h4').forEach((h) => { const e = +h.tagName[1]; if (letzte && e > letzte + 1) f.push(`${name}: Sprung h${letzte} → h${e} bei „${h.textContent.trim().slice(0, 40)}“`); letzte = e; });
  });
  document.querySelectorAll('.artikel').forEach((a) => {
    const bilder = [...a.querySelectorAll('.art-kopf img, .art-raster img')].map((i) => i.getAttribute('src'));
    bilder.filter((b, i) => bilder.indexOf(b) !== i).forEach((b) => f.push(`${a.dataset.ansicht}: Bild doppelt ${b}`));
  });
  document.querySelectorAll('[data-ansicht] a[href^="#"]:not([data-sprung], [hidden])').forEach((a) => { const ort = a.closest('[data-ansicht]').dataset.ansicht; if (a.hash.slice(1) === ort) f.push(`${ort}: Verweis auf sich selbst „${a.textContent.trim()}“`); });
  document.querySelectorAll('img:not([alt])').forEach((i) => f.push(`Bild ohne alt: ${i.src}`));
  document.querySelectorAll('button, a').forEach((b) => { if (!b.textContent.trim() && !b.getAttribute('aria-label')) f.push(`Ohne Namen: ${b.outerHTML.slice(0, 90)}`); });
  // Glas zeichnet nur weich, wenn kein umgebendes Element eine eigene Hintergrundebene aufmacht
  document.querySelectorAll('body *').forEach((e) => {
    if (getComputedStyle(e).backdropFilter === 'none') return;
    for (let v = e.parentElement; v && v !== document.documentElement; v = v.parentElement) {
      const s = getComputedStyle(v);
      if ((s.viewTransitionName ?? 'none') !== 'none' || s.filter !== 'none' || s.backdropFilter !== 'none' || s.clipPath !== 'none' || s.maskImage !== 'none' || s.mixBlendMode !== 'normal' || +s.opacity < 1) { f.push(`Glas ohne Weichzeichner: ${e.className || e.tagName} in .${v.className}`); break; }
    }
  });
  document.querySelectorAll('a[target="_blank"]:not([rel~="noopener"])').forEach((a) => f.push(`Ohne noopener: ${a.href}`));
  return f;
};

const sammleTexte = () => {
  const texte = [];
  document.querySelectorAll('[data-ansicht], .seitenkopf, .abschluss, .vleiste, .mobilleiste').forEach((v) => {
    const jeBlock = new Map();
    const gang = document.createTreeWalker(v, NodeFilter.SHOW_TEXT);
    while (gang.nextNode()) {
      const el = gang.currentNode.parentElement;
      if (!gang.currentNode.data.trim() || el.closest('script, style')) continue;
      let block = el;
      const fliesst = (e) => { const d = getComputedStyle(e).display; return /^(inline|contents)$/.test(d) || (e.tagName === 'A' && /^inline/.test(d) && e.closest('p')); };
      while (block.parentElement && block.tagName !== 'text' && fliesst(block)) block = block.parentElement;
      jeBlock.set(block, (jeBlock.get(block) ?? '') + gang.currentNode.data);
    }
    const ort = v.dataset.ansicht ?? v.className;
    jeBlock.forEach((text) => texte.push({ ort, text: text.replace(/[ \n\t]+/g, ' ').trim() }));
  });
  document.querySelectorAll('[aria-label], [alt], [placeholder]').forEach((e) => ['aria-label', 'alt', 'placeholder'].forEach((m) => { const text = e.getAttribute(m); if (text) texte.push({ ort: `Merkmal ${m}`, text }); }));
  return texte;
};

const masse = () => {
  const f = [];
  const v = innerWidth;
  const name = document.documentElement.dataset.ort === 'artikel' ? location.hash.slice(1) : document.documentElement.dataset.ort;
  const sichtbar = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const kurz = (e) => `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? `.${e.className.trim().split(/\s+/)[0]}` : ''} „${(e.textContent || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 44)}“`;
  if (document.documentElement.scrollWidth > v) f.push(`${name}: Seite ${document.documentElement.scrollWidth} px breit`);
  const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const gesehen = new Set();
  while (gang.nextNode()) {
    const el = gang.currentNode.parentElement;
    if (!gang.currentNode.data.trim() || gesehen.has(el) || el.closest('script, style, .nur-vorlesen, svg') || !sichtbar(el)) continue;
    gesehen.add(el);
    const groesse = parseFloat(getComputedStyle(el).fontSize);
    if (groesse < 13) f.push(`${name}: Schrift ${groesse} px, ${kurz(el)}`);
    const bereich = document.createRange();
    bereich.selectNodeContents(gang.currentNode);
    const r = bereich.getBoundingClientRect();
    const huelle = el.closest('.block, .stein, button, a.knopf');
    const lauf = el.closest('.kurz-reihe, .stichworte, .suchtreffer');
    if (huelle && !huelle.contains(lauf)) {
      const b = huelle.getBoundingClientRect();
      if (r.width && (r.right > b.right + 1 || r.left < b.left - 1 || r.bottom > b.bottom + 1 || r.top < b.top - 1)) f.push(`${name}: Text ragt aus dem Block, ${kurz(el)}`);
    }
    if (!lauf && r.width && (r.right > v + 1 || r.left < -1)) f.push(`${name}: Text außerhalb des Fensters, ${kurz(el)}`);
  }
  document.querySelectorAll('a[href], button, input, summary, label:has(input)').forEach((e) => {
    if (!sichtbar(e) || e.closest('.nur-vorlesen') || (e.tagName === 'INPUT' && e.closest('label')) || e.disabled) return;
    const r = e.getBoundingClientRect();
    // Die zwei Pillen oben rechts sind auf der Website 36 px hoch und erscheinen nur am Rechner
    if (e.classList.contains('pille')) return;
    // Verweise mitten im Satz sind laut WCAG 2.5.8 ausgenommen
    if (e.tagName === 'A' && getComputedStyle(e).display === 'inline') return;
    if (r.width && (r.height < 43.5 || r.width < 43.5)) f.push(`${name}: Trefferfläche ${Math.round(r.width)}×${Math.round(r.height)}, ${kurz(e)}`);
  });
  // Konzept, Themen und Texte zeigen die Leiste der Website nicht
  if (!sichtbar(document.querySelector('.reiter'))) return f;
  // Aktionsfeld oben rechts: Es darf ganz oben keinen Text verdecken, und die beiden Rundungen (je 28 px) zum Reiter hin dürfen sich nicht berühren
  const feld = document.querySelector('.aussparung');
  if (sichtbar(feld) && scrollY === 0) {
    const a = feld.getBoundingClientRect();
    const reiterRand = document.querySelector('.reiter').getBoundingClientRect().right;
    if (a.left - reiterRand < 64) f.push(`${name}: Aktionsfeld nur ${Math.round(a.left - reiterRand)} px neben dem Reiter`);
    document.querySelectorAll('[data-ansicht]:not([hidden]) :is(h1, h2, h3, p, button, a)').forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width && r.right > a.left && r.top < a.bottom + 4) f.push(`${name}: Aktionsfeld verdeckt ${kurz(e)}`);
    });
  }
  // Navigation: Jeder Menüpunkt steht in der Leiste oder hinter dem Menüknopf, und in der Leiste stößt nichts aneinander
  const leiste = document.querySelector('.reiter');
  const rand = leiste.getBoundingClientRect();
  const teile = [...leiste.querySelectorAll('a, button')].filter(sichtbar).map((e) => ({ e, r: e.getBoundingClientRect() })).sort((a, b) => a.r.left - b.r.left);
  if (!teile.some(({ e }) => e.matches('[popovertarget="menue"]'))) {
    const da = new Set(teile.map(({ e }) => e.textContent.trim()));
    document.querySelectorAll('#menue a:not(.menue-gutschein)').forEach((a) => { if (!da.has(a.textContent.trim())) f.push(`Navigation: „${a.textContent.trim()}“ nicht erreichbar`); });
  }
  teile.forEach(({ e, r }, i) => {
    if (r.left < rand.left || r.right > rand.right) f.push(`Navigation: ${kurz(e)} ragt aus der Leiste`);
    if (i && r.left < teile[i - 1].r.right + 4) f.push(`Navigation: ${kurz(e)} stößt an ${kurz(teile[i - 1].e)}`);
  });
  return f;
};

const beginn = Date.now();
await mitBrowser(async ({ browser, basis }) => {
  const seiten = await Promise.all(FENSTER.map(([breite, hoehe]) => oeffne(browser, basis, { breite, hoehe, fehler: funde.Browser })));
  funde.Aufbau.push(...await seiten[0].evaluate(aufbau));

  const texte = await seiten[0].evaluate(sammleTexte);
  funde.Text.push(...pruefe(texte).filter((x) => x.art === 'K').map((x) => `${x.ort}: ${x.regel} … ${x.ausschnitt}`));
  const STRICH = /\s[\u2012-\u2015]\s|\s-\s/;
  texte.filter((x) => STRICH.test(x.text.replaceAll(/0341[\s\u00a0]-[\s\u00a0]261/g, ''))).forEach((x) => funde.Text.push(`${x.ort}: Gedankenstrich … ${x.text.slice(0, 90)}`));
  const hinweise = pruefe(texte).filter((x) => x.art === 'H').length;

  const ansichten = await seiten[0].evaluate(() => [...document.querySelectorAll('[data-ansicht]')].map((e) => e.dataset.ansicht));
  await Promise.all(seiten.map(async (seite, i) => {
    for (const a of ansichten) {
      await seite.evaluate((h) => { location.hash = h; }, a);
      await seite.waitForFunction((h) => !document.querySelector(`[data-ansicht="${h}"]`).hidden, {}, a);
      funde.Maße.push(...(await seite.evaluate(masse)).map((x) => `${FENSTER[i][0]} px · ${x}`));
    }
    await seite.close();
  }));

  await Promise.all([
    pruefeBedienung({ browser, basis, fehler: funde.Browser }).then((x) => funde.Bedienung.push(...x)),
    pruefeKontrast({ basis, ansichten }).then((x) => funde.Kontrast.push(...x)),
  ]);
  console.log(`${texte.length} Textstellen, ${ansichten.length} Ansichten, ${FENSTER.length} Breiten, ${hinweise} Stilhinweise ohne Fehlerwert, ${((Date.now() - beginn) / 1000).toFixed(0)} s`);
});

let summe = 0;
for (const [gebiet, liste] of Object.entries(funde)) {
  const jeFund = new Map();
  liste.forEach((x) => { const [, px, rest] = x.match(/^(\d+) px · (.*)$/s) ?? [null, '', x]; jeFund.set(rest, (jeFund.get(rest) ?? new Set()).add(px)); });
  const einmal = [...jeFund].map(([rest, px]) => `${[...px].filter(Boolean).sort((a, b) => a - b).join('/')}${[...px].some(Boolean) ? ' px · ' : ''}${rest}`);
  summe += einmal.length;
  console.log(`${einmal.length ? '✗' : '✓'} ${gebiet}: ${einmal.length || 'keine Funde'}`);
  einmal.slice(0, 40).forEach((x) => console.log(`    ${x}`));
  if (einmal.length > 40) console.log(`    … und ${einmal.length - 40} weitere`);
}
process.exitCode = summe ? 1 : 0;
