/**
 * DER INHALT STEHT, BEVOR DIE APP DA IST (alle Seiten, seit 2026-12-29; nur die 404.html nicht).
 *
 * Jede Seite liegt fertig gezeichnet auf dem Server. Bis dahin leerte ein Skript sie sofort wieder, bis die App geladen war
 * (Flash-Guard, `scripts/prerender.mjs`). Am Telefon mit schwachem Netz blieb der Bildschirm dadurch 3,1 bis 4,4 s weiß. Jetzt
 * bleibt der Inhalt stehen, und React tauscht ihn mit seinem ersten Bild gegen denselben. Was bis dahin in welcher Reihenfolge
 * lädt: `scripts/lib/erst-der-inhalt.mjs`.
 *
 * STARTSEITE MIT VORHANG (erster Aufruf): Hinter dem Vorhang steht bis zur App nur das große Foto. Vom Rest hat niemand etwas
 * gesehen, also gibt es nichts zu übernehmen, und alles tritt auf wie immer (`uebernimm`).
 *
 * DAMIT MAN DEN TAUSCH NICHT SIEHT, gilt für dieses eine Zeichnen:
 *  - Was schon zu sehen war, beginnt im Endzustand statt einzublenden (`standSchon`). Weiter unten blendet alles ein wie immer.
 *    Für Eintritte per CSS trägt <html> ab dann `data-uebernommen` (Aussparung oben rechts, styles/aussparung.css).
 *  - Wer schon gescrollt hat, bleibt an seiner Stelle (`schonGescrollt`).
 *  - Tastaturfokus, eingetragener Text, gesetzte Haken und ein früher Tipp auf einen Knopf gehen an dasselbe Element der neuen
 *    Fassung.
 *  - Das Foto hinter der Seite geht genau so weiter, wie es dastand, auch mitten im Einblenden (`fotoStand`, `blendeWeiter`).
 *  - Die Seite bleibt so hoch, wie sie war, bis die neue Fassung sich vermessen hat (`uebernimm`).
 * Damit beide Fassungen gleich aussehen, zeichnet der Prerender die Seiten im selben Endzustand (`STANDBILD`).
 *
 * WARUM NICHT `hydrateRoot`: Der Prerender hält die Seite fest, NACHDEM sie sich aufgebaut hat, mit Messwerten und
 * Endzuständen. React verwürfe sie beim ersten Unterschied und zeichnete ohnehin neu.
 *
 * Kommt das Skript gar nicht an, bleibt die Seite lesbar, und ihre Links führen weiter. Geprüft von `npm run startseite`,
 * `npm run wissen` und `npm run seiten`.
 */
import { MotionGlobalConfig } from 'framer-motion';
import { ankerAusAdresse } from './seitenwechsel';

