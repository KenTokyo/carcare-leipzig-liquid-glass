// Rundgang fuer `npm run bilder` (scripts/bilder-inventar.mjs): besucht jede Route in jeder
// Ansicht und liefert jede Bildverwendung mit ihrem Ort im DOM. Keine Auswertung hier — nur messen.
import puppeteer from 'puppeteer';

/**
 * Laeuft IM Browser (Puppeteer serialisiert die Funktion) — deshalb keine Bezuege nach aussen.
 *
 * Ort = Sektion (erste h1/h2) › Gruppe › Karte (h3). Eine Karte ist der erste Vorfahr mit
 * Ueberschrift, sofern darin genau EIN Titel steht; eine Gruppe die letzte Ueberschrift vor der
 * Karte, die nicht zur eigenen Kartenreihe gehoert (z. B. „Ausbildung im Betrieb“ auf /karriere).
 */
export function sammleImBrowser() {
  // Unsichtbare Trennhilfen (weiches Trennzeichen, Wortverbinder, Nullbreitenleerzeichen) gehoeren
  // nicht in Schluessel und Ortsangaben: Seit 5.25 (2026-09-27) haengt der blaue Punkt per Wortverbinder
  // am Kartentitel, und die Karriere-Titel tragen weiche Trennstellen. Ungefiltert aenderten sich damit
  // still 21 Schluessel in nummern.json, und „Karte „…““ im README waere per Textsuche nicht mehr zu finden.
  const text = (el) => (el?.textContent ?? '').replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ').trim();
  const alle = [...document.querySelectorAll('*')];
  const position = new Map(alle.map((el, i) => [el, i]));
  const ueberschriften = (el) => [...el.querySelectorAll('h1, h2, h3')];
  const zone = (el) => (el.closest('#cc-boot') ? 'boot' : el.closest('footer') ? 'fuss' : el.closest('header, nav') ? 'kopf' : 'inhalt');
  const karteVon = (el, sektion) => {
    for (let a = el.parentElement; a && a !== sektion && a !== document.body; a = a.parentElement) {
      const hs = ueberschriften(a);
      if (!hs.length) continue;
      return new Set(hs.map(text)).size === 1 && hs[0].tagName !== 'H1' ? { el: a, titel: text(hs[0]) } : null;
    }
    return null;
  };
  const gruppeVon = (karte, sektion) => {
    let reihe = karte.el.parentElement;
    while (reihe && reihe !== sektion && new Set(ueberschriften(reihe).map(text)).size < 2) reihe = reihe.parentElement;
    let gruppe = '';
    for (const h of sektion.querySelectorAll('h2, h3')) {
      if (reihe && reihe.contains(h)) continue;
      if (h.compareDocumentPosition(karte.el) & Node.DOCUMENT_POSITION_FOLLOWING) gruppe = text(h);
    }
    return gruppe;
  };
  // Tatsaechlich gewaehlte Quelle; bei noch nicht geladenem <picture> die passende <source>.
  const quelle = (img) => {
    if (img.currentSrc) return img.currentSrc;
    const bild = img.parentElement?.tagName === 'PICTURE' ? img.parentElement : null;
    for (const s of bild ? bild.querySelectorAll('source') : []) {
      if (!s.media || matchMedia(s.media).matches) return (s.getAttribute('srcset') || '').trim().split(/\s+/)[0];
    }
    return img.getAttribute('src');
  };
  // Hinter einer ganzen Seite liegt ein Video ueber seinem Standbild, einem <img> davor, statt es als `poster` zu tragen
  // (components/PhotoBackdrop.tsx, seit 2026-12-29). Es bleibt das Standbild dieses Videos und behaelt so seine Nummer.
  const videoUeber = (img) => {
    const danach = (img.closest('picture') ?? img).nextElementSibling;
    return danach?.tagName === 'VIDEO' && !danach.hasAttribute('poster');
  };
  const standbildUnter = (video) => {
    const davor = video.previousElementSibling;
    const img = davor?.tagName === 'PICTURE' ? davor.querySelector('img') : davor;
    return img?.tagName === 'IMG' ? quelle(img) : '';
  };
  const funde = [];
  const melde = (el, art, url, extra = {}) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const sektion = el.closest('section');
    const titel = sektion ? text(sektion.querySelector('h1, h2')) || sektion.getAttribute('aria-label') || sektion.id : '';
    // `data-bild-ort` (seit 2026-10-02) benennt den Platz ausdruecklich, wo keine Ueberschrift ihn traegt — etwa die
    // Porträts der Mitarbeiterstimmen. Derselbe Name wie im `data-bild-platzhalter` davor: So erkennt das Inventar,
    // dass das Foto den Platzhalter ersetzt, und die Nummer bleibt (scripts/bilder-inventar.mjs).
    const ort = el.closest('[data-bild-ort]')?.getAttribute('data-bild-ort');
    const karte = ort ? { el: el.closest('[data-bild-ort]'), titel: ort } : sektion ? karteVon(el, sektion) : null;
    const gruppe = ort ? '' : karte ? gruppeVon(karte, sektion) : '';
    funde.push({
      art, url, zone: zone(el), position: position.get(el),
      // Das Foto der Fusszeile zeigt sich erst, wenn das Seitenende naht (components/Footer.tsx). Der Rundgang scrollt nicht.
      sichtbar: r.width > 1 && r.height > 1 && cs.display !== 'none' && (cs.visibility !== 'hidden' || zone(el) === 'fuss'),
      sektion: sektion ? { id: sektion.id || '', titel, hero: !!sektion.querySelector('h1') } : null,
      karte: karte && karte.titel !== titel ? karte.titel : '',
      gruppe: gruppe !== titel ? gruppe : '',
      ...extra,
    });
  };
  for (const el of alle) {
    if (el.tagName === 'IMG') { const u = quelle(el); if (u) melde(el, videoUeber(el) ? 'standbild' : 'bild', u); }
    if (el.tagName === 'VIDEO') {
      const poster = el.getAttribute('poster');
      // `data-video-quelle`: BetriebsVideo setzt `src` erst in Sichtweite (seit 2026-10-05), der Rundgang scrollt nicht.
      const src = el.currentSrc || el.getAttribute('src') || el.querySelector('source[src]')?.getAttribute('src')
        || el.getAttribute('data-video-quelle');
      if (poster) melde(el, 'standbild', poster);
      if (src) melde(el, 'video', src, { standbild: poster || standbildUnter(el) });
    }
    for (const pseudo of [null, '::before', '::after']) {
      const bg = getComputedStyle(el, pseudo).backgroundImage;
      if (bg && bg !== 'none') for (const m of bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)) melde(el, 'bild', m[1]);
    }
    if (el.hasAttribute('data-bild-platzhalter')) melde(el, 'platzhalter', null, { label: el.getAttribute('data-bild-platzhalter') });
    // Videoplaetze ohne Material (BetriebsVideo, BereichsVideos): dieselbe Rolle, aber „Video fehlt“.
    if (el.hasAttribute('data-videoplatz')) {
      melde(el, 'platzhalter', null, {
        label: el.getAttribute('data-platzhalter-label') || el.getAttribute('data-videoplatz'),
        medium: 'video',
      });
    }
  }
  const kopf = [];
  for (const m of document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')) {
    kopf.push({ art: m.getAttribute('property') || m.getAttribute('name'), url: m.getAttribute('content') });
  }
  for (const l of document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')) kopf.push({ art: 'favicon', url: l.getAttribute('href') });
  const lauf = (o, typ) => {
    if (Array.isArray(o)) { o.forEach((x) => lauf(x, typ)); return; }
    if (!o || typeof o !== 'object') return;
    const t = o['@type'] ? [].concat(o['@type']).join('/') : typ;
    for (const [k, v] of Object.entries(o)) {
      const werte = [].concat(v).map((x) => (typeof x === 'string' ? x : x?.url)).filter((x) => typeof x === 'string');
      if ((k === 'image' || k === 'logo') && werte.length) werte.forEach((url) => kopf.push({ art: 'jsonld', feld: `${t}.${k}`, url }));
      else if (typeof v === 'object') lauf(v, t);
    }
  };
  for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
    try { lauf(JSON.parse(s.textContent), ''); } catch { /* ungueltiges JSON-LD meldet check-faq-html */ }
  }
  return { funde, kopf, h1: text(document.querySelector('h1')) };
}

