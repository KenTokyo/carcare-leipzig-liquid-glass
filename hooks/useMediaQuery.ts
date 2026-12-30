import { useEffect, useState } from 'react';

/**
 * Reaktive Media-Query-Auswertung fuer Faelle, in denen eine CSS-Klasse nicht reicht —
 * also wenn **JavaScript-Werte** breakpoint-abhaengig sein muessen (z. B. eine
 * Framer-Motion-Transform-Range, die sich nicht per Tailwind-Praefix umschalten laesst).
 *
 * Fuer alles rein Visuelle bitte weiterhin Tailwind-Breakpoints nutzen (`md:` etc.) —
 * die brauchen kein JS und greifen schon vor der App.
 *
 * SCHON BEIM ERSTEN ZEICHNEN RICHTIG (seit 2026-12-29). Bis dahin startete der Hook mit `false` und korrigierte sich im
 * ersten Effect. Auf der Startseite sass das Kopffoto am Rechner dadurch ein Bild lang 6,67 % zu tief und sprang. Solange der
 * Bildschirm davor weiss war, fiel das nicht auf; seit der Inhalt vor der App dasteht (lib/erstaufbau.ts), saehe man es.
 * Sicher, weil React immer frisch zeichnet (`createRoot`, keine Hydration): Es gibt nichts, wozu der Wert passen muesste.
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
};
