// Wo man gerade ist: Bereich auf der Übersicht, Abschnitt im Artikel. Gemessen wird nur, wenn sich das Layout ändert;
// beim Scrollen wird nur verglichen. Keine Dauerschleife.
import { useEffect, useState } from 'react';

export interface Stelle { id: string; anteil: number }
type Melder = (s: Stelle) => void;

const LESELINIE = 0.42; // Anteil der Fensterhöhe, an dem gelesen wird

const beobachte = (melden: Melder, auswahl: string) => {
  let marken: { id: string; y: number }[] = [];
  let bild = 0;
  const lesen = () => {
    bild = 0;
    if (!marken.length) return;
    const ende = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const y = window.scrollY + window.innerHeight * LESELINIE;
    let i = marken.length - 1;
    while (i > 0 && marken[i].y > y) i -= 1;
    const bis = marken[i + 1]?.y ?? marken[i].y + window.innerHeight * 0.6;
    melden({ id: marken[i].id, anteil: ende ? 1 : Math.min(1, Math.max(0, (y - marken[i].y) / Math.max(1, bis - marken[i].y))) });
  };
  const messen = () => {
    marken = [...document.querySelectorAll<HTMLElement>(auswahl)].map((el) => ({ id: el.dataset.stelle!, y: el.getBoundingClientRect().top + window.scrollY }));
    lesen();
  };
  const beimScrollen = () => { if (!bild) bild = requestAnimationFrame(lesen); };
  const waechter = new ResizeObserver(messen);
  const haupt = document.querySelector('main');
  if (haupt) waechter.observe(haupt);
  messen();
  window.addEventListener('scroll', beimScrollen, { passive: true });
  return () => { waechter.disconnect(); window.removeEventListener('scroll', beimScrollen); cancelAnimationFrame(bild); };
};

/** `schluessel` wechselt mit der Ansicht, dann wird neu gemessen. `beiLauf` bekommt jeden Schritt, der Rückgabewert nur den Ort. */
export const useStelle = (schluessel: string, beiLauf?: Melder) => {
  const [stelle, setStelle] = useState<string>('');
  useEffect(() => {
    let zuletzt = '';
    return beobachte((s) => {
      if (s.id !== zuletzt) { zuletzt = s.id; setStelle(s.id); }
      beiLauf?.(s);
    }, 'main [data-stelle]');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schluessel]);
  return stelle;
};
