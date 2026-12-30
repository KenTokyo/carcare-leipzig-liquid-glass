// Misst den WCAG-Kontrast im AUSGELIEFERTEN HTML — nicht im Quelltext.
//
// WARUM ES DIESES SKRIPT GIBT: Am 2026-09-03 hat eine Messung gefunden, was drei
// Sichtpruefungen nicht gefunden haben — Text unter AA auf vier Leistungsseiten, weil
// ein Verlauf ueber die Viewportbreite lief. Auge und Quelltext reichen hier nicht.
//
// ⚠️ WAS DIESE PRUEFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST:
//  1. Sie misst nur SICHTBAREN Text im aufgenommenen Bereich. Was erst nach einer
//     Interaktion erscheint (Akkordeon, Dialog, Flyout), wird nicht gemessen.
//  2. Sie misst je Route nur die eingestellten Scrollpositionen, nicht die ganze Seite.
//     `--sektionen` (seit 2026-10-16) misst zusaetzlich den Kopf jeder Sektion mit `id` und in gepinnten
//     Strecken (hoeher als zwei Fenster) jede Fensterhoehe, also jeden Schritt der Ablaeufe. Anlass: Das mobile
//     Hintergrundfoto hinter „Leistungen“, „Autoaufbereitung“ und den Ablaeufen traf keine der vier festen Stellen
//     sicher. Auch damit gemessen: nur der Ruhezustand, also das Foto der ERSTEN Karte bzw. des jeweiligen Schritts.
//  3. Sie prueft Text gegen Hintergrund. Nicht-Text-Kontrast (Rahmen, Icons,
//     Fokusringe — WCAG 1.4.11) bleibt aussen vor.
//  4. Sie erkennt Ueberdeckung nur durch FIXIERTE Leisten mit eigener Flaeche. Ein
//     absolut gesetztes Panel ueber Text faellt weiter durch.
//  5. Sie nimmt inaktive Bedienelemente aus (WCAG 1.4.3 tut das ausdruecklich). Ein
//     Knopf, der faelschlich als `disabled` markiert ist, wird damit nie geprueft.
//  6. `text-shadow` und `drop-shadow` verbessern die Lesbarkeit real, kommen in der
//     Kontrastformel aber nicht vor. Wo damit gearbeitet wird, misst sie ZU STRENG.
//  7. (seit 2026-09-28) Faellt eine Stelle nur in der ERSTEN Messung einer Position durch und
//     besteht sie eine Sekunde spaeter, gilt sie als Einblendung und wird nicht gemeldet (Falle 9).
//     Dauerhaft animierter Text kann dabei in einem guenstigen Moment gemessen werden — dieselbe
//     Schwaeche hatte schon die einzelne Messung.
//
// DIE SECHS FALLEN, in die der erste Aufbau getappt ist (Spezifikation:
// docs/paket-c-serviceseiten/tasks/2026-09-03-paket-c-tasks.md, Abschnitt 7.2):
//  1. NICHT an gerenderten Textpixeln messen — Kantenglaettung erzeugt teildeckende
//     Pixel mit beliebig schlechtem Kontrast. Erkennungszeichen: ueberall gleiche Werte.
//  2. ZWEI Aufnahmen derselben Stelle, mit und ohne Text. Die Textfarbe rechnerisch
//     voll deckend ueber den gemessenen Hintergrund legen.
//  3. Halbtransparente Textfarben mitrechnen — `gray-300..700` tragen hier Alphas.
//  4. Nur HINTER DEN GLYPHEN messen, nicht ueber den ganzen Zeilenkasten.
//  5. Nur messen, was auch gemalt wird — `checkVisibility` plus Trefferprobe.
//  6. Sample-Rechteck auf die Leinwand begrenzen, sonst transparentes Schwarz.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIST_ORDNER } from './lib/dist-ordner.mjs';
import puppeteer from 'puppeteer';
import sharp from 'sharp';
import { getRoutes } from './routes.mjs';
import { startePreview, HALTE_SCROLL } from './lib/preview-server.mjs';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BREITEN = [
  { name: 'desktop', breite: 1440, hoehe: 900 },
  { name: 'mobil', breite: 390, hoehe: 844 },
];
const AA_NORMAL = 4.5;
const AA_GROSS = 3.0;
/** Anteil der Seitenhoehe je Aufnahme. Mehr Stellen = laenger, aber vollstaendiger. */
const POSITIONEN = [0, 0.25, 0.5, 0.75];
/** Wartezeit vor der zweiten Messung einer Position mit Befund (Falle 9). */
const NACHMESSEN_MS = 1000;