declare global {
  interface Window {
    /** Zuletzt angetippter Knopf, bevor die App da war, oder ein Link, den erst die App bedient. Setzt das Skript im ausgelieferten HTML. */
    __ccFrueh?: Element;
    /** Setzt der Prerender auf jeder Seite außer der 404.html (scripts/prerender.mjs). */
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
let foto = 0;
let blende: ((rahmen: HTMLElement) => void) | undefined;
let halt: HTMLElement | null = null;

/** Stand der Inhalt schon da? Mit `id` eines `Auftritt`: War genau dieser schon im Fenster oder darüber? */
export const standSchon = (id?: string): boolean => STANDBILD || (steht && (id === undefined || zuSehen.has(id)));
export const schonGescrollt = (): boolean => steht && gescrollt;
/** Wie weit das Foto hinter der Seite schon eingeblendet war, 0 bis 1. 0 auch, wenn es noch gar nicht geladen war (`PhotoBackdrop`). */
export const fotoStand = (): number => foto;
/**
 * War es gerade dabei, führt das Foto der App dieselbe Blende mit derselben Uhr fort. Ein bloßer Anfangswert genügt nicht: Bis die App
 * ihr erstes Bild gezeichnet hat, blendet das alte Foto weiter ein, und das neue fiele zurück (von 54 auf 23 Prozent, gemessen).
 */
export const blendeWeiter = (rahmen: HTMLElement | null) => { if (rahmen) blende?.(rahmen); };

/** Sucht in der neuen Fassung das Gegenstück: gleiches Element, gleiche Beschriftung, bei mehreren das ebensovielte. */
const gegenstueck = (wurzel: HTMLElement, alt: Element) => {
  const merkmal = (e: Element) => [(e.closest('label') ?? e).textContent, ...['aria-label', 'href', 'name'].map((a) => e.getAttribute(a))].join('|');
  const gesucht = merkmal(alt);
  const gleiche = () => [...wurzel.querySelectorAll<HTMLElement>(alt.tagName)].filter((e) => merkmal(e) === gesucht);
  const nr = gleiche().findIndex((e) => e === alt);
  return () => gleiche()[nr] as HTMLElement | undefined;
};

type Feld = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
/**
 * Was jemand schon eingetragen oder ausgewählt hat, und nur das: Manches Feld füllt die App selbst (gemerkte Haken im Wissensbereich).
 * React merkt sich den letzten Wert jedes Textfelds und übersieht, was ein Skript einfach hineinschreibt. Deshalb der Setter des
 * Prototyps, den React nicht beobachtet, und danach das Ereignis, auf das es hört.
 */
const uebertrage = (alt: Feld, neu: Feld | undefined) => {
  if (!neu) return;
  const melde = (art: string) => neu.dispatchEvent(new Event(art, { bubbles: true }));
  if (alt instanceof HTMLInputElement && neu instanceof HTMLInputElement) {
    if (alt.type === 'checkbox' || alt.type === 'radio') { if (alt.checked !== alt.defaultChecked && alt.checked !== neu.checked) neu.click(); return; }
    if (alt.type === 'file') { if (alt.files?.length) { neu.files = alt.files; melde('change'); } return; }
  }
  const auswahl = alt instanceof HTMLSelectElement;
  if (alt.value === (auswahl ? '' : alt.defaultValue) || alt.value === neu.value) return;
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(neu), 'value')!.set!.call(neu, alt.value);
  melde(auswahl ? 'change' : 'input');
};

/** Unmittelbar vor dem ersten Zeichnen, solange die ausgelieferte Fassung noch im Dokument steht. */
export const uebernimm = (wurzel: HTMLElement) => {
  if (!wurzel.childElementCount) return;
  // Hinter dem Vorhang stand nur das Foto (scripts/lib/erst-der-inhalt.mjs).
  if (document.documentElement.classList.contains('cc-preloading') && wurzel.querySelector('[data-hinter-vorhang]')) return;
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

  const bild = wurzel.querySelector<HTMLImageElement>('img[data-seitenfoto]');
  if (bild?.complete && bild.naturalWidth) {
    const rahmen = bild.closest('div')!;
    const [laeuft] = rahmen.getAnimations();
    foto = laeuft ? 1 : +getComputedStyle(rahmen).opacity;
    if (laeuft?.effect instanceof KeyframeEffect) {
      // Jetzt merken: Mit dem alten Foto verliert die Blende ihre Uhr. Hat sie noch nicht begonnen, beginnt auch die neue erst.
      const { effect, startTime } = laeuft, bilder = effect.getKeyframes() as Keyframe[], takt = effect.getTiming() as KeyframeAnimationOptions;
      blende = (neu) => { const a = neu.animate(bilder, takt); if (startTime !== null) a.startTime = startTime; };
    }
  }

  // Die Fußzeile vermisst sich erst nach dem ersten Zeichnen und ist bis dahin niedriger (Footer.tsx). Wer am Ende der Seite steht,
  // rückte dadurch um 166 px nach oben und bliebe dort. Gemessen bis zum Ende des Dokuments: Mit `min-height` fällt der Rand unter
  // der Fußzeile weg.
  halt = wurzel;
  halt.style.minHeight = `${document.documentElement.scrollHeight - window.scrollY - wurzel.getBoundingClientRect().top}px`;

  for (const feld of wurzel.querySelectorAll<Feld>('input,textarea,select')) { const neu = gegenstueck(wurzel, feld); nachholen.push(() => uebertrage(feld, neu() as Feld | undefined)); }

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
  foto = 0;
  blende = undefined;
  // Im nächsten Bild haben sich alle Teile vermessen.
  requestAnimationFrame(() => { if (halt) halt.style.minHeight = ''; halt = null; });
  // Erst wenn React mit diesem Durchgang fertig ist. Mittendrin setzte es jedes Feld nach seinem Ereignis zurück, und von mehreren
  // ausgefüllten Feldern bliebe nur das erste.
  queueMicrotask(() => offen.forEach((f) => f()));
};
