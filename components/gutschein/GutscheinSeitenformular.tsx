import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { getLenis } from '../../hooks/useSmoothScroll';
import type { GutscheinVorauswahl } from '../../data/gutscheinAngebot';
import { FormularGrenze, GutscheinFormular, useGutschein } from './GutscheinDialog';

/**
 * Gutscheinformular im Seitenfluss der Gutscheinseite (2026-12-25).
 *
 * Meldet sich beim `GutscheinProvider` an: Solange diese Seite offen ist, fuehrt jeder Gutschein-Knopf (Karten, Aussparung
 * oben rechts, mobiles Menue, `#gutschein`) hierher und waehlt das Paket vor, statt ein Fenster ueber die Seite zu legen.
 */

/** Etwas nach dem Seitenwechsel-Sprung (App.tsx, 50 ms) und nach der Freigabe von Lenis durch das mobile Menue. */
const SPRUNG_NACH_MS = 80;
/** Bis hierher verdeckt die schwebende Navbar den Kopf der Karte. */
const NAVBAR_PX = 90;
/** Platz fuer den ersten Schritt (gemessen: 393 px breit 946 px, ab 640 px Breite 744 px), solange das Formular nachlaedt. */
const PLATZ = 'min-h-[59rem] sm:min-h-[46.5rem]';

const GutscheinSeitenformular: React.FC = () => {
  const { seitenformularAnmelden } = useGutschein();
  const kartenRef = useRef<HTMLDivElement>(null);
  // `nr` zaehlt die Klicks auf Karten: Dieselbe Karte zweimal soll zweimal wirken.
  const [start, setStart] = useState<{ nr: number; vorauswahl?: GutscheinVorauswahl }>({ nr: 0 });

  const hinfuehren = useCallback(() => {
    const karte = kartenRef.current;
    if (!karte) return;
    const lenis = getLenis();
    // Navbar-Abstand kommt aus `scroll-mt-*` der Karte; Lenis und `scrollIntoView` lesen ihn beide.
    if (lenis) {
      // Erst abgleichen: Scrollt der Browser selbst, waehrend Lenis noch gleitet (Tippen ins naechste Feld), verpasst Lenis
      // das und rechnet von der alten Stelle. Nachgestellt am 2026-12-25: Das Formular landete 1.100 px zu tief.
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      // Mit fester Dauer: Lenis' Vorgabe kriecht am Ende noch auf den letzten Bildpunkt zu und zieht so lange jedes andere
      // Scrollen zurueck, am Handy auch das der Tastatur (2026-12-29, 360 × 640: 1,7 s, davon 0,5 s ohne sichtbare Bewegung).
      lenis.scrollTo(karte, { force: true, duration: Math.min(1.4, 0.7 + Math.abs(karte.getBoundingClientRect().top) / 5000) });
    }
    else karte.scrollIntoView({ behavior: 'smooth', block: 'start' });
    karte.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    let wecker = 0;
    const abmelden = seitenformularAnmelden((vorauswahl) => {
      // Ohne Vorauswahl (Knopf oben rechts) bleibt stehen, was schon ausgefuellt ist.
      if (vorauswahl) setStart((s) => ({ nr: s.nr + 1, vorauswahl }));
      window.clearTimeout(wecker);
      wecker = window.setTimeout(hinfuehren, SPRUNG_NACH_MS);
    });
    return () => { abmelden(); window.clearTimeout(wecker); };
  }, [seitenformularAnmelden, hinfuehren]);

  // Schrittwechsel: Der naechste Schritt beginnt oben. Nur nachfuehren, wenn der Kopf der Karte unter der Navbar liegt.
  const beiSchritt = useCallback(() => {
    const oben = kartenRef.current?.getBoundingClientRect().top ?? 0;
    if (oben < NAVBAR_PX) hinfuehren();
  }, [hinfuehren]);

  // Mindesthoehe erst ab 640 px: Auf dem Handy laege „Weiter“ in kurzen Schritten sonst unter dem Fensterrand.
  return (
    <div
      ref={kartenRef} role="group" aria-label="Gutschein anfragen" tabIndex={-1} data-suche="aus"
      className="flex scroll-mt-28 flex-col rounded-[2rem] border border-gray-100 bg-white p-4 shadow-xl shadow-gray-200/50 outline-none sm:p-6 md:p-10 sm:min-h-[40rem]"
    >
      <FormularGrenze>
        <Suspense fallback={<div className={PLATZ} aria-busy="true" />}>
          <GutscheinFormular vorauswahl={start.vorauswahl} vorauswahlNr={start.nr} imSeitenfluss onSchritt={beiSchritt} />
        </Suspense>
      </FormularGrenze>
    </div>
  );
};

export default GutscheinSeitenformular;