const args = process.argv.slice(2);
const nurRoute = args.find((a) => a.startsWith('/'));
const strikt = args.includes('--strikt');
const sektionen = args.includes('--sektionen');
/**
 * `--fenster=375x548,375x629` misst STATT der zwei Standardfenster diese (seit 2026-10-17). Anlass R29: Unter 640 px
 * Hoehe steht der Hero anders (styles/hero.css), und 390 × 844 erreicht diesen Zustand nie.
 */
const fensterArg = args.find((a) => a.startsWith('--fenster='));
const FENSTER = fensterArg
  ? fensterArg.slice('--fenster='.length).split(',').map((f) => {
    const [breite, hoehe] = f.split('x').map(Number);
    return { name: f, breite, hoehe };
  })
  : BREITEN;
/** Abstand des Sektionskopfs vom Fensterrand bei `--sektionen`: unter der schwebenden Navigation (rund 90 px). */
const KOPF_ABSTAND = 100;

// ------------------------------------------------ Farbrechnung ---------------
const kanal = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const leuchtdichte = ([r, g, b]) => 0.2126 * kanal(r) + 0.7152 * kanal(g) + 0.0722 * kanal(b);
const verhaeltnis = (a, b) => {
  const la = leuchtdichte(a), lb = leuchtdichte(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
/** Falle 3: halbtransparente Schrift rechnerisch auf den Hintergrund legen. */
const ueberlagern = (vorne, alpha, hinten) =>
  vorne.map((v, i) => Math.round(v * alpha + hinten[i] * (1 - alpha)));

const schwelleFuer = (px, gewicht) =>
  px >= 24 || (px >= 18.66 && Number(gewicht) >= 700) ? AA_GROSS : AA_NORMAL;

// ------------------------------------------------ Textstellen einsammeln -----
const SAMMLE = `(() => {
  const raus = [];

  /* Falle 7 (2026-09-07): FIXIERTE LEISTEN MALEN UEBER TEXT, SIND FUER DIE
     TREFFERPROBE ABER UNSICHTBAR. Die mobile Aktionsleiste (fixed bottom-0, z 40)
     traegt pointer-events: none — elementFromPoint liefert deshalb den Text darunter,
     obwohl der Verlauf der Leiste darueber liegt. Gemessen wurde dann Text gegen
     Leistenfarbe: rgb(72 94 122) statt Weiss, 2.09:1 statt einwandfrei. Fuenf der
     siebzehn Befunde vom 2026-09-06 waren dieses Artefakt.

     NUR Elemente mit EIGENER FLAECHE zaehlen (Hintergrundfarbe oder -bild). Sonst
     wuerden der dekorative Rahmen (solidroad-shell-frame-container, z 50) und die
     Analyse-Ebene (z 2147483647) — beide bildschirmfuellend und voellig durchsichtig —
     jede einzelne Textstelle verschlucken. Der Foto-Hintergrund liegt auf z -10 und
     faellt durch die z-Bedingung ohnehin heraus. */
  const DECKER = [];
  for (const kandidat of document.querySelectorAll('*')) {
    const ks = getComputedStyle(kandidat);
    if (ks.position !== 'fixed') continue;
    const z = parseInt(ks.zIndex, 10);
    if (!Number.isFinite(z) || z < 1) continue;
    if (!kandidat.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue;
    for (const teil of [kandidat, ...kandidat.querySelectorAll('*')]) {
      const ts = getComputedStyle(teil);
      const malt = ts.backgroundImage !== 'none'
        || !(ts.backgroundColor === 'rgba(0, 0, 0, 0)' || ts.backgroundColor === 'transparent');
      if (!malt) continue;
      const tr = teil.getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) DECKER.push({ wurzel: kandidat, r: tr });
    }
  }
  const ueberdeckt = (el, r) => DECKER.some((d) =>
    !d.wurzel.contains(el) &&
    r.left < d.r.right && r.right > d.r.left && r.top < d.r.bottom && r.bottom > d.r.top);
  const gehe = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let k = 0;
  while (gehe.nextNode()) {
    const knoten = gehe.currentNode;
    const text = knoten.nodeValue.trim();
    if (text.length < 3) continue;
    const el = knoten.parentElement;
    if (!el || ['SCRIPT','STYLE','NOSCRIPT','TEMPLATE'].includes(el.tagName)) continue;

    // Falle 5a: Blenden am Vorfahren (display/visibility/opacity 0).
    if (!el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) continue;

    /* WCAG 1.4.3 nimmt Text INAKTIVER Bedienelemente ausdruecklich vom Kontrastgebot
       aus. Der Absendeknopf der Formulare ist gesperrt, solange die Zugangsdaten
       fehlen (Backlog R10), und traegt dabei opacity-50 — darunter scheint das Foto
       durch. Vier der siebzehn Befunde vom 2026-09-06 waren genau das. Sobald R10
       erledigt ist, ist der Knopf aktiv, deckend und wird wieder mitgemessen. */
    if (el.closest('button:disabled, [aria-disabled="true"], fieldset:disabled')) continue;

    const cs = getComputedStyle(el);
    const bereich = document.createRange();
    bereich.selectNodeContents(knoten);
    for (const r of bereich.getClientRects()) {
      if (r.width < 6 || r.height < 6) continue;
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;

      // Falle 5b: Trefferprobe — liegt an dieser Stelle wirklich unser Element oben?
      const mx = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 2);
      const my = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 2);
      const oben = document.elementFromPoint(mx, my);
      if (!oben || !(oben === el || el.contains(oben) || oben.contains(el))) continue;

      // Falle 7: von einer fixierten Leiste ueberdeckt.
      if (ueberdeckt(el, r)) continue;

      raus.push({
        id: 'k' + (k++),
        text: text.slice(0, 60),
        rect: { x: r.left, y: r.top, w: r.width, h: r.height },
        farbe: cs.color,
        px: parseFloat(cs.fontSize),
        gewicht: cs.fontWeight,
      });
    }
  }
  return raus;
})()`;

/** Falle 2: Text unsichtbar machen, Hintergrund bleibt stehen. */
const TEXT_AUS = `
  #cc-kontrast-aus * { color: transparent !important; -webkit-text-fill-color: transparent !important;
                       text-shadow: none !important; }
`;

const rgbLesen = (s) => {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return { rgb: [0, 0, 0], alpha: 1 };
  const t = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
  return { rgb: [t[0], t[1], t[2]], alpha: t.length > 3 ? t[3] : 1 };
};

// ------------------------------------------------ Hauptlauf ------------------
if (!fs.existsSync(path.join(wurzel, DIST_ORDNER, 'index.html'))) {
  console.error('[kontrast] dist/ fehlt — bitte zuerst `npm run build`.');
  process.exit(1);
}

/**
 * Misst alle Textstellen im aktuellen Bildausschnitt und gibt je Stelle das Ergebnis zurueck.
 * Herausgeloest am 2026-09-28, damit eine Position ein zweites Mal gemessen werden kann (Falle 9).
 */
async function messePosition(seite) {
  /* Falle 8 (2026-09-24): EINMALIGE CSS-ANIMATIONEN laufen zwischen den beiden Aufnahmen
     weiter. Anlass war der Lichtstreif ueber „Schaden melden" oben rechts (1 s nach dem
     Laden, 1,1 s lang; seit 2026-09-25 entfernt): Er stand in der einen Aufnahme links, in
     der anderen rechts, und die Differenz haette bewegtes Licht als Glyphen gezaehlt. Die
     Regel bleibt fuer jede einmalige Animation. Gemessen wird der Ruhezustand: zeitgetriebene,
     endliche CSS-Animationen ans Ende setzen. NICHT angefasst: endlose (Laufbaender),
     scrollgetriebene (`scrollverlauf.css`, `animation-timeline: scroll()` — `finish()`
     spraenge dort ans Scrollende) und Framers WAAPI-Animationen (keine `CSSAnimation`). */
  await seite.evaluate(() => {
    for (const a of document.getAnimations()) {
      if (!(a instanceof CSSAnimation) || a.timeline !== document.timeline) continue;
      if (a.effect?.getComputedTiming().iterations === Infinity) continue;
      a.finish();
    }
  });

  const stellen = await seite.evaluate(SAMMLE);
  if (!stellen.length) return [];

  const mitText = await seite.screenshot({ type: 'png' });
  await seite.evaluate((css) => {
    const s = document.createElement('style');
    s.id = 'cc-kontrast-style';
    s.textContent = css.replace('#cc-kontrast-aus', 'html');
    document.head.appendChild(s);
  }, TEXT_AUS);
  await new Promise((r) => setTimeout(r, 220));
  const ohneText = await seite.screenshot({ type: 'png' });
  await seite.evaluate(() => document.getElementById('cc-kontrast-style')?.remove());

  const ergebnisse = [];
  const A = await sharp(mitText).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const B = await sharp(ohneText).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = A.info.width, H = A.info.height;

  for (const s of stellen) {
    // Falle 6: Rechteck auf die Leinwand begrenzen.
    const x0 = Math.max(0, Math.floor(s.rect.x));
    const y0 = Math.max(0, Math.floor(s.rect.y));
    const x1 = Math.min(W, Math.ceil(s.rect.x + s.rect.w));
    const y1 = Math.min(H, Math.ceil(s.rect.y + s.rect.h));
    if (x1 - x0 < 3 || y1 - y0 < 3) continue;

    // Falle 1 + 4: Glyphenmaske aus der Differenz beider Aufnahmen.
    // Nur klar abweichende Pixel zaehlen — Kantenglaettung faellt raus.
    let sr = 0, sg = 0, sb = 0, n = 0;
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const i = (y * W + x) * 4;
        const d = Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i+1] - B.data[i+1]) + Math.abs(A.data[i+2] - B.data[i+2]);
        if (d < 60) continue;               // kein Glyphenpixel
        sr += B.data[i]; sg += B.data[i+1]; sb += B.data[i+2]; n++;
      }
    }
    if (n < 4) continue;                     // zu wenig Glyphenflaeche
    const hintergrund = [Math.round(sr/n), Math.round(sg/n), Math.round(sb/n)];

    const { rgb, alpha } = rgbLesen(s.farbe);
    const wirksam = alpha < 1 ? ueberlagern(rgb, alpha, hintergrund) : rgb;
    const wert = verhaeltnis(wirksam, hintergrund);
    const soll = schwelleFuer(s.px, s.gewicht);
    ergebnisse.push({ wert, soll, px: s.px, gewicht: s.gewicht, text: s.text, farbe: s.farbe, hintergrund });
  }
  return ergebnisse;
}

