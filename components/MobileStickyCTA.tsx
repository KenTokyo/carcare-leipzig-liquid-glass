import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, AlertTriangle, CalendarClock, Navigation } from 'lucide-react';
import { useAnfrageDialog } from './AnfrageDialog';
import { SCHADENMELDUNG_EXTERN, SCHADENMELDUNG_URL } from '../data/schadenmeldung';
import { ExternMarke, externAttribute } from './ExternerLink';
import { useNaheSeitenende } from '../hooks/useNaheSeitenende';
import { useOeffnungsStatus } from '../hooks/useOeffnungsStatus';
import { OEFFNUNG_NEUTRAL } from '../data/oeffnungszeiten';
import { glasLicht } from '../lib/glasLicht';
import { ADRESSE, KARTEN_ZIELE } from '../data/anfahrt';
import { standSchon } from '../lib/erstaufbau';

// Adresse und Routenziele: `data/anfahrt.ts` (seit 2026-09-28 dieselbe Quelle wie die Links an der Adresse, 6.23).

const MobileStickyCTA: React.FC = () => {
  const { oeffnen } = useAnfrageDialog();
  // Beim Reveal-Footer (letzte ~70 % Bildschirmhoehe vor Dokumentende) ausblenden, sonst ueberdeckt
  // die Leiste den Footer. Seit 2026-09-24 als Hook (`useNaheSeitenende`), der auch nach einem
  // Seitenwechsel per Navbar neu rechnet.
  const nearBottom = useNaheSeitenende();
  const status = useOeffnungsStatus();
  // Auswahl-Popover fuer die Navigation. Bewusst eine Nachfrage statt Plattform-Automatik:
  // Auto-Erkennung liegt bei Android-Nutzern mit Apple-Konto bzw. Desktop-Safari regelmaessig
  // daneben — und der Nutzer soll seine gewohnte App behalten duerfen.
  const [kartenOffen, setKartenOffen] = useState(false);
  const kartenRef = useRef<HTMLDivElement>(null);

  // Popover schliessen bei Klick ausserhalb und mit Escape.
  useEffect(() => {
    if (!kartenOffen) return;
    const beiKlick = (e: PointerEvent) => {
      if (!kartenRef.current?.contains(e.target as Node)) setKartenOffen(false);
    };
    const beiTaste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setKartenOffen(false);
    };
    document.addEventListener('pointerdown', beiKlick);
    document.addEventListener('keydown', beiTaste);
    return () => {
      document.removeEventListener('pointerdown', beiKlick);
      document.removeEventListener('keydown', beiTaste);
    };
  }, [kartenOffen]);

  // Blendet der Balken aus (Footer-Bereich), darf kein offenes Popover zurueckbleiben.
  useEffect(() => {
    if (nearBottom) setKartenOffen(false);
  }, [nearBottom]);

  // `scrollTo` ist mit 1.20 entfallen: Beide Anfrage-Knoepfe oeffnen jetzt den Dialog,
  // statt zur Kontaktseite zu springen. Der Helfer stand danach nur noch als toter Code
  // herum und haette beim naechsten Lesen so ausgesehen, als gaebe es den Sprungweg noch.

  // LIQUID GLASS fuer alle vier Knoepfe (Entscheidung des Users 2026-09-25, nach dem Piloten an
  // „Anrufen"): neutrales, stark verwischtes Glas mit heller Lichtkante, dunkle Schrift und Symbole
  // (styles/glas.css). NUR hier — die Leiste schwebt ueber dem Seiteninhalt, also gibt es etwas zu
  // verwischen. Die Desktop-Aktionen oben rechts liegen auf Weiss und behalten ihr Design.
  // `glasLicht` fuehrt den Lichtpunkt unter den Finger (lib/glasLicht.ts).
  const glasKlassen =
    'cc-liquid cc-liquid--kachel pointer-events-auto flex flex-col items-center justify-center gap-1 rounded-2xl border py-3';

  /*
   * DIE LEISTE GLEITET NUR, DIE KNOEPFE BLENDEN SICH SELBST EIN (2026-10-05). Bis dahin blendete der ganze Container
   * (`opacity` 0 → 1 und beim Footer wieder auf 0). Chrome schaltet `backdrop-filter` aus, solange ein Vorfahr nicht voll
   * deckt: Die vier Glasknoepfe zeigten waehrend jeder Einblendung den Inhalt scharf und sprangen am Ende auf Glas
   * (gemessen auf allen Seiten, mobil, Vorfahren-Deckkraft 0,39–0,62). Jetzt traegt jeder Knopf seine eigene Deckkraft,
   * der Container nur die Bewegung; beim Footer gleitet er wie bisher 120 px nach unten aus dem Bild.
   * Plan: docs/performance/tasks/2026-10-05-ruckeln-und-cta-glas-tasks.md.
   * Im Wissensbereich steht die Leiste schon vor der App da (lib/erstaufbau.ts), dann beginnt sie im Endzustand.
   */
  const glasEinblenden = {
    initial: standSchon() ? false : { opacity: 0 },
    animate: { opacity: nearBottom ? 0 : 1 },
    transition: { duration: 0.3, ease: 'easeOut' },
  } as const;

  return (
    <motion.div
      initial={standSchon() ? false : { y: 100 }}
      animate={{ y: nearBottom ? 120 : 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      // Untere Grenze des freien Bereichs (`lib/freierBereich.ts`, seit 2026-10-17): Karten und FAQ-Antworten sollen mobil
      // nicht unter dieser Leiste enden. Am Seitenende ausgeblendet, dann zaehlt sie nicht.
      data-feste-leiste="unten"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 pt-2 pointer-events-none"
    >
      {/* Auswahl-Popover ueber der Leiste. Sitzt im selben Container, damit es mit der Leiste
          ein- und ausblendet und nie ohne sie stehenbleibt. */}
      <AnimatePresence>
        {kartenOffen && (
          <motion.div
            ref={kartenRef}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            role="dialog"
            aria-label="Navigation starten"
            className="pointer-events-auto mb-2.5 rounded-2xl border border-gray-200 bg-white/95 p-2 shadow-[0_20px_40px_-10px_rgb(var(--cc-carbon-rgb)/0.25)] backdrop-blur-xl"
          >
            <p className="px-2 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600">
              Route zur Werkstatt: {ADRESSE}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {KARTEN_ZIELE.map((ziel) => (
                <a
                  key={ziel.label}
                  href={ziel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setKartenOffen(false)}
                  className="cc-gradient-button flex items-center justify-center rounded-xl border px-3 py-3 text-[11px] font-bold text-white"
                >
                  {ziel.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vier EIGENSTAENDIGE Buttons (2026-07-23). Der frueher umschliessende weisse Container
          entfiel, weil er die Flaechen zu einem Block verschmolz. Jeder Button traegt eigenes
          Glas, Lichtkante und Schatten (`.cc-liquid`, seit 2026-09-25; vorher `.cc-gradient-button`).
          Bewusst VIER Glasflaechen statt einer Leiste dahinter: Die Luecken sollen den Inhalt zeigen.
          `pointer-events-auto` sitzt bewusst auf den BUTTONS statt auf dem Grid: So lassen die
          Luecken dazwischen Klicks auf den Seiteninhalt dahinter durch. */}
      <div className="grid grid-cols-4 gap-2.5">
        {/* Internationales Format wie an den uebrigen 25 Stellen (SEO-GEO-STANDARDS, NAP_TELEFON).
            Bis 2026-09-24 stand hier „tel:03412617790" — waehlbar, aber abweichend. */}
        {/* Live-Punkt wie oben rechts in der Aussparung (seit 2026-09-24): gruen = geoeffnet,
            grau = geschlossen; der Satz dazu steht in der Ansage. Styles: styles/aussparung.css. */}
        <motion.a
          {...glasEinblenden}
          href="tel:+493412617790"
          className={glasKlassen}
          {...glasLicht}
          aria-label={`Anrufen, ${status?.text ?? OEFFNUNG_NEUTRAL}`}
          data-offen={status ? String(status.offen) : undefined}
        >
          <span className="relative inline-flex">
            <Phone size={18} strokeWidth={2.2} />
            <span className="cc-aktion__punkt cc-aktion__punkt--leiste" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Anrufen</span>
        </motion.a>
        {/* Seit 2026-09-16 ein Link zur Schadenseite auf reparatur.info (Backlog 2.23) —
            ohne Umweg ueber den Dialog. Mit dem Schalter in `data/schadenmeldung.ts` wieder
            der Knopf ins eigene Formular. */}
        {SCHADENMELDUNG_EXTERN ? (
          <motion.a {...glasEinblenden} href={SCHADENMELDUNG_URL} {...externAttribute(SCHADENMELDUNG_URL)} className={glasKlassen} {...glasLicht}>
            <AlertTriangle size={18} strokeWidth={2.2} />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Schaden</span>
            <ExternMarke href={SCHADENMELDUNG_URL} pfeil={false} />
          </motion.a>
        ) : (
          <motion.button {...glasEinblenden} type="button" onClick={() => oeffnen('schaden')} className={glasKlassen} {...glasLicht}>
            <AlertTriangle size={18} strokeWidth={2.2} />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Schaden</span>
          </motion.button>
        )}
        {/* Termin oeffnet den Dialog statt zu scrollen — sonst haetten Mobil- und
            Desktopnutzer zwei verschiedene Wege zum selben Formular. Ueber den Hook
            statt ueber das Link-Abfangen, weil das hier ein <button> ist. */}
        <motion.button {...glasEinblenden} type="button" onClick={() => oeffnen('termin')} className={glasKlassen} {...glasLicht}>
          <CalendarClock size={18} strokeWidth={2.2} />
          <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Termin</span>
        </motion.button>
        <motion.button
          {...glasEinblenden}
          type="button"
          onClick={() => setKartenOffen((offen) => !offen)}
          aria-expanded={kartenOffen}
          aria-haspopup="dialog"
          aria-label="Navigation zur Werkstatt starten"
          className={glasKlassen}
          {...glasLicht}
        >
          <Navigation size={18} strokeWidth={2.2} />
          <span className="text-[10px] font-bold uppercase tracking-[0.15em]">Route</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default MobileStickyCTA;
