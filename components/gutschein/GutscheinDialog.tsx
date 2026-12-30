import React, { Suspense, createContext, lazy, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, X } from 'lucide-react';
import { getLenis } from '../../hooks/useSmoothScroll';
import { hintergrundVideosAnhalten, hintergrundVideosFreigeben } from '../../lib/hintergrundVideos';
import { GUTSCHEIN_ZIEL, alsVorauswahl, type GutscheinVorauswahl } from '../../data/gutscheinAngebot';

// Formular erst bei Bedarf (R35): 26 KB min / 9,4 KB gzip lagen im Haupt-Bundle jeder Seite. Vorgeladen wird, sobald
// jemand auf einen Gutschein-Knopf zeigt, ihn beruehrt oder fokussiert, damit das Fenster ohne Wartezeit aufgeht.
let geladen: typeof import('./GutscheinFormular').default | null = null;
export const formularLaden = () => import('./GutscheinFormular').then((paket) => { geladen = paket.default; return paket; });
const GutscheinFormular = lazy(formularLaden);
/** Das Formular ohne den Umweg ueber `lazy`, wenn es schon da ist: `lazy` zeigte auch dann fuer einen Augenblick den Platzhalter. */
export const geladenesFormular = () => geladen ?? GutscheinFormular;
/** Vorladen ohne Konsolenfehler: Scheitert es, laedt `lazy` beim Oeffnen erneut, und `FormularGrenze` faengt es ab. */
export const gutscheinVorladen = () => { formularLaden().catch(() => { /* siehe FormularGrenze */ }); };

/**
 * Gutscheinanfrage (OA-14): Anfragefenster und Ausloeser `#gutschein`, einmal in `Layout`.
 *
 * - Knoepfe: `AktionsAussparung` (ab `lg` oben rechts), mobiles Menue (`Navbar`). Der Bereich der Gutscheinaktion auf der
 *   Startseite ist seit 2026-12-25 entfernt (User: keine Informationen zur Aktion mehr, nur die Bestellmoeglichkeit).
 *   Jeder Link mit `#gutschein` oeffnet das Fenster (wie `ANFRAGE_ZIELE` im Anfrage-Dialog); `data-gutschein` am Link
 *   waehlt das Paket oder den Betrag vor („Auch als Gutschein“ an den Preiskarten, `PricingGrid`).
 * - AUF DER GUTSCHEINSEITE KEIN FENSTER (2026-12-25): Dort steht das Formular im Seitenfluss
 *   (`GutscheinSeitenformular.tsx`) und meldet sich hier an. Jeder Gutschein-Knopf fuehrt dann dorthin; so gibt es nie
 *   zwei Formulare mit doppelten Feld-IDs und getrennten Eingaben.
 * - KEIN POP-UP MEHR (User, 2026-12-25): Bis dahin ging auf der Startseite bei jedem Aufruf ein Hinweisfenster auf, das
 *   beim Schliessen zur Leiste am rechten Rand wurde. Beides ist durch den Knopf oben rechts ersetzt. Der letzte Stand
 *   mit Pop-up und Leiste liegt in Commit 75b1c92 (`GutscheinDialog.tsx`, `GutscheinSeitenleiste.tsx`).
 *   `npm run leerlauf` meldet, wenn auf der Startseite wieder ein Fenster von selbst aufgeht.
 * - Portal an `body`: `.site-main-shell` traegt einen Transform (siehe `AnfrageDialog.tsx`).
 */

const FOKUSSIERBAR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';
const KURVE = [0.22, 1, 0.36, 1] as const;

type Oeffnen = (vorauswahl?: GutscheinVorauswahl) => void;
interface GutscheinWerte {
  oeffnen: Oeffnen;
  /** Formular im Seitenfluss anmelden; Rueckgabe meldet es wieder ab. */
  seitenformularAnmelden: (ziel: Oeffnen) => () => void;
}
const GutscheinContext = createContext<GutscheinWerte | null>(null);
export const useGutschein = () => {
  const werte = useContext(GutscheinContext);
  if (!werte) throw new Error('useGutschein braucht den GutscheinProvider (Layout.tsx)');
  return werte;
};