const routen = (nurRoute ? [nurRoute] : getRoutes().map((r) => r.path ?? r)).filter(Boolean);
const { basis, stopp } = await startePreview();
/*
 * BEWUSST OHNE `--force-prefers-no-reduced-motion`, anders als `shots.mjs` und
 * `check-navigation.mjs`.
 *
 * Headless Chrome meldet `prefers-reduced-motion: reduce` von sich aus (gemessen am
 * 2026-09-07). Diese Pruefung misst dadurch die REDUZIERTE Fassung — auf `/ueber-uns`
 * also das Standbild statt des laufenden Videos. Das ist hier ein VORTEIL: Ein
 * bewegter Hintergrund liefert je Einzelbild einen anderen Messwert, und ein
 * Build-Waechter, der bei jedem Lauf etwas anderes sagt, ist wertlos.
 *
 * ⚠️ Der Preis: Die bewegte Fassung wird NICHT geprueft. Wer ein Video hinterlegt,
 * dessen helle Stellen vom Standbild abweichen, faellt hier nicht auf. Deshalb ist
 * `--strikt` im Build bis auf Weiteres nicht gesetzt.
 */
const browser = await puppeteer.launch({ headless: 'new' });
const befunde = [];
let gemessen = 0;
let nachgemessen = 0;

