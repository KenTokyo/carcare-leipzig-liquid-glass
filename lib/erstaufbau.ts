/**
 * DER INHALT STEHT, BEVOR DIE APP DA IST (Wissensbereich, seit 2026-12-29).
 *
 * Jede Seite liegt fertig gezeichnet auf dem Server. Auf den übrigen Seiten leert ein Skript sie sofort wieder, bis die App
 * geladen ist (Flash-Guard, `scripts/prerender.mjs`). Am Telefon mit schwachem Netz blieb der Bildschirm dadurch 3,7 bis
 * 3,9 s weiß. Im Wissensbereich bleibt der Inhalt stehen, und React tauscht ihn mit seinem ersten Bild gegen denselben.
 * Was bis dahin in welcher Reihenfolge lädt: `scripts/lib/erst-der-inhalt.mjs`.
 *
 * DAMIT MAN DEN TAUSCH NICHT SIEHT, gilt für dieses eine Zeichnen:
 *  - Was schon zu sehen war, beginnt im Endzustand statt einzublenden (`standSchon`). Weiter unten blendet alles ein wie immer.
 *    Für Eintritte per CSS trägt <html> ab dann `data-uebernommen` (Aussparung oben rechts, styles/aussparung.css).
 *  - Wer schon gescrollt hat, bleibt an seiner Stelle (`schonGescrollt`).
 *  - Tastaturfokus, gesetzte Haken und ein früher Tipp auf einen Knopf gehen an dasselbe Element der neuen Fassung.
 * Damit beide Fassungen gleich aussehen, zeichnet der Prerender diese Seiten im selben Endzustand (`STANDBILD`).
 *
 * WARUM NICHT `hydrateRoot`: Der Prerender hält die Seite fest, NACHDEM sie sich aufgebaut hat, mit Messwerten und
 * Endzuständen. React verwürfe sie beim ersten Unterschied und zeichnete ohnehin neu.
 *
 * Kommt das Skript gar nicht an, bleibt der Artikel lesbar, und seine Links führen weiter. Geprüft von `npm run wissen`.
 */
import { MotionGlobalConfig } from 'framer-motion';
import { ankerAusAdresse } from './seitenwechsel';

declare global {
  interface Window {
    /** Zuletzt angetippter Knopf, bevor die App da war. Setzt das Skript im ausgelieferten HTML. */
    __ccFrueh?: Element;
    /** Setzt der Prerender auf Wissensseiten (scripts/prerender.mjs). */
    __CC_STANDBILD__?: boolean;
  }
}

/** Läuft im Prerender: Alles steht sofort im Endzustand, und kein Werkzeug führt sich vor. */
export const STANDBILD = window.__CC_STANDBILD__ === true;
if (STANDBILD) MotionGlobalConfig.skipAnimations = true;

let steht = false;
let gescrollt = false;
let nachholen: (() => void)[] = [];
const zuSehen = new Set<string>();

/** Stand der Inhalt schon da? Mit `id` eines `Auftritt`: War genau dieser schon im Fenster oder darüber? */
export const standSchon = (id?: string): boolean => STANDBILD || (steht && (id === undefined || zuSehen.has(id)));
export const schonGescrollt = (): boolean => steht && gescrollt;

/** Sucht in der neuen Fassung das Gegenstück: gleiches Element, gleiche Beschriftung, bei mehreren das ebensovielte. */
const gegenstueck = (wurzel: HTMLElement, alt: Element) => {
  const merkmal = (e: Element) => [(e.closest('label') ?? e).textContent, e.getAttribute('aria-label'), e.getAttribute('href')].join('|');
  const gesucht = merkmal(alt);
  const gleiche = () => [...wurzel.querySelectorAll<HTMLElement>(alt.tagName)].filter((e) => merkmal(e) === gesucht);
  const nr = gleiche().findIndex((e) => e === alt);
  return () => gleiche()[nr] as HTMLElement | undefined;
};

/** Unmittelbar vor dem ersten Zeichnen, solange die ausgelieferte Fassung noch im Dokument steht. */
export const uebernimm = (wurzel: HTMLElement) => {
  if (!wurzel.childElementCount) return;
  steht = true;
  document.documentElement.dataset.uebernommen = '';
  wurzel.style.display = ''; // Wartete der Text noch auf die Schrift, gäbe es unten nichts zu messen.
  for (const el of wurzel.querySelectorAll<HTMLElement>('[data-auftritt]')) {
    if (el.getBoundingClientRect().top < window.innerHeight) zuSehen.add(el.dataset.auftritt!);
  }

  // Steht die Seite dort, wohin die App sie gleich selbst stellte (gemerkte Stelle, Abschnitt aus der Adresse, sonst oben)? Wenn
  // nicht, hat jemand gescrollt, oder ein Link von Google oder einer KI führte auf einen Satz (`#:~:text=`). Dann bleibt sie so.
  const anker = document.getElementById(ankerAusAdresse());
  const ziel = (window.history.state as { wissenY?: number } | null)?.wissenY
    ?? (anker ? window.scrollY + anker.getBoundingClientRect().top - parseFloat(getComputedStyle(anker).scrollMarginTop) : 0);
  const ende = document.documentElement.scrollHeight - window.innerHeight;
  gescrollt = Math.abs(window.scrollY - Math.max(0, Math.min(ende, ziel))) > 4;

  for (const haken of wurzel.querySelectorAll('input[type=checkbox]:checked')) { const neu = gegenstueck(wurzel, haken); nachholen.push(() => neu()?.click()); }

  const fokus = document.activeElement;
  if (fokus && wurzel.contains(fokus)) { const neu = gegenstueck(wurzel, fokus); nachholen.push(() => neu()?.focus({ preventScroll: true })); }
  const knopf = window.__ccFrueh;
  if (knopf && wurzel.contains(knopf)) { const neu = gegenstueck(wurzel, knopf); nachholen.push(() => neu()?.click()); }
};

/** Einmal nach dem ersten Zeichnen, wenn alles eingehängt ist (`App.tsx`). Danach verhält sich die Seite wie jede andere. */
export const uebernommen = () => {
  const offen = nachholen;
  nachholen = [];
  steht = false;
  offen.forEach((f) => f());
};
