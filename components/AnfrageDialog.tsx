import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, Building2, CalendarClock, X } from 'lucide-react';
import RequestForm, { formularTitel } from './RequestForm';
import { getLenis } from '../hooks/useSmoothScroll';
import { hintergrundVideosAnhalten, hintergrundVideosFreigeben } from '../lib/hintergrundVideos';
import { TERMIN_UEBERSCHREIBUNG, leistungFuerRoute } from '../data/leistungsauswahl';
import { SCHADENMELDUNG_EXTERN, SCHADENMELDUNG_PORTAL, SCHADENMELDUNG_URL } from '../data/schadenmeldung';
import { RequestFormKind } from '../types';
import { ExternMarke, externAttribute } from './ExternerLink';
import SchadenUebergabe from './SchadenUebergabe';

/**
 * Anfrage-Dialog (Backlog 1.20) — ein Pop-up-Fenster mit dem Anfrageformular.
 *
 * WARUM EIGENSTAENDIGE KOMPONENTE UND KEIN SONDERFALL EINER SEITE: `#contact-termin`
 * steht an rund 40 Stellen im Projekt — in Seiten-Heros, Abschluss-Aufrufen, der
 * Navigation, dem Footer, der Kachelreihe, der Preistabelle und den Wissensartikeln.
 * Ein Dialog, der an jeder dieser Stellen einzeln verdrahtet werden muesste, waere nach
 * dem dritten Einbau bereits uneinheitlich. Deshalb: einmal in `Layout` gehaengt, von
 * ueberall ausloesbar.
 *
 * ZWEI WEGE, IHN ZU OEFFNEN
 *
 *  1. ÜBER DIE DATEN. `ANFRAGE_ZIELE` bildet Sprungziele auf Formularvarianten ab. Jeder
 *     bestehende Link mit diesem Ziel oeffnet den Dialog — ohne dass eine der 40
 *     Fundstellen angefasst wird. Eine weitere Stelle einzuhaengen ist eine Zeile hier.
 *  2. ÜBER DEN HOOK. `useAnfrageDialog().oeffnen('termin')` fuer alles, was kein Link
 *     ist — etwa die Knoepfe der mobilen Aktionsleiste.
 *
 * ⚠️ WEG 1 IST FERNWIRKUNG, UND DAS IST BEWUSST SO. Ein Klick auf einen ganz normalen
 * `<a href>` tut etwas anderes als das, was im Markup steht. Damit das auffindbar bleibt,
 * steht die Zuordnung als sichtbare Liste hier oben und nicht als Bedingung irgendwo im
 * Code. Wer wissen will, welche Links abgefangen werden, liest `ANFRAGE_ZIELE`.
 *
 * OHNE JAVASCRIPT BLEIBT DER LINK EIN LINK. Das Abfangen passiert im Klick-Handler; faellt
 * er aus, fuehrt der Link weiterhin zum Formular auf der Kontaktseite. Der bestehende Weg
 * geht nicht verloren, er wird nur ueberholt.
 *
 * AUF /kontakt WIRD NICHT ABGEFANGEN. Dort ist das Formular sichtbarer Seiteninhalt, und
 * `#contact-termin` schaltet den Reiter um (siehe `ContactSection`). Ein Dialog ueber dem
 * bereits offenen Formular waere sinnlos und wuerde die Reiterlogik brechen.
 *
 * WARUM PORTAL: `.site-main-shell` traegt `transform: translateZ(0)` (index.css). Ein
 * Transform macht das Element zum Bezugsrahmen fuer `position: fixed` — der Dialog klebte
 * damit an `<main>` statt am Viewport. Empirisch belegt beim Stellen-Pop-up: im DOM
 * vorhanden, im Screenshot nicht zu sehen.
 */

