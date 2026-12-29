/**
 * Wissensseiten im ausgelieferten HTML: erst der Inhalt, dann die App (Gegenstück im Browser: lib/erstaufbau.ts).
 *
 * WARUM EINE EIGENE REIHENFOLGE: Der Text steht fertig im HTML, die App wiegt 278 KB. Lädt alles zugleich, teilen sich das
 * große Foto, die App und die Fotos weiter unten die Leitung. Auf der Übersicht war das Foto am Telefon mit schwachem Netz
 * erst nach 3,9 s da, erlaubt sind 2,5 (SEO-GEO-STANDARDS.md 2.2). `fetchpriority` allein genügt nicht: Bei `modulepreload`
 * beachtet Chrome es nicht (gemessen 2026-12-29).
 *
 * OHNE JAVASCRIPT gilt nichts davon: Alle Texte und Fotos stehen mit ihren Adressen im HTML.
 */
import { transform } from 'esbuild';

/** Länger wartet der Text nicht auf die Schrift. Danach steht er in der Ersatzschrift da (`font-display: swap`). */
const SCHRIFT_MS = 300;
/** Länger wartet die App nicht auf das große Foto. */
const FOTO_MS = 2500;
/** Spätestens dann laden die übrigen Fotos auch ohne die App. */
const REST_MS = 8000;

/** Läuft beim Besucher als gewöhnliches Skript am Ende von <body>, deshalb ohne Module und ohne Hilfen von außen. */
function erstDerInhalt(haupt, vorladen, schriftMs, fotoMs, restMs) {
  const wurzel = document.getElementById('root');
  // Ein Knopf, der angetippt wird, bevor die App ihn bedienen kann. Sie holt den Tipp nach.
  addEventListener('click', (e) => { const knopf = e.target.closest?.('#root button'); if (knopf) window.__ccFrueh = knopf; }, true);
  // Ein Link auf einen Satz (`#:~:text=`) kann in einer geschlossenen Antwort landen (components/FaqListe.tsx). Der Browser findet ihn
  // und rollt hin, öffnen kann sie erst die App, wie nach einem frühen Tipp.
  if ('onbeforematch' in wurzel) {
    wurzel.querySelectorAll('.cc-faq-antwort[data-offen=false] > div').forEach((antwort) => antwort.setAttribute('hidden', 'until-found'));
    wurzel.addEventListener('beforematch', (e) => { window.__ccFrueh = e.target.closest('article')?.querySelector('button'); });
  }

  // 1. Der Text, gleich in der richtigen Schrift. Sie kommt meist wenige Millisekunden nach der Gestaltung. Ohne das kurze
  // Warten ordnete der Browser die Seite zweimal an, die Zeilen brächen sichtbar um, und Google zählte den Absatz nach der
  // Übernahme durch die App als neues, größeres Element (LCP 3,3 statt 1,8 s).
  let spaeter = [], ab = 0;
  const freigeben = () => spaeter.forEach((b) => { b.style.display = ''; });
  const beimScrollen = () => { if (Math.abs(scrollY - ab) > 4) { removeEventListener('scroll', beimScrollen); freigeben(); } };
  let steht = false;
  const text = () => {
    if (steht) return;
    steht = true;
    wurzel.style.display = '';
    if ('uebernommen' in document.documentElement.dataset) return; // Die App war schneller (alles im Zwischenspeicher).
    // Neu geladen oder zurück: gleich an die Stelle, an der man war (`wissenY`, components/wissen/grund/wege.ts). Sonst an den
    // Abschnitt aus der Adresse, den der Browser nicht findet, solange der Text verborgen ist. Bis 2026-12-29 stand man erst am
    // Anfang und wurde mit der App versetzt.
    const y = history.state?.wissenY;
    if (y !== undefined) scrollTo({ top: y, behavior: 'instant' });
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    ab = scrollY;
    // Fotos unter dem ersten Bildschirm und hinter der Seite (Fußzeile) warten, bis die App übernimmt, jemand scrollt oder
    // feststeht, dass sie nicht kommt. Ein Foto ohne Box lädt der Browser nicht, und sein Platz hängt am Rahmen darum.
    spaeter = [...wurzel.querySelectorAll('img[loading=lazy]')].filter((b) => b.closest('footer') || b.getBoundingClientRect().top > innerHeight);
    spaeter.forEach((b) => { b.style.display = 'none'; });
    addEventListener('scroll', beimScrollen, { passive: true });
    setTimeout(freigeben, restMs);
  };
  // Erst alles, was den Text wieder zeigt, dann ausblenden: Scheitert eine Zeile davor, bleibt er stehen.
  setTimeout(text, schriftMs);
  document.fonts?.load('1rem "Space Grotesk"').then(text, text);
  wurzel.style.display = 'none';

  // 2. Das große Foto. 3. Die App. 4. Die übrigen Fotos.
  let laedt = false;
  const app = () => {
    if (laedt) return;
    laedt = true;
    const dazu = (name, angaben) => document.head.append(Object.assign(document.createElement(name), { crossOrigin: '', ...angaben }));
    vorladen.forEach((href) => dazu('link', { rel: 'modulepreload', href }));
    dazu('script', { type: 'module', src: haupt, onerror: freigeben });
  };
  const foto = wurzel.querySelector('img[fetchpriority=high]');
  if (!foto || foto.complete) return app();
  foto.addEventListener('load', app);
  foto.addEventListener('error', app);
  setTimeout(app, fotoMs);
}

