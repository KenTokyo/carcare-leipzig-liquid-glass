// RUNDGANG: scrollt jede Seite von oben bis unten durch und misst an jeder Stelle: Steht da, wo man ist? Ragt etwas hinaus?
// Ist jede Schrift lesbar? Der Kontrast kommt aus den Bildpunkten, die wirklich hinter der Schrift liegen (WCAG AA).
import sharp from 'sharp';
import { UEBERSICHT, mitSeite, oeffne, warte } from './dienst.mjs';

const kanal = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const licht = (r, g, b) => 0.2126 * kanal(r) + 0.7152 * kanal(g) + 0.0722 * kanal(b);
const verhaeltnis = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/* läuft im Browser */
const stand = ({ breit, artikel }) => {
  const f = [];
  const sichtbar = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const kurz = (e) => `${e.tagName.toLowerCase()} „${(e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 44)}“`;
  if (document.documentElement.scrollWidth > innerWidth) f.push(`Seite ${document.documentElement.scrollWidth} px breit`);

  // Bereich und Artikel müssen lesbar im Fenster stehen, solange Inhalt daneben steht.
  const raster = document.querySelector('main .container').getBoundingClientRect();
  const imFenster = (e) => { if (!e || !sichtbar(e)) return false; const r = e.getBoundingClientRect(); const oben = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.top >= 0 && r.bottom <= innerHeight && Boolean(oben && (e.contains(oben) || oben.contains(e))); };
  if (breit && raster.bottom > innerHeight * 0.75) {
    const bereich = document.querySelector('.wi-gruppe[data-hier=true] > .wi-bereich, .wi-weg > * > .wi-bereich[aria-current]');
    if (!imFenster(bereich)) f.push(`Bereich nicht zu sehen bei ${Math.round(scrollY)} px`);
    if (artikel && !imFenster(document.querySelector('.wi-artikel[aria-current=page]'))) f.push(`Artikel nicht zu sehen bei ${Math.round(scrollY)} px`);
  }
  if (!breit && (artikel || scrollY > innerHeight) && raster.bottom > innerHeight * 0.6) {
    const zeile = document.querySelector('.wi-ort');
    if (!imFenster(zeile)) f.push(`Ortszeile nicht zu sehen bei ${Math.round(scrollY)} px`);
    else if (artikel) { const n = [...zeile.children].at(-1); if (n.scrollWidth > n.clientWidth + 1) f.push(`Ortszeile gekürzt: ${zeile.textContent}`); }
  }

  // Schilder am Autofoto: ganz im Foto und nicht übereinander. Der Ausschnitt des Fotos schneidet sie sonst still ab.
  if (breit && !document.querySelector('.wi-auto[data-gewaehlt=true]')) {
    const foto = document.querySelector('.wi-auto')?.getBoundingClientRect();
    const schilder = [...document.querySelectorAll('.wi-stelle')].map((e) => ({ name: e.textContent, r: e.getBoundingClientRect() }));
    schilder.forEach(({ name, r }, i) => {
      if (r.left < foto.left + 6 || r.right > foto.right - 6 || r.top < foto.top + 6 || r.bottom > foto.bottom - 6) f.push(`Schild „${name}“ ragt an den Rand des Fotos`);
      schilder.slice(i + 1).forEach((n) => { if (r.left < n.r.right && n.r.left < r.right && r.top < n.r.bottom && n.r.top < r.bottom) f.push(`Schilder „${name}“ und „${n.name}“ liegen übereinander`); });
    });
  }

  const stellen = [];
  const flaeche = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (farbe) => { flaeche.clearRect(0, 0, 1, 1); flaeche.fillStyle = farbe; flaeche.fillRect(0, 0, 1, 1); return [...flaeche.getImageData(0, 0, 1, 1).data]; };
  const haupt = [document.querySelector('main'), document.querySelector('[data-ortszeile]')];
  for (const wurzel of haupt) {
    if (!wurzel) continue;
    const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    while (gang.nextNode()) {
      const el = gang.currentNode.parentElement;
      if (!gang.currentNode.data.trim() || el.closest('script, style, .sr-only, [aria-hidden=true]') || !sichtbar(el)) continue;
      const bereich = document.createRange();
      bereich.selectNodeContents(gang.currentNode);
      const stil = getComputedStyle(el);
      const px = parseFloat(stil.fontSize);
      let deckung = 1;
      for (let e = el; e; e = e.parentElement) deckung *= +getComputedStyle(e).opacity;
      if (deckung < 0.98 && el.closest('[style*="opacity"]')) continue; // blendet gerade ein
      const [r, g, b, a] = rgba(el.closest('svg') ? stil.fill : stil.color);
      for (const k of bereich.getClientRects()) {
        // Am Rand liegt der weiße Seitenrahmen der Website über dem Inhalt (bis 16 px). Zeilen dort kommen an der nächsten Stelle dran.
        if (k.width < 4 || k.height < 6 || k.top < 18 || k.bottom > innerHeight - 18) continue;
        const im = el.closest('.wi-klappe');
        if (im && im.getBoundingClientRect().height < 4) continue;
        // Liegt ein Stück gerade unter Kopf, Ortszeile oder Leiste, zählt die Zeile erst an der nächsten Stelle. Geprüft wird
        // bis an die Kante: Ragt die Zeile auch nur einen Bildpunkt darunter, misst sie dort das Weiß der Leiste statt ihres Grundes.
        const ecken = [k.top + 0.5, k.top + k.height / 2, k.bottom - 0.5].flatMap((y) => [0.02, 0.26, 0.5, 0.74, 0.98].map((x) => document.elementFromPoint(k.left + k.width * x, y)));
        if (ecken.some((t) => t && !(el.contains(t) || t.contains(el)) && t.closest('header, [data-ortszeile], .mobile-sticky-cta, .solidroad-shell-frame-container, [class*=fixed]') && !t.closest('[data-ortszeile]')?.contains(el))) continue;
        if (k.right > innerWidth + 1 || k.left < -1) f.push(`Text ragt aus dem Fenster: ${kurz(el)}`);
        if (px < 13) f.push(`Schrift ${px} px: ${kurz(el)}`);
        stellen.push({ x: k.left, y: k.top, b: k.width, h: k.height, farbe: [r, g, b], deckung: deckung * (a / 255), px, fett: +stil.fontWeight, text: gang.currentNode.data.trim().slice(0, 46) });
      }
    }
  }
  if (innerWidth < 700) {
    document.querySelectorAll('main :is(a[href], button, input, summary), [data-ortszeile] button').forEach((e) => {
      if (!sichtbar(e) || e.closest('.sr-only') || (e.tagName === 'A' && getComputedStyle(e).display === 'inline') || e.closest('label') || e.disabled) return;
      const r = e.getBoundingClientRect();
      if (r.width && (r.height < 43.5 || r.width < 43.5)) f.push(`Trefferfläche ${Math.round(r.width)}×${Math.round(r.height)}: ${kurz(e)}`);
    });
  }
  return { f, stellen };
};
// `:not(#_)` hebt das Gewicht der Regel: Der Verlaufsknopf der Website setzt seine Schriftfarbe selbst mit !important.
const OHNE_SCHRIFT = '*:not(#_), *:not(#_)::before, *:not(#_)::after { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; transition: none !important; } svg text { fill: transparent !important; } .wi-wort { background-size: 0 0 !important; }';