/**
 * Sprungziel → Formularvariante. **Hier wird eingehaengt.**
 *
 * Seit 2026-09-05 alle drei Anfragearten (Backlog 1.20 vollstaendig). Vorher nur die
 * Terminanfrage — mit der Folge, dass zwei der drei Handlungsaufrufe weiterhin auf die
 * Kontaktseite sprangen und derselbe Knopf je nach Anliegen etwas anderes tat.
 *
 * `#contact-schaden` SEIT 2026-09-16: Die „Schaden melden"-Knoepfe zeigen direkt auf
 * reparatur.info (`SCHADEN_ZIEL` in `data/schadenmeldung.ts`) und werden hier gar nicht mehr
 * abgefangen — sie tragen `target="_blank"`. Der Eintrag bleibt fuer alte Links und fuer die
 * Reparaturseiten (`TERMIN_UEBERSCHREIBUNG`): Der Dialog oeffnet, „Schaden melden" ist
 * vorgeschlagen und fuehrt als Link hinaus.
 */
export const ANFRAGE_ZIELE: Record<string, RequestFormKind> = {
  '#contact-termin': 'termin',
  '#contact-schaden': 'schaden',
  '#contact-business': 'business',
};

/** Seiten, auf denen NICHT abgefangen wird, weil das Formular dort schon steht. */
const AUSGENOMMENE_PFADE = ['/kontakt'];

interface AnfrageDialogWerte {
  /**
   * `vorauswahl` ist die Leistung, die im Terminformular vorbelegt wird (Backlog 1.19).
   * Wird sie weggelassen, leitet der Dialog sie aus dem aktuellen Seitenpfad ab.
   */
  oeffnen: (art?: RequestFormKind, vorauswahl?: string) => void;
  schliessen: () => void;
  offen: boolean;
}

const AnfrageDialogContext = createContext<AnfrageDialogWerte | null>(null);

export const useAnfrageDialog = (): AnfrageDialogWerte => {
  const werte = useContext(AnfrageDialogContext);
  if (!werte) {
    throw new Error('useAnfrageDialog ausserhalb von <AnfrageDialogProvider> benutzt. Provider sitzt in Layout.tsx.');
  }
  return werte;
};

/**
 * Die drei Anliegen, die der Dialog als ERSTES abfragt (Auftrag 2026-09-06).
 *
 * WARUM DIE AUSWAHL VORGESCHALTET IST: Seit das Kontaktformular von der Startseite
 * genommen ist (Backlog 2.6), ist der Dialog der einzige Weg zu einer schriftlichen
 * Anfrage. Oeffnete er direkt das Formular des angeklickten Aufrufs, erfuehre niemand,
 * dass es die anderen beiden Wege ueberhaupt gibt — insbesondere die
 * Geschaeftskundenanfrage, die ausdruecklich auch schriftlich kommen darf.
 *
 * Die Absicht des Aufrufs geht dabei NICHT verloren: Wer „Schaden melden" geklickt hat,
 * findet diese Karte hervorgehoben vor und bestaetigt sie mit einem Klick. Die
 * Leistungs-Vorauswahl aus 1.19 und die Seitenzuordnung aus R8 bleiben unberuehrt —
 * sie wirken erst im Formular dahinter.
 */
const ANLIEGEN: { kind: RequestFormKind; label: string; beschreibung: string; icon: React.ReactNode }[] = [
  { kind: 'schaden', label: 'Schaden melden', beschreibung: 'Unfall, Hagel, Lack oder Glas', icon: <AlertTriangle size={18} /> },
  { kind: 'termin', label: 'Aufbereitungstermin', beschreibung: 'Aufbereitung & Pflege', icon: <CalendarClock size={18} /> },
  { kind: 'business', label: 'Geschäftskunden', beschreibung: 'Autohäuser, Fuhrparks, Agenturen', icon: <Building2 size={18} /> },
];

