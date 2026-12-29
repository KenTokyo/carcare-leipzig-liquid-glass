// Um welchen Artikel es gerade geht: der unter der Maus oder mit dem Tastaturfokus, sonst der in der Fenstermitte.
// Wie auf der Startseite, dort ist es die offene Karte. Ein kurzer Verzug, damit beim Überstreichen nichts flackert.
import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';

const artikelBei = (ziel: EventTarget) => (ziel as Element).closest<HTMLElement>('[data-artikel]')?.dataset.artikel ?? null;

export const useBlick = (erster: string) => {
  const flaeche = useRef<HTMLDivElement>(null);
  const uhr = useRef(0);
  const [mitte, setMitte] = useState(erster);
  const [gemeint, setGemeint] = useState<string | null>(null);
  useEffect(() => {
    const auge = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) setMitte(artikelBei(x.target) ?? erster); }), { rootMargin: '-50% 0px -49% 0px' });
    flaeche.current?.querySelectorAll('[data-artikel]').forEach((el) => auge.observe(el));
    return () => { auge.disconnect(); window.clearTimeout(uhr.current); };
  }, [erster]);
  const spaeter = (slug: string | null) => { window.clearTimeout(uhr.current); uhr.current = window.setTimeout(() => setGemeint(slug), 120); };
  return {
    slug: gemeint ?? mitte,
    flaeche,
    hoerer: {
      onPointerOver: (e: PointerEvent) => { if (e.pointerType === 'mouse') spaeter(artikelBei(e.target)); },
      onPointerLeave: () => spaeter(null),
      onFocus: (e: FocusEvent) => { if ((e.target as Element).matches(':focus-visible')) spaeter(artikelBei(e.target)); },
      onBlur: () => spaeter(null),
    },
  };
};