/** Sperrt Scrollen und Lenis, haelt den Fokus im Panel, Escape schliesst. */
const useModal = (offen: boolean, panel: React.RefObject<HTMLElement | null>, schliessen: () => void) => {
  useEffect(() => {
    if (!offen) return;
    const ausloeser = document.activeElement as HTMLElement | null;
    const lenis = getLenis();
    lenis?.stop();
    const vorher = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Videos hinter dem Weichzeichner anhalten: Er rechnete sonst jedes Videobild neu (R35, gemessen: GPU-Compositor
    // bei offenem Fenster 188 statt 101 ms je 2 s, mit angehaltenen Videos 0 ms). Siehe lib/hintergrundVideos.ts.
    hintergrundVideosAnhalten();
    const beiTaste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { schliessen(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const ziele = Array.from(panel.current.querySelectorAll<HTMLElement>(FOKUSSIERBAR)).filter((el) => el.offsetParent !== null);
      if (!ziele.length) return;
      const [erstes, letztes] = [ziele[0], ziele[ziele.length - 1]];
      if (e.shiftKey && document.activeElement === erstes) { e.preventDefault(); letztes.focus(); }
      else if (!e.shiftKey && document.activeElement === letztes) { e.preventDefault(); erstes.focus(); }
    };
    document.addEventListener('keydown', beiTaste);
    // Fokus aufs Panel selbst: Screenreader lesen den Dialog, und der Schliessen-Knopf traegt beim Oeffnen keinen Fokusring.
    const fokus = window.setTimeout(() => panel.current?.focus({ preventScroll: true }), 80);
    return () => {
      document.removeEventListener('keydown', beiTaste);
      window.clearTimeout(fokus);
      document.body.style.overflow = vorher;
      lenis?.start();
      hintergrundVideosFreigeben();
      ausloeser?.focus?.();
    };
  }, [offen, panel, schliessen]);
};

const Schliessen: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    type="button" onClick={onClick} aria-label="Gutscheinanfrage schließen"
    className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-950 hover:text-white"
  >
    <X size={17} />
  </button>
);

/**
 * Faengt ein gescheitertes Nachladen des Formulars ab (R35). Klassischer Fall: Ein Tab ist seit dem letzten Deployment
 * offen, der alte Chunk-Name liefert 404. Ohne Grenze wirft `lazy` beim Rendern, und React haengt die ganze Seite ab.
 */
export class FormularGrenze extends React.Component<{ children: React.ReactNode }, { fehler: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { fehler: false };
  }

  static getDerivedStateFromError() {
    return { fehler: true };
  }

  render() {
    if (!this.state.fehler) return this.props.children;
    return (
      <div className="flex flex-1 flex-col items-start justify-center gap-4">
        <p className="text-base leading-relaxed text-gray-700">Das Formular lässt sich gerade nicht laden. Bitte laden Sie die Seite neu.</p>
        <button type="button" onClick={() => window.location.reload()} className="cc-gradient-button inline-flex min-h-12 items-center justify-center rounded-full border px-7 text-sm font-bold text-white">
          Seite neu laden
        </button>
      </div>
    );
  }
}

/** Kopf des Anfragefensters; steht hier und nicht im nachgeladenen Formular, damit er sofort da ist (R35). */
const GutscheinKopf: React.FC = () => (
  <div className="mb-6 shrink-0 pr-12">
    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5">
      <Gift size={14} className="text-blue-600" />
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-700">Gutschein</span>
    </div>
    <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-950 md:text-3xl">Gutschein anfragen</h2>
  </div>
);

export const GutscheinProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fenster, setFenster] = useState(false);
  const [vorauswahl, setVorauswahl] = useState<GutscheinVorauswahl | undefined>(undefined);
  const fensterRef = useRef<HTMLDivElement>(null);
  const seitenformular = useRef<Oeffnen | null>(null);

  const oeffnen = useCallback<Oeffnen>((gewuenscht) => {
    gutscheinVorladen();
    if (seitenformular.current) { seitenformular.current(gewuenscht); return; }
    setVorauswahl(gewuenscht);
    setFenster(true);
  }, []);
  const seitenformularAnmelden = useCallback((ziel: Oeffnen) => {
    seitenformular.current = ziel;
    return () => { if (seitenformular.current === ziel) seitenformular.current = null; };
  }, []);
  const schliessen = useCallback(() => setFenster(false), []);
  const werte = useMemo(() => ({ oeffnen, seitenformularAnmelden }), [oeffnen, seitenformularAnmelden]);

  useModal(fenster, fensterRef, schliessen);

  // Links mit `#gutschein` abfangen.
  useEffect(() => {
    const beiKlick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.hash !== GUTSCHEIN_ZIEL || link.target === '_blank') return;
      e.preventDefault();
      oeffnen(alsVorauswahl(link.dataset.gutschein));
    };
    document.addEventListener('click', beiKlick);
    return () => document.removeEventListener('click', beiKlick);
  }, [oeffnen]);

  // Direktaufruf `…/#gutschein` (z. B. aus einem Newsletter) oeffnet das Fenster gleich.
  useEffect(() => { if (window.location.hash === GUTSCHEIN_ZIEL) oeffnen(); }, [oeffnen]);

  return (
    <GutscheinContext.Provider value={werte}>
      {children}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {fenster && (
            <motion.div
              key="gutschein-anfrage"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.22, delay: 0.06 } }} transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[110] overflow-y-auto bg-[radial-gradient(120%_90%_at_50%_45%,rgb(var(--cc-carbon-rgb)/0.66),rgb(var(--cc-carbon-rgb)/0.88))] backdrop-blur-md"
              onClick={(e) => { if (!fensterRef.current?.contains(e.target as Node)) schliessen(); }}
            >
              <div className="flex min-h-full items-end justify-center sm:items-center sm:p-6">
                <motion.div
                  ref={fensterRef} role="dialog" aria-modal="true" aria-label="Gutschein anfragen" tabIndex={-1}
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 } }}
                  exit={{ opacity: 0, y: 18, scale: 0.98, transition: { duration: 0.2, ease: KURVE } }}
                  className="relative w-full max-w-2xl outline-none"
                >
                  <div className="flex h-[88dvh] flex-col rounded-t-[2rem] border border-gray-100 bg-white p-6 shadow-xl sm:h-[min(50rem,calc(100dvh-3rem))] sm:rounded-[2rem] md:p-10">
                    <Schliessen onClick={schliessen} />
                    <GutscheinKopf />
                    {/* Feste Fensterhoehe: Der Platzhalter haelt sie, bis das Formular da ist (meist schon vorgeladen). */}
                    <FormularGrenze>
                      <Suspense fallback={<div className="flex-1" aria-busy="true" />}>
                        <GutscheinFormular vorauswahl={vorauswahl} />
                      </Suspense>
                    </FormularGrenze>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </GutscheinContext.Provider>
  );
};

export default GutscheinProvider;
