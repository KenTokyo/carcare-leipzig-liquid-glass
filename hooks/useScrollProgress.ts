import { useLayoutEffect } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';
import type { RefObject } from 'react';

type Distance = 'self' | 'through';

interface Options {
  /**
   * 'self'    → Fortschritt ueber die eigene Elementhoehe (Hero-Parallax:
   *            0 = Oberkante am Viewport-Top, 1 = komplett darueber hinaus).
   * 'through' → Fortschritt ueber (Elementhoehe - Viewport) (lange Pin-Tracks).
   */
  distance?: Distance;
  /** false schaltet die Messung ab (z. B. bei prefers-reduced-motion). */
  enabled?: boolean;
}

/**
 * Liefert einen 0..1-Scroll-Fortschritt fuer das referenzierte Element,
 * robust gemessen per window-`scroll` + `getBoundingClientRect` (rAF-gedrosselt).
 *
 * Bewusst NICHT Framers `useScroll({ target })`: Der App-Shell
 * `<main class="site-main-shell">` trug urspruenglich `overflow-x:hidden`
 * (→ computed `overflow-y:auto`) → Framer erkannte ihn faelschlich als Scroll-Container,
 * dessen `scrollTop` aber 0 bleibt (gescrollt wird das window) → `scrollYProgress` fror bei 0 ein.
 * Der Shell traegt inzwischen `overflow: clip` (kein Scroll-Container mehr, damit `position: sticky`
 * greift — siehe docs/accident-scrollytelling/tasks/2026-07-19-pin-jitter-fix-tasks.md). Die manuelle
 * window-Messung bleibt trotzdem die bewusste Wahl: sie ist unabhaengig vom Shell-/transform-Kontext
 * und immun gegen Layout-Shifts durch Lazy-Bilder.
 */
export const useScrollProgress = (
  ref: RefObject<HTMLElement | null>,
  { distance = 'self', enabled = true }: Options = {},
): MotionValue<number> => {
  const progress = useMotionValue(0);

  // Vor dem ersten Bild messen (seit 2026-12-29): Wer mit `/#leistungen` kommt, saehe das Kopffoto sonst kurz in seiner
  // Ausgangslage, 125 px hoeher. Der Inhalt steht da schon, bevor die App ihn uebernimmt (lib/erstaufbau.ts).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) {
      progress.set(0);
      return;
    }
    let raf = 0;
    const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
    const update = () => {
      const rect = el.getBoundingClientRect();
      const dist =
        distance === 'through' ? el.offsetHeight - window.innerHeight : el.offsetHeight;
      progress.set(dist > 0 ? clamp(-rect.top / dist) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    // Im Anschluss an dieses Zeichnen, nicht sofort: `useTransform` haengt sich erst nach diesem Hook an `progress` und
    // verpasste den Wert.
    queueMicrotask(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref, distance, enabled, progress]);

  return progress;
};