/** Fokussierbares im Dialog, fuer die Fokusfalle. */
const FOKUSSIERBAR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const AnfrageDialogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  /** `true`, sobald das Fenster steht — unabhaengig davon, ob schon gewaehlt wurde. */
  const [offen, setOffen] = useState(false);
  /** Gewaehltes Anliegen. `null` = der Auswahlschritt steht noch. */
  const [art, setArt] = useState<RequestFormKind | null>(null);
  /** Anliegen, das der angeklickte Aufruf nahelegt — im Auswahlschritt hervorgehoben. */
  const [vorgeschlagen, setVorgeschlagen] = useState<RequestFormKind | null>(null);
  const [vorauswahl, setVorauswahl] = useState<string | undefined>(undefined);
  const panelRef = useRef<HTMLDivElement>(null);
  const schliessenRef = useRef<HTMLButtonElement>(null);
  /** Element, das den Dialog geoeffnet hat — dorthin geht der Fokus zurueck. */
  const ausloeserRef = useRef<HTMLElement | null>(null);

  const oeffnen = useCallback((neueArt?: RequestFormKind, gewuenscht?: string) => {
    ausloeserRef.current = document.activeElement as HTMLElement | null;
    // Ohne ausdrueckliche Angabe aus dem aktuellen Seitenpfad ableiten: Wer von
    // `/innenaufbereitung-leipzig` kommt, meint die Innenaufbereitung (Backlog 1.19).
    // Gibt es keine eindeutige Entsprechung, bleibt das Feld auf „Bitte waehlen" —
    // eine falsche Vorauswahl sieht aus wie eine Entscheidung des Nutzers und wird
    // deshalb nicht korrigiert.
    setVorauswahl(gewuenscht ?? leistungFuerRoute(window.location.pathname));
    // Immer im Auswahlschritt starten; die Absicht des Aufrufs wird nur hervorgehoben.
    setVorgeschlagen(neueArt ?? null);
    setArt(null);
    setOffen(true);
  }, []);

  const schliessen = useCallback(() => {
    setOffen(false);
    setArt(null);
    setVorgeschlagen(null);
  }, []);

  /** Zurueck vom Formular zur Auswahl, ohne das Fenster zu schliessen. */
  const zurueckZurAuswahl = useCallback(() => setArt(null), []);

  // ---------------------------------------------------- Links abfangen --------
  useEffect(() => {
    const beiKlick = (e: MouseEvent) => {
      // Nur der schlichte Linksklick. Mittelklick, Strg/Cmd und Umschalt gehoeren dem
      // Nutzer — wer bewusst in einem neuen Tab oeffnet, will keinen Dialog.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target === '_blank') return;
      if (AUSGENOMMENE_PFADE.includes(window.location.pathname)) return;
      const ziel = ANFRAGE_ZIELE[link.hash];
      if (!ziel) return;
      e.preventDefault();
      // Auf Reparaturseiten meint „Termin anfragen" eine Schadenmeldung (R8).
      const eintrag = TERMIN_UEBERSCHREIBUNG[window.location.pathname];
      // Greift in zwei Faellen: wenn das Sprungziel `termin` waere und etwas anderes
      // gemeint ist — und wenn es ohnehin passt, dann nur fuer die Vorauswahl.
      // Ein `#contact-business`-Aufruf auf einer Reparaturseite behaelt seine Bedeutung.
      const abweichung = eintrag && (ziel === 'termin' || eintrag.art === ziel) ? eintrag : undefined;
      // `data-leistung` am Link schlaegt die Seitenableitung (2026-09-16): Auf
      // `/fahrzeugaufbereitung-leipzig` stehen fuenf Preiskarten — jede meint ihr eigenes Paket.
      // `''` heisst ausdruecklich „keine Vorauswahl".
      oeffnen(abweichung?.art ?? ziel, link.dataset.leistung ?? abweichung?.vorauswahl);
    };
    document.addEventListener('click', beiKlick);
    return () => document.removeEventListener('click', beiKlick);
  }, [oeffnen]);

  // ------------------------------------ Escape, Fokusfalle, Scroll sperren ----
  useEffect(() => {
    if (!offen) return;

    // Lenis mitanhalten: Ein reines `overflow: hidden` auf <body> haelt den
    // Smooth-Scroller nicht auf, der Hintergrund liefe unter dem Dialog weiter.
    const lenis = getLenis();
    lenis?.stop();
    const vorherigerUeberlauf = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Videos hinter dem Weichzeichner anhalten, sonst rechnet er jedes Videobild neu (R35, lib/hintergrundVideos.ts).
    hintergrundVideosAnhalten();

    const beiTaste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        schliessen();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const ziele = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOKUSSIERBAR)).filter(
        (el) => el.offsetParent !== null
      );
      if (ziele.length === 0) return;
      const erstes = ziele[0];
      const letztes = ziele[ziele.length - 1];
      if (e.shiftKey && document.activeElement === erstes) {
        e.preventDefault();
        letztes.focus();
      } else if (!e.shiftKey && document.activeElement === letztes) {
        e.preventDefault();
        erstes.focus();
      }
    };
    document.addEventListener('keydown', beiTaste);

    const fokus = window.setTimeout(() => schliessenRef.current?.focus(), 60);

    return () => {
      document.removeEventListener('keydown', beiTaste);
      window.clearTimeout(fokus);
      document.body.style.overflow = vorherigerUeberlauf;
      lenis?.start();
      hintergrundVideosFreigeben();
      // Fokus zurueck an den Ausloeser. Ohne das landet er am Seitenanfang, und wer mit
      // der Tastatur arbeitet, muss sich seinen Platz neu suchen.
      ausloeserRef.current?.focus?.();
    };
  }, [offen, schliessen]);

  return (
    <AnfrageDialogContext.Provider value={{ oeffnen, schliessen, offen }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {offen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] overflow-y-auto bg-[rgb(var(--cc-carbon-rgb)/0.55)] backdrop-blur-sm"
                onClick={(e) => {
                  // Alles ausserhalb des Panels schliesst. Bewusst NICHT
                  // `e.target === e.currentTarget`: Seit die Ausrichtung in einem eigenen
                  // Zwischenelement steckt, waeren Klicks daneben sonst wirkungslos.
                  if (!panelRef.current?.contains(e.target as Node)) schliessen();
                }}
              >
                {/*
                  ⚠️ DIESES ZWISCHENELEMENT IST NICHT DEKORATIV. Zuerst stand
                  `flex items-end sm:items-center` direkt auf dem scrollenden Overlay.
                  Bei einem Panel, das hoeher ist als der Viewport, laeuft der Ueberschuss
                  dann nach OBEN aus dem Container — und dorthin kann man nicht scrollen.
                  Gemessen auf 390x844: Panel 1371px hoch, Oberkante bei -527px,
                  `scrollHeight === clientHeight`, der Formularkopf war unerreichbar.

                  Die Ausrichtung gehoert deshalb in ein eigenes Kind mit `min-h-full`:
                  Das Overlay scrollt, das Kind richtet aus. Kurze Inhalte bleiben unten
                  bzw. mittig, lange werden vollstaendig erreichbar.
                */}
                <div className="flex min-h-full items-end justify-center p-0 sm:items-center sm:p-6">
                <motion.div
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={art ? formularTitel[art] : 'Anfrage stellen'}
                  initial={{ opacity: 0, y: 24, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full max-w-2xl"
                >
                  <button
                    ref={schliessenRef}
                    type="button"
                    onClick={schliessen}
                    aria-label="Anfrage schließen"
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-950 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                  {art === null ? (
                    /* Schritt 1: Anliegen waehlen. Bewusst drei gleichwertige Karten statt
                       einer Auswahlliste — die Beschreibung unter dem Titel beantwortet die
                       eigentliche Frage („gehoert mein Fall hier rein?"), und ein Klick
                       genuegt. */
                    <div className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-xl md:p-10">
                      <span className="mb-3 block text-xs font-bold uppercase tracking-[0.24em] text-blue-600">Anfrage</span>
                      <h2 className="pr-10 text-2xl font-bold leading-tight tracking-tight text-gray-950 md:text-3xl">
                        Worum geht es?
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
                        Wählen Sie Ihr Anliegen. Danach fragen wir nur ab, was dafür wirklich
                        gebraucht wird. Für akute Schadenfälle ist der Anruf unter{' '}
                        <a href="tel:+493412617790" className="font-semibold text-gray-950 underline-offset-2 hover:underline">
                          0341 - 261 77 90
                        </a>{' '}
                        oft der schnellste Weg.
                      </p>
                      <div className="mt-8 space-y-3">
                        {ANLIEGEN.map((a) => {
                          const hervor = vorgeschlagen === a.kind;
                          // Seit 2026-09-16 (Backlog 2.23): „Schaden melden" ist ein Link zur
                          // Schadenseite auf reparatur.info, kein Schritt ins eigene Formular.
                          // Ein Klick genuegt; der Dialog schliesst dabei, damit er nicht
                          // offen wartet, wenn man aus dem neuen Tab zurueckkommt.
                          const extern = a.kind === 'schaden' && SCHADENMELDUNG_EXTERN;
                          const klassen = `flex w-full items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-all ${
                            hervor
                              ? 'border-blue-300 bg-blue-50/60 text-gray-950'
                              : 'border-gray-200 bg-white text-gray-950 hover:border-blue-200 hover:bg-gray-50'
                          }`;
                          const inhalt = (
                            <>
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 text-blue-600">
                                {a.icon}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-bold leading-tight">{a.label}</span>
                                <span className="mt-1 block text-xs text-gray-600">
                                  {extern ? `${a.beschreibung}, über ${SCHADENMELDUNG_PORTAL}` : a.beschreibung}
                                </span>
                              </span>
                              {/* Auf schmalen Geraeten ausgeblendet: Gemessen bei 375 px
                                  draengt das Etikett die Beschreibung in einen Umbruch und
                                  macht die Karte 13 px hoeher als die anderen. Die
                                  Hervorhebung traegt die Aussage ohnehin ueber Rahmen und
                                  Flaeche — das Etikett ist die Beschriftung dazu, nicht
                                  die Information selbst. */}
                              {hervor && (
                                <span className="hidden shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-600 sm:inline">
                                  Vorgeschlagen
                                </span>
                              )}
                              {extern && (
                                <span className="shrink-0 text-blue-600">
                                  <ExternMarke href={SCHADENMELDUNG_URL} groesse={16} />
                                </span>
                              )}
                            </>
                          );
                          return extern ? (
                            <a
                              key={a.kind}
                              href={SCHADENMELDUNG_URL}
                              {...externAttribute(SCHADENMELDUNG_URL)}
                              onClick={schliessen}
                              className={klassen}
                            >
                              {inhalt}
                            </a>
                          ) : (
                            <button key={a.kind} type="button" onClick={() => setArt(a.kind)} className={klassen}>
                              {inhalt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Rueckweg. Ohne ihn muesste jemand, der sich vergriffen hat, das
                          Fenster schliessen und den Aufruf neu suchen.
                          RECHTS neben dem Schliessen-Knopf, nicht links: Links oben sitzt
                          die Kopfzeile des Formulars (Eyebrow-Pille bei p-6/p-10) — ein
                          Knopf bei `left-4 top-4` laege darueber. Oben rechts ist frei. */}
                      <button
                        type="button"
                        onClick={zurueckZurAuswahl}
                        className="absolute right-16 top-4 z-10 inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 text-xs font-bold text-gray-700 shadow-sm transition-colors hover:bg-gray-950 hover:text-white"
                      >
                        <ArrowLeft size={14} />
                        Zurück
                      </button>
                      {/* Absicherung: Kommt `schaden` doch als Auswahl an, steht die
                          Uebergabe statt des abgeschalteten Formulars da. */}
                      {art === 'schaden' && SCHADENMELDUNG_EXTERN ? (
                        <SchadenUebergabe imDialog />
                      ) : (
                        <RequestForm kind={art} vorauswahl={vorauswahl} />
                      )}
                    </>
                  )}
                </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </AnfrageDialogContext.Provider>
  );
};

export default AnfrageDialogProvider;