/** Läuft im Prerender in der fertigen Seite: Das Logo-Video wird zum Standbild, das Foto hinter dem Kopf nimmt die Datei des Fotos davor, die App wandert aus dem <head> ins Skript oben. */
export const HERAUSLOESEN = () => {
  document.querySelectorAll('#root video[poster]').forEach((video) => {
    const bild = document.createElement('img');
    bild.src = video.getAttribute('poster');
    bild.alt = '';
    bild.className = video.className;
    bild.setAttribute('aria-hidden', 'true');
    video.replaceWith(bild);
  });
  // Hinter dem Kopf liegt dasselbe Foto noch einmal groß und durchscheinend (components/wissen/grund/Kulisse.tsx). Es bekommt die
  // Fassungen des Fotos davor, sonst lüde das Telefon eine zweite Datei. `lazy`: Der Browser holt es nicht vor dem vorderen, das
  // Vorrang hat, sondern nimmt danach dessen Datei.
  const vorn = document.querySelector('#root img[fetchpriority=high]');
  const hinten = document.querySelector('#root .wi-kulisse img');
  if (!vorn || !hinten) throw new Error('Wissensseite ohne Foto im Kopf oder dahinter');
  const bild = vorn.closest('picture').cloneNode(true);
  const kopie = bild.querySelector('img');
  ['style', 'fetchpriority'].forEach((angabe) => kopie.removeAttribute(angabe));
  Object.assign(kopie, { alt: '', loading: 'lazy', className: hinten.className });
  hinten.replaceWith(bild);
  const nimm = (auswahl, feld) => [...document.head.querySelectorAll(auswahl)].map((e) => { e.remove(); return e.getAttribute(feld); });
  return { haupt: nimm('script[type="module"][src]', 'src'), vorladen: nimm('link[rel="modulepreload"]', 'href') };
};

export const startskript = async ({ haupt, vorladen }) => {
  if (haupt.length !== 1 || !vorladen.length) throw new Error(`Wissensseite: ${haupt.length} Hauptskripte und ${vorladen.length} Pakete im <head>, erwartet eines und mehrere`);
  const { code } = await transform(`(${erstDerInhalt})(${JSON.stringify(haupt[0])},${JSON.stringify(vorladen)},${SCHRIFT_MS},${FOTO_MS},${REST_MS})`, { minify: true, target: 'es2020' });
  return `<script data-inhalt-steht>${code.trim()}</script>`;
};
