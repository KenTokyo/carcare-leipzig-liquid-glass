// Wohin gesprungen und geglitten wird: Zielhöhe eines Abschnitts unter den festen Leisten.
import { getLenis } from '../../../hooks/useSmoothScroll';

export const springe = (y: number) => {
  const lenis = getLenis();
  lenis?.resize();
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo({ top: y, behavior: 'instant' });
};
export const gleite = (y: number) => {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(y, { force: true, duration: Math.min(1.5, 0.7 + Math.abs(y - window.scrollY) / 5000) });
  else window.scrollTo({ top: y, behavior: 'smooth' });
};

/** Sprungziele der Seite bis 2026-12-29. Wer noch einen alten Link hat, landet an der Stelle, die es heute ist. */
const FRUEHER: Record<string, string> = { artikel: 'aufbereitung', 'definition-heading': 'definition', 'artikel-faq': 'fragen', kontakt: 'schluss' };

/**
 * Tastatur und Vorlesehilfen setzen am Ziel fort, wie bei einem gewöhnlichen Sprung des Browsers. `data-sprungziel` nimmt den
 * Rahmen weg (index.css): Safari zöge ihn um den ganzen Abschnitt, auch wenn jemand getippt hat.
 */
export const betrete = (anker: string) => {
  const ziel = document.getElementById(FRUEHER[anker] ?? anker);
  if (!ziel) return;
  if (!ziel.hasAttribute('tabindex')) ziel.tabIndex = -1;
  ziel.dataset.sprungziel = '';
  ziel.focus({ preventScroll: true });
};

/**
 * Zielhöhe eines Abschnitts. Den Abstand zu den Leisten oben kennt das CSS (`scroll-margin-top`, styles/wissen/ziele.css). So
 * landet der Browser, der einem Link schon vor der App folgt, an derselben Stelle.
 */
export const stelleVon = (anker: string): number => {
  const ziel = document.getElementById(FRUEHER[anker] ?? anker);
  if (!ziel) return 0;
  return Math.max(0, window.scrollY + ziel.getBoundingClientRect().top - parseFloat(getComputedStyle(ziel).scrollMarginTop));
};