/**
 * Besucht jede Route in jeder Ansicht. `--force-prefers-no-reduced-motion`, weil Headless
 * sonst reduzierte Bewegung meldet (Projektgedaechtnis) und die Seite anders rendert, als die
 * meisten Besucher sie sehen. Vier Browser zugleich (seit 2026-12-29), jeder mit einer Seite auf einmal.
 */
export async function rundgang({ basis, routen, ansichten, fortschritt = () => {} }) {
  // Reihenfolge der Routen vorab festlegen: Die Browser werden verschieden schnell fertig.
  const ergebnisse = Object.fromEntries(routen.map((route) => [route, {}]));
  const probleme = [];
  const offen = [...routen];
  const besuche = async () => {
    const browser = await puppeteer.launch({ headless: 'new', args: ['--force-prefers-no-reduced-motion'] });
    try {
      while (offen.length) await besucheRoute(browser, offen.shift());
    } finally {
      await browser.close();
    }
  };
  const besucheRoute = async (browser, route) => {
    for (const a of ansichten) {
      const seite = await browser.newPage();
      // Preloader ueberspringen: Er deckt die Seite ab. Sein Boot-Layer bleibt im DOM und wird mitgemessen.
      await seite.evaluateOnNewDocument(() => { try { sessionStorage.setItem('cc-preloader-v1', '1'); } catch { /* egal */ } });
      const klein = a.width < 768;
      await seite.setViewport({ width: a.width, height: a.height, deviceScaleFactor: 1, isMobile: klein, hasTouch: klein });
      await seite.goto(basis + route, { waitUntil: 'networkidle0', timeout: 60000 });
      await new Promise((r) => setTimeout(r, 800));
      const erg = await seite.evaluate(sammleImBrowser);
      if (!erg.h1) probleme.push(`${route} @${a.name}: keine h1 — Seite hat nicht gerendert (React-Absturz?)`);
      ergebnisse[route][a.name] = erg;
      await seite.close();
    }
    fortschritt(route);
  };
  await Promise.all(Array.from({ length: 4 }, besuche));
  return { ergebnisse, probleme };
}