const messeKontrast = async (seite, stellen) => {
  const stil = await seite.addStyleTag({ content: OHNE_SCHRIFT });
  await warte(70);
  const { data, info } = await sharp(await seite.screenshot({ captureBeyondViewport: false })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  await stil.evaluate((e) => e.remove());
  const f = [];
  for (const s of stellen) {
    const werte = [];
    // Die obersten und untersten zwei Bildpunkte einer Zeile sind leer. Dort liegt sonst schon die Kante der Leiste daneben.
    for (let y = Math.max(0, Math.round(s.y) + 2); y < Math.min(info.height, s.y + s.h - 2); y += 2) {
      for (let x = Math.max(0, Math.round(s.x)); x < Math.min(info.width, s.x + s.b); x += 3) {
        const i = (y * info.width + x) * 3;
        const grund = [data[i], data[i + 1], data[i + 2]];
        werte.push(verhaeltnis(licht(...s.farbe.map((c, n) => c * s.deckung + grund[n] * (1 - s.deckung))), licht(...grund)));
      }
    }
    if (!werte.length) continue;
    werte.sort((a, b) => a - b);
    const wert = werte[Math.floor(werte.length * 0.04)]; // die ungünstigsten 4 % sind oft nur Kanten
    const soll = s.px >= 24 || (s.px >= 18.66 && s.fett >= 700) ? 3 : 4.5;
    if (wert < soll) f.push(`${wert.toFixed(2)} statt ${soll}: „${s.text}“ (${Math.round(s.px * 10) / 10} px)`);
  }
  return f;
};

/** Was gerade zu sehen ist: Texte mit zu wenig Kontrast. Für Zustände, die erst durch Bedienen entstehen. */
export const zuSchwach = async (seite, breit) => messeKontrast(seite, (await seite.evaluate(stand, { breit, artikel: false })).stellen);

const OHNE_UEBERGAENGE = '*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; }';

/** Geht die Seiten durch. Rückgabe: gemessene Textstellen, damit ein leerer Lauf nicht als bestanden gilt. */
export const rundgang = async ({ breite, hoehe, seiten, funde }) => mitSeite({ breite, hoehe, fehler: funde.Browser }, async (seite) => {
  let gemessen = 0;
  for (const a of seiten) {
    await oeffne(seite, a, OHNE_UEBERGAENGE);
    const wo = `${breite} px · ${a}`;
    // Erst einmal durch, damit alles eingeblendet ist. Danach genügt an jeder Stelle ein kurzer Halt.
    const ganz = await seite.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => { setTimeout(r, 70); }); }
      await new Promise((r) => { setTimeout(r, 1300); });
      return document.documentElement.scrollHeight;
    });
    for (let y = 0; ; y += Math.round(hoehe * 0.72)) {
      await seite.evaluate((ziel) => window.scrollTo({ top: ziel, behavior: 'instant' }), y);
      await warte(y ? 130 : 700);
      // Wechselt die Ortszeile gerade, stehen für 0,3 s zwei Namen übereinander.
      if (await seite.evaluate(() => document.querySelectorAll('.wi-ort').length > 1)) await warte(450);
      const messen = async () => {
        const { f, stellen } = await seite.evaluate(stand, { breit: breite >= 1024, artikel: a !== UEBERSICHT });
        return { f, zahl: stellen.length, k: await messeKontrast(seite, stellen) };
      };
      let m = await messen();
      gemessen += m.zahl;
      // Ein Fund zählt, wenn er nach einer halben Sekunde Ruhe noch da ist. Sonst lag er an einer laufenden Einblendung.
      if (m.f.length || m.k.length) { await warte(500); const n = await messen(); m = { f: m.f.filter((x) => n.f.includes(x)), k: m.k.filter((x) => n.k.some((z) => z.split('„')[1] === x.split('„')[1])) }; }
      m.f.forEach((x) => funde[/nicht zu sehen|gekürzt/.test(x) ? 'Ort' : 'Maße'].push(`${wo}: ${x}`));
      m.k.forEach((x) => funde.Kontrast.push(`${wo}: ${x}`));
      if (y + hoehe >= ganz) break;
    }
  }
  return gemessen;
});
