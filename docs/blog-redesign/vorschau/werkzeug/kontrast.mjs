// KONTRAST: misst jede Textstelle gegen die Bildpunkte, die wirklich dahinter liegen (WCAG AA: 4,5 : 1, große Schrift 3 : 1).
// Ablauf: Textstellen und Farben sammeln, Schrift unsichtbar schalten, Gesamtaufnahme, ungünstigste Bildpunkte auswerten.
// Grenze: Chrome bildet höchstens rund 16.000 px Höhe ab, deshalb sind in „Texte“ nur die ersten zwei Seiten offen (alle gleich gebaut).
import sharp from 'sharp';
import { ladeBilder, oeffne, starteBrowser } from './dienst.mjs';

const kanal = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const leuchtdichte = (r, g, b) => 0.2126 * kanal(r) + 0.7152 * kanal(g) + 0.0722 * kanal(b);
const verhaeltnis = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const sammle = () => {
  const stellen = [];
  const flaeche = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgba = (farbe) => { flaeche.clearRect(0, 0, 1, 1); flaeche.fillStyle = farbe; flaeche.fillRect(0, 0, 1, 1); return [...flaeche.getImageData(0, 0, 1, 1).data]; };
  const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gang.nextNode()) {
    const el = gang.currentNode.parentElement;
    if (!gang.currentNode.data.trim() || el.closest('script, style, .nur-vorlesen') || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    // Feste Leisten liegen je nach Scrollstand über anderem Inhalt; die Navigation hat eigenen weißen Grund.
    if (el.closest('.mobilleiste')) continue;
    const stil = getComputedStyle(el);
    const bereich = document.createRange();
    bereich.selectNodeContents(gang.currentNode);
    let deckung = 1;
    for (let e = el; e; e = e.parentElement) deckung *= +getComputedStyle(e).opacity;
    const [r, g, b, a] = rgba(el.closest('svg') ? stil.fill : stil.color);
    for (const k of bereich.getClientRects()) {
      if (k.width < 4 || k.height < 6 || k.left < 0 || k.right > innerWidth) continue;
      stellen.push({ x: k.left, y: k.top + scrollY, b: k.width, h: k.height, farbe: [r, g, b], deckung: deckung * (a / 255), px: parseFloat(stil.fontSize), fett: +stil.fontWeight, text: gang.currentNode.data.trim().slice(0, 48) });
    }
  }
  return stellen;
};

async function messe(seite, wo, versuch = 1) {
  await ladeBilder(seite);
  const stellen = await seite.evaluate(sammle);
  const stil = await seite.addStyleTag({ content: '*, *::before, *::after, *::placeholder { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; transition: none !important; } svg text { fill: transparent !important; } .mobilleiste { display: none !important; }' });
  await seite.evaluate(() => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))); }));
  const { data, info } = await sharp(await seite.screenshot({ fullPage: true })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  await stil.evaluate((e) => e.remove());
  // Farbwechsel mit Übergang gelten erst im nächsten Bild wieder, sonst misst die nächste Ansicht durchsichtige Schrift.
  await seite.evaluate(() => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))); }));
  // Rückt beim ersten Laden noch etwas nach, liegen die gesammelten Stellen neben der Aufnahme: dann neu messen, nie falsch urteilen.
  const lage = (liste) => liste.map((s) => `${Math.round(s.y)}|${s.text}`).join();
  if (lage(stellen) !== lage(await seite.evaluate(sammle))) {
    if (versuch === 5) return [`${wo}: Aufteilung kommt nicht zur Ruhe, Kontrast nicht gemessen`];
    return messe(seite, wo, versuch + 1);
  }
  const funde = [];
  for (const s of stellen) {
    const werte = [];
    for (let y = Math.max(0, Math.round(s.y)); y < Math.min(info.height, s.y + s.h); y += 2) {
      for (let x = Math.max(0, Math.round(s.x)); x < Math.min(info.width, s.x + s.b); x += 3) {
        const i = (y * info.width + x) * 3;
        const grund = [data[i], data[i + 1], data[i + 2]];
        const schrift = s.farbe.map((c, n) => c * s.deckung + grund[n] * (1 - s.deckung));
        werte.push(verhaeltnis(leuchtdichte(...schrift), leuchtdichte(...grund)));
      }
    }
    if (!werte.length) continue;
    werte.sort((a, b) => a - b);
    const wert = werte[Math.floor(werte.length * 0.04)]; // die ungünstigsten 4 % sind oft nur Kanten
    const soll = s.px >= 24 || (s.px >= 18.66 && s.fett >= 700) ? 3 : 4.5;
    if (wert < soll) funde.push(`${wo}: ${wert.toFixed(2)} statt ${soll}, „${s.text}“ (${s.px} px)`);
  }
  return funde;
}

export async function pruefeKontrast({ basis, ansichten }) {
  const laeufe = [[390, 844], [1440, 900]].flatMap(([breite, hoehe]) => {
    // je Breite drei Seiten nebeneinander, jede übernimmt einen Teil der Ansichten
    const teile = [[], [], []];
    ansichten.forEach((a, i) => teile[i % 3].push(a));
    return teile.map(async (teil) => {
      // Je Seite ein eigener Browser: Unter Windows bleiben Gesamtaufnahmen stehen, sobald derselbe Browser mehrere Seiten offen hat.
      // Selten steht auch eine einzelne Aufnahme. Dann startet der Browser neu; bleibt es dabei, ist das ein Fund und kein grüner Haken.
      let browser;
      let seite;
      const starte = async () => { browser = await starteBrowser(); seite = await oeffne(browser, basis, { breite, hoehe }); };
      const ansicht = async (a) => {
        await seite.evaluate((h) => { location.hash = h; document.querySelectorAll('.faq details, .textseite:nth-child(2)').forEach((d) => { d.open = true; }); }, a);
        await seite.waitForFunction((h) => !document.querySelector(`[data-ansicht="${h}"]`).hidden, {}, a);
        return messe(seite, `${breite} px · ${a}`);
      };
      const funde = [];
      await starte();
      for (const a of teil) {
        for (let versuch = 1; ; versuch += 1) {
          const lauf = ansicht(a).catch((e) => e);
          let uhr;
          const ergebnis = await Promise.race([lauf, new Promise((r) => { uhr = setTimeout(() => r(new Error('Aufnahme steht')), 12000); })]);
          clearTimeout(uhr);
          if (Array.isArray(ergebnis)) { funde.push(...ergebnis); break; }
          await browser.close().catch(() => {});
          await starte();
          if (versuch === 3) { funde.push(`${breite} px · ${a}: Kontrast nicht gemessen (${ergebnis.message.split('\n')[0]})`); break; }
        }
      }
      await browser.close();
      return funde;
    });
  });
  return (await Promise.all(laeufe)).flat();
}
