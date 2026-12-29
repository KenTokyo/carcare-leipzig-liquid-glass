// KULISSE: Liegt hinter jedem Foto dasselbe Foto, ist es dort wirklich zu sehen, und läuft es an den Rändern ins Weiß aus?
// Gemessen am Bild: zwei Aufnahmen derselben Stelle ohne Schrift und Fotos davor, einmal mit und einmal ohne das Foto dahinter.
// Es zählt nur, was neben den Fotos frei bleibt, denn dort sieht man es. Auch bei 125 und 150 Prozent Bildschirmgröße, denn
// erst dort bleibt an krummen Kanten eine Bildzeile unbedeckt und steht als graue Linie im Weiß (29.12. am Rechner des Users).
// Nicht geprüft wird, ob der Ausschnitt schön ist oder das Überblenden ruhig wirkt, das zeigen nur Aufnahmen und das Auge.
import sharp from 'sharp';
import { UEBERSICHT, mitSeite, oeffne, warte } from './dienst.mjs';

const [INNEN, SPOT] = ['/wissen/innenaufbereitung', '/wissen/spot-repair'];
// [Seite, Abschnitt, Foto davor]. `null` = Ausschnitt eines Vergleichsfotos, dort ist die Datei dahinter eine andere.
const STELLEN = [
  [UEBERSICHT, '#start', '#start > :last-child img'], [UEBERSICHT, '#aufbereitung', '#aufbereitung [data-foto] img'], [UEBERSICHT, '#karosserie', '#karosserie [data-foto] img'],
  [UEBERSICHT, '#lack', '#lack [data-foto] img'], [UEBERSICHT, '#am-auto', '#am-auto .wi-auto img'],
  [INNEN, '#kopf', '[data-kopffoto] img'], [INNEN, '#werkzeug', null], [INNEN, '#ablauf', '#ablauf .wi-foto img'],
  [INNEN, '#tipps', '#tipps .wi-foto img'], [INNEN, '#weiter', '#weiter [data-foto] img'], [SPOT, '#werkzeug', '.wi-flaeche-grau'],
];

const aufnahme = async (seite) => sharp(await seite.screenshot({ captureBeyondViewport: false, optimizeForSpeed: true })).greyscale().raw().toBuffer({ resolveWithObject: true });
// Der Seitengrund wird weiß gesetzt, sonst scheint die Fußzeile durch, die hinter der Seite liegt.
const NUR_DAHINTER = 'main { background: #fff !important; } main * { visibility: hidden !important; } main .wi-kulisse, main .wi-kulisse * { visibility: visible !important; }';
/** Alle Maße in Bildpunkten der Aufnahme, `s` = Punkte je CSS-Pixel. */
const unterschied = async (seite, s) => {
  const davor = await seite.evaluate(() => [...document.querySelectorAll('main :is(.wi-foto, .wi-auto, .wi-regelbild, .wi-flaeche)')].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; })).then((l) => l.map((r) => r.map((n) => n * s)));
  const weg = await seite.addStyleTag({ content: NUR_DAHINTER });
  await warte(80);
  const mit = await aufnahme(seite);
  await weg.evaluate((e) => { e.textContent += ' main .wi-kulisse img { visibility: hidden !important; }'; });
  await warte(80);
  const ohne = await aufnahme(seite);
  await weg.evaluate((e) => e.remove());
  const { width: b, height: h, channels: k } = mit.info;
  return { b, h, wert: (x, y) => Math.abs(mit.data[(y * b + x) * k] - ohne.data[(y * b + x) * k]), frei: (x, y) => !davor.some(([l, o, r, u]) => x >= l && x <= r && y >= o && y <= u) };
};
/** Steht genau ein Foto fertig eingeblendet dahinter, und welches? */
const dahinter = (wo) => { const l = [...document.querySelectorAll(`${wo} .wi-kulisse img`)]; return l.length === 1 && +getComputedStyle(l[0].parentElement).opacity > 0.99 && l[0].complete ? l[0].currentSrc : ''; };