try {
  for (const route of routen) {
    for (const b of FENSTER) {
      const seite = await browser.newPage();
      await seite.setViewport({ width: b.breite, height: b.hoehe, deviceScaleFactor: 1 });
      await seite.evaluateOnNewDocument('window.__CC_NO_PRELOADER__ = true;');
      await seite.evaluateOnNewDocument(HALTE_SCROLL);
      await seite.goto(basis + route, { waitUntil: 'networkidle0', timeout: 45000 });
      await new Promise((r) => setTimeout(r, 700));

      const hoehe = await seite.evaluate('document.body.scrollHeight');
      const stellenY = POSITIONEN.map((anteil) => Math.round(Math.max(0, Math.min(hoehe - b.hoehe, hoehe * anteil))));
      if (sektionen) {
        const extra = await seite.evaluate(
          (vh, abstand) =>
            [...document.querySelectorAll('main section[id]')].flatMap((s) => {
              const oben = s.getBoundingClientRect().top + window.scrollY;
              // Gepinnte Strecke (z. B. 5 × 100svh): jede Fensterhoehe einmal, sonst nur der Kopf.
              const schritte = s.offsetHeight > 2 * vh ? Math.floor(s.offsetHeight / vh) : 1;
              return Array.from({ length: schritte }, (_, i) => Math.round(oben + i * vh - (i === 0 ? abstand : 0)));
            }),
          b.hoehe,
          KOPF_ABSTAND
        );
        stellenY.push(...extra.map((y) => Math.max(0, Math.min(hoehe - b.hoehe, y))));
      }
      for (const y of [...new Set(stellenY)]) {
        await seite.evaluate((yy) => { window.scrollTo(0, yy); window.__ccHalte(yy); }, y);
        await new Promise((r) => setTimeout(r, 550));
        let ergebnisse = await messePosition(seite);
        /* Falle 9 (2026-09-28): EINBLENDUNGEN laufen beim Messen noch. Framers `whileInView` blendet
           Karten gestaffelt ein (0,4 s + 0,05 s je Karte); die WAAPI-Animationen setzt Falle 8 bewusst
           nicht ans Ende. Nach 550 ms waren die letzten von sechs Preiskacheln noch halb durchsichtig:
           Die schwarze Preisplakette wurde als Grau gemessen, weiße Schrift darauf mit 1,99:1 gemeldet —
           sieben Fehlalarme am 2026-09-28. Deshalb: Faellt an einer Position etwas durch, wird dieselbe
           Position nach NACHMESSEN_MS noch einmal gemessen, und es zaehlt nur die zweite Messung.
           Ein echter Mangel faellt auch dann durch; eine Einblendung ist bis dahin fertig. */
        if (ergebnisse.some((e) => e.wert + 0.01 < e.soll)) {
          await new Promise((r) => setTimeout(r, NACHMESSEN_MS));
          ergebnisse = await messePosition(seite);
          nachgemessen++;
        }
        gemessen += ergebnisse.length;
        for (const e of ergebnisse) {
          if (e.wert + 0.01 < e.soll) befunde.push({ route, breite: b.name, y, ...e });
        }
      }
      await seite.close();
    }
    process.stdout.write('.');
  }
} finally {
  await browser.close();
  stopp();
}

