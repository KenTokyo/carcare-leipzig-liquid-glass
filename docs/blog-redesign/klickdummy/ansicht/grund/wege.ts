// Welche Ansicht offen ist und wie gewechselt wird. Beim Öffnen wächst das Foto der Zeile in den Artikelkopf, beim
// Zurückgehen schrumpft es wieder hinein (View Transitions; Browser ohne sie wechseln ohne Übergang).
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { getLenis } from '../../../../../hooks/useSmoothScroll';
import { ort, verlauf } from './ort';

export interface Lage { slug: string | null }
let lage: Lage = { slug: null };
let stelleUebersicht = 0;
const hoerer = new Set<() => void>();
const anmelden = (f: () => void) => { hoerer.add(f); return () => { hoerer.delete(f); }; };
export const useLage = () => useSyncExternalStore(anmelden, () => lage);
export const lageJetzt = () => lage;

const setzen = (neu: Lage) => {
  lage = neu;
  verlauf.pushState(null, '', neu.slug ? `/wissen/${neu.slug}` : '/wissen');
  document.querySelector('base')?.setAttribute('href', ort.href);
  hoerer.forEach((f) => f());
};

export const springe = (y: number) => {
  const lenis = getLenis();
  lenis?.resize();
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo({ top: y, behavior: 'instant' });
};

/** Abstand, den ein Ziel zum oberen Rand hält: unter dem Kopfreiter, am Handy zusätzlich unter der Ortszeile. */
export const ABSTAND = () => (window.innerWidth >= 1024 ? 132 : window.innerWidth >= 768 ? 170 : 146);
/** Gesprungen wird auf die Überschrift, nicht auf den Weißraum davor. Dunkle Flächen und der Schluss stehen mit ihrer Oberkante. */
export const stelleVon = (id: string) => {
  // Ganz unten steht am Handy keine Ortszeile mehr. Näher am Kopf ragt auch nichts vom Abschnitt davor daneben herein.
  const luft = ABSTAND() - (window.innerWidth < 1024 && ['schluss', 'fuss'].includes(id) ? 52 : 0);
  if (id === 'fuss') {
    // Am Rechner liegt die Fußzeile fest unter der Seite und ist erst ganz unten frei, am Handy steht sie im Fluss.
    const fuss = document.querySelector<HTMLElement>('footer');
    if (!fuss || getComputedStyle(fuss).position === 'fixed') return document.documentElement.scrollHeight - window.innerHeight;
    return fuss.getBoundingClientRect().top + window.scrollY - luft;
  }
  const ziel = document.getElementById(id);
  if (!ziel || id === 'start') return 0;
  const flaeche = id === 'schluss' || ziel.classList.contains('wi-dunkel');
  const kante = flaeche ? ziel : ziel.querySelector<HTMLElement>('h1, h2') ?? ziel;
  // Über offsetTop, denn eine Überschrift, die gleich einblendet, steht noch 26 px tiefer als am Ende.
  let oben = 0;
  for (let e: HTMLElement | null = kante; e; e = e.offsetParent as HTMLElement | null) oben += e.offsetTop;
  return Math.max(0, oben - luft - (flaeche ? 0 : window.innerWidth >= 1024 ? 12 : 16));
};
export const gleiteZu = (id: string) => {
  const y = stelleVon(id);
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(y, { force: true, duration: Math.min(1.5, 0.7 + Math.abs(y - window.scrollY) / 5000) });
  else window.scrollTo({ top: y, behavior: 'smooth' });
};

const FOTO = 'artikelfoto';
const imBild = (el: Element | null) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 40 && r.top < window.innerHeight - 20;
};
/** Den Fotonamen trägt immer nur ein Element, auch wenn ein schneller zweiter Klick den ersten Wechsel ablöst. */
let traeger: HTMLElement | null = null;
const benenne = (el: HTMLElement | null) => {
  if (traeger) traeger.style.viewTransitionName = 'none';
  traeger = el && imBild(el) ? el : null;
  if (traeger) traeger.style.viewTransitionName = FOTO;
};
interface Uebergang { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void }
let laufend: Uebergang | null = null;

interface Ziel { slug: string | null; anker?: string; foto?: HTMLElement | null; sofort?: boolean }

export const gehe = ({ slug, anker, foto = null, sofort = false }: Ziel) => {
  const von = lage.slug;
  if (von === slug) {
    if (sofort) springe(anker ? stelleVon(anker) : 0);
    else if (anker) gleiteZu(anker);
    else { const l = getLenis(); if (l) l.scrollTo(0, { force: true }); else window.scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  if (!von) stelleUebersicht = window.scrollY;
  const zurueck = !slug;
  const aendern = () => {
    flushSync(() => setzen({ slug }));
    springe(anker ? stelleVon(anker) : zurueck ? stelleUebersicht : 0);
  };
  const dok = document as Document & { startViewTransition?: (f: () => void) => Uebergang };
  if (sofort || !dok.startViewTransition) { aendern(); return; }

  const kopf = () => document.querySelector<HTMLElement>('[data-kopffoto]');
  const wurzel = document.documentElement;
  wurzel.dataset.wechsel = zurueck ? 'zurueck' : 'vor';
  benenne(zurueck ? kopf() : foto);
  const uebergang = dok.startViewTransition(() => {
    benenne(null);
    aendern();
    benenne(zurueck ? document.querySelector<HTMLElement>(`[data-foto="${von}"]`) : kopf());
  });
  laufend = uebergang;
  uebergang.ready.catch(() => { /* abgelöst oder vorgezogen: Die Seite steht trotzdem richtig */ });
  // Solange die Bilder laufen, landet jeder Klick beim Browser statt auf dem Knopf darunter. Dann steht die Seite sofort und der Klick zählt.
  const vorziehen = (e: MouseEvent) => {
    if (e.target !== wurzel) return;
    uebergang.skipTransition();
    uebergang.finished.then(() => document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('a, button, label')?.click());
  };
  window.addEventListener('click', vorziehen);
  uebergang.finished.finally(() => {
    window.removeEventListener('click', vorziehen);
    if (laufend !== uebergang) return; // der nächste Wechsel läuft schon und räumt selbst auf
    benenne(null);
    delete wurzel.dataset.wechsel;
  });
};