export const kulisse = async ({ breite, hoehe, schaerfe: s = 1, funde }) => mitSeite({ breite, hoehe, schaerfe: s, fehler: funde.Browser }, async (seite) => {
  const melde = (x) => funde.Bild.push(`${breite} px${s > 1 ? ` bei ${s * 100} %` : ''} · ${x}`);
  const wartetAuf = (wo, soll) => seite.waitForFunction((w, s, f) => { const da = new Function(`return ${f}`)()(w); return da && (!s || da === s); }, { timeout: 4000, polling: 80 }, wo, soll, dahinter.toString()).then(() => true, () => false);
  let offen = '';
  for (const [pfad, wo, davor] of STELLEN) {
    if (pfad !== offen) { await oeffne(seite, pfad); await warte(700); offen = pfad; }
    const name = `${pfad}${wo}`;
    // Am Rechner beginnt der Abschnitt knapp unter dem Kopf, wie nach einem Sprung. Am Handy steht das Foto in der Mitte.
    await seite.evaluate((w, d) => { const s = document.querySelector(w).getBoundingClientRect(), e = document.querySelector(d ?? `${w} .wi-regelbild`).getBoundingClientRect(); window.scrollTo({ top: scrollY + (innerWidth >= 1024 ? s.top - 60 : e.top + e.height / 2 - innerHeight * 0.52), behavior: 'instant' }); }, wo, davor);
    await warte(900);
    // `currentSrc`: Am Handy lädt das Foto davor seine kleinere Fassung. Dahinter muss dieselbe liegen, sonst lüde es beide.
    const soll = davor && await seite.evaluate((d) => document.querySelector(d).currentSrc, davor);
    if (!await wartetAuf(wo, soll)) { melde(`${name}: Foto dahinter fehlt oder ist ein anderes`); continue; }
    // Die feine Trennlinie über dem Abschnitt gehört zum Abschnitt und muss frei bleiben.
    const verdeckt = await seite.evaluate((w) => { const a = document.querySelector(w), s = a.querySelector('.wi-kulisse-stand'); return a.clientTop > 0 && s.getBoundingClientRect().top + parseFloat(getComputedStyle(s, '::after').top) < a.getBoundingClientRect().top + a.clientTop - 0.01; }, wo);
    if (verdeckt) melde(`${name}: Foto dahinter verdeckt die Trennlinie über dem Abschnitt`);
    const flaeche = await seite.evaluate((w) => { const r = document.querySelector(`${w} .wi-kulisse`).getBoundingClientRect(); return { l: r.left, r: r.right, o: r.top, u: r.bottom }; }, wo);
    for (const k of Object.keys(flaeche)) flaeche[k] *= s;
    const d = await unterschied(seite, s);
    let zu = 0, alle = 0;
    for (let y = Math.max(0, Math.ceil(flaeche.o)); y < Math.min(d.h, flaeche.u); y += 4) for (let x = Math.max(0, Math.ceil(flaeche.l)); x < Math.min(d.b, flaeche.r); x += 4) if (d.frei(x, y)) { alle += 1; if (d.wert(x, y) >= 6) zu += 1; }
    if (process.env.WERTE) console.log(`${breite} ${name}: ${Math.round((zu / alle) * 100)} % der freien Fläche`);
    if (zu / alle < 0.1) melde(`${name}: Foto dahinter ist kaum zu sehen (${Math.round((zu / alle) * 100)} % der freien Fläche)`);
    // Ränder: oben und unten überall, links und rechts nur am Rechner (am Handy reicht das Foto wie auf der Startseite bis an die
    // Seitenkante). Oben und unten zählt die schlechteste der letzten Bildzeilen, sonst fällt eine einzelne Haarlinie nicht auf.
    const mittel = (punkte) => punkte.reduce((n, [x, y]) => n + d.wert(Math.round(x), Math.round(y)), 0) / punkte.length;
    const quer = (y) => { const frei = Array.from({ length: 120 }, (_, i) => [Math.round(d.b * (0.05 + (i / 120) * 0.9)), y]).filter(([x]) => d.frei(x, y)); return frei.length ? mittel(frei) : 0; };
    const hoch = (x) => mittel(Array.from({ length: 60 }, (_, i) => [x, (140 + (i / 60) * (d.h / s - 260)) * s]));
    const zeilen = (y) => (y > 130 * s && y < d.h - 100 * s ? Math.max(...[-4, -3, -2, -1, 0, 1].map((n) => quer(Math.floor(y) + n))) : 0);
    const kanten = { oben: zeilen(flaeche.o + 3), unten: zeilen(flaeche.u), ...(breite >= 1024 && { links: hoch(flaeche.l + 20 * s), rechts: hoch(flaeche.r - 24 * s) }) };
    for (const [ort, stufen] of Object.entries(kanten)) if (stufen > 1.5) melde(`${name}: Foto endet ${ort} mit einer Kante (${stufen.toFixed(1)} Stufen)`);
  }

  // Das Foto geht mit: am Rechner mit der Maus und zurück, sonst mit der Zeile in der Fenstermitte.
  await oeffne(seite, UEBERSICHT); await warte(900);
  const zeile = (s) => seite.evaluate((a) => { const e = document.querySelector(`#aufbereitung [data-artikel="${a}"]`); return { src: e.querySelector('img').currentSrc, mitte: scrollY + e.getBoundingClientRect().top + e.offsetHeight / 2 }; }, s);
  const ziel = await zeile('lackaufbereitung');
  await seite.evaluate((y) => window.scrollTo({ top: y - innerHeight * 0.5, behavior: 'instant' }), ziel.mitte);
  if (!await wartetAuf('#aufbereitung', ziel.src)) melde('Foto dahinter folgt der Zeile in der Fenstermitte nicht');
  if (breite >= 1024) {
    const andere = await zeile('innenaufbereitung');
    const ort = await seite.evaluate(() => { const r = document.querySelector('#aufbereitung [data-artikel="innenaufbereitung"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    await seite.mouse.move(ort.x, ort.y);
    if (!await wartetAuf('#aufbereitung', andere.src)) melde('Foto dahinter folgt der Maus nicht');
    await seite.mouse.move(20, ort.y);
    if (!await wartetAuf('#aufbereitung', ziel.src)) melde('Foto dahinter kehrt nicht zurück, wenn die Maus weg ist');
  }
  return STELLEN.length;
});