console.log(`\n[kontrast] ${gemessen} Textstellen gemessen auf ${routen.length} Routen, ${FENSTER.length} Fenster, ${POSITIONEN.length} Positionen${sektionen ? ' plus Sektionskoepfe und Ablaufschritte' : ''}`
  + (nachgemessen ? ` (${nachgemessen} Position(en) nach ${NACHMESSEN_MS} ms nachgemessen, Falle 9).` : '.'));

if (!befunde.length) {
  console.log('[kontrast] ok: kein Text unter WCAG AA.');
  process.exit(0);
}

befunde.sort((a, b) => a.wert - b.wert);
console.log(`\n[kontrast] ${befunde.length} Stelle(n) unter AA, schlechteste zuerst:\n`);
for (const f of befunde.slice(0, 40)) {
  const bg = `rgb(${f.hintergrund.join(' ')})`;
  console.log(`  ${f.wert.toFixed(2)}:1  (soll ${f.soll})  ${f.route} · ${f.breite} · y=${f.y}`);
  console.log(`      ${f.px}px/${f.gewicht}  ${f.farbe} auf ${bg}`);
  console.log(`      „${f.text}"`);
}
if (befunde.length > 40) console.log(`  … und ${befunde.length - 40} weitere.`);
process.exit(strikt ? 1 : 0);
