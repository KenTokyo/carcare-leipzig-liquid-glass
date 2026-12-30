import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { getLenis } from '../hooks/useSmoothScroll';
import { ExternMarke, externAttribute, istExtern } from './ExternerLink';
import KiMarke from './KiMarke';
import BereichsPlakette from './BereichsPlakette';
import PhotoBackdrop from './PhotoBackdrop';
import type { Bereich } from '../data/services';
import { standSchon } from '../lib/erstaufbau';

/**
 * Gemeinsame Mechanik der scroll-gepinnten Prozess-Sektionen.
 *
 * Am 2026-07-22 aus `AccidentDamageSection` extrahiert, weil die Autoaufbereitung dieselbe
 * Darstellung bekommen sollte. Bewusst EINE geteilte Komponente statt Copy-Paste: so sind
 * Layout, Scroll-Animation, Crossfade, Fortschritts-Dots und Full-Bleed-Hintergrund garantiert
 * identisch — und bleiben es auch bei kuenftigen Aenderungen (genau wie beim geteilten
 * `ExpandingCardAccordion` von Leistungsuebersicht + Expertise).
 *
 * Verhalten unveraendert uebernommen: 100vh-Buehne per nativem `position: sticky` gepinnt,
 * Fortschritt window-basiert gemessen (`useScrollProgress`), Karten per Feder leicht gedaempft.
 */

export interface ProcessStepCard {
  /** Zweistellige Schrittnummer, z. B. „01". Dient zugleich als React-Key -> muss eindeutig sein. */
  n: string;
  title: string;
  description: string;
  /** Hintergrundfoto der Karte (WebP in /public/assets/kacheln). */
  image: string;
  /** Aussagekraeftiger Alt-Text (SEO §3.3) — beschreibt das konkrete Motiv. */
  imageAlt: string;
  /** Optionaler CTA IN der Karte — nur wo er echten Nutzen bringt (z. B. Einstiegsschritt). */
  cta?: { label: string; href: string };
}

export interface ProcessSectionCta {
  label: string;
  href: string;
  /** Optionales Icon VOR dem Label (sonst steht rechts ein Pfeil). */
  icon?: React.ReactNode;
}

interface ScrollPinnedProcessProps {
  /** Anker-Id der Sektion (z. B. „unfall-schaden"). */
  id: string;
  /** Id der h2 fuer `aria-labelledby` — muss seitenweit eindeutig sein. */
  headingId: string;
  badgeIcon: React.ReactNode;
  badgeLabel: string;
  heading: string;
  intro: string;
  steps: ProcessStepCard[];
  /** Sektions-CTAs (Desktop). Auf Mobile deckt die fixierte Bottom-Nav dieselben Aktionen ab. */
  ctas?: ProcessSectionCta[];
  /** „Care" oder „Repair" neben der Kopfzeile (Backlog 6.8). */
  bereich?: Bereich | null;
}

// Weiche Crossfade-Ueberlappung an den Intervallgrenzen (kein harter Cut).
const OVERLAP = 0.06;

/**
 * „Ablauf überspringen" als dezenter Textlink (Backlog 6.3): kein Rahmen, keine Flaeche, kleine Versalien in
 * `gray-700`; beim Zeigen blau mit Unterstrich. Die 48 px Trefferflaeche bleiben (`min-h-12`), nur unsichtbar.
 */
const UEBERSPRINGEN_KLASSE =
  'inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-700 underline-offset-4 transition-colors hover:text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';

/**
 * CarCare-Logo-Siegel (statisches WebP, kein Autoplay-Video): identisch zum
 * ExpandingCardAccordion, damit die Karten sich einheitlich anfuehlen.
 */
const logoMarkSrc = '/assets/carcare-center-logo.webp';

/**
 * Eine Prozess-Karte. Leitet aus dem (gefederten) Scroll-Progress ihr eigenes
 * Opacity-/Y-Intervall ab. Erste Karte startet sichtbar (progress 0), letzte bleibt
 * bis zum Ende. Dazwischen Trapez-Rampe [0,1,1,0].
 */
const ProcessCard: React.FC<{
  step: ProcessStepCard;
  index: number;
  /** Gesamtzahl der Karten — bestimmt die Intervallbreite je Karte. */
  total: number;
  progress: MotionValue<number>;
  /** Nur die aktive Karte ist bedienbar — sonst waere der CTA der unsichtbaren (opacity 0)
   *  Karten weiterhin klick- und per Tab fokussierbar. */
  isActive: boolean;
}> = ({ step, index, total, progress, isActive }) => {
  const stepSize = 1 / total;
  const start = index * stepSize;
  const end = (index + 1) * stepSize;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const range = isFirst
    ? [0, end - OVERLAP, end + OVERLAP]
    : isLast
      ? [start - OVERLAP, start + OVERLAP, 1]
      : [start - OVERLAP, start + OVERLAP, end - OVERLAP, end + OVERLAP];
  const opacityOut = isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0];
  const yOut = isFirst ? [0, 0, -28] : isLast ? [28, 0, 0] : [28, 0, 0, -28];

  const opacity = useTransform(progress, range, opacityOut);
  const y = useTransform(progress, range, yOut);

  return (
    <motion.article
      style={{ opacity, y }}
      className={`absolute inset-0 overflow-hidden rounded-[2rem] shadow-[0_26px_60px_-32px_rgb(var(--cc-carbon-rgb)/0.55)] ${
        isActive ? '' : 'pointer-events-none'
      }`}
    >
      {/* Layer 1 – Hintergrundfoto (pro Schritt eigenes Motiv, wie Leistungsuebersicht) */}
      <img
        src={step.image}
        alt={step.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Layer 2 – Verlauf von unten: Tiefe + Halt fuer die Textbox; die Bildoberkante bleibt
          „klar" sichtbar. Dazu die Vignette ringsum. Beide seit 2026-09-24 im Schwarzblau der
          Zielgruppenkarten statt in Carbon — dieselbe Behandlung wie im `ExpandingCardAccordion`
          (Wunsch des Users: alle Karten der Startseite). Der Verlauf ist etwas schwaecher als der
          fruehere Carbon-Verlauf (0,5), weil die Vignette die Unterkante mitfaerbt. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--cc-cta-blue-rgb)/0.42)] via-[rgb(var(--cc-cta-blue-rgb)/0.08)] to-transparent"
      />
      <div aria-hidden="true" className="cc-karten-vignette absolute inset-0" />

      {/* Layer 3 – weisse Textbox im ExpandingCardAccordion-Design: Kicker (Schritt-Nr.) +
          Titel mit blauem Punkt + Beschreibung. Unten verankert, Breite gedeckelt -> das Foto
          bleibt oben/rechts sichtbar.
          OHNE `backdrop-blur` (2026-10-05): Hinter 92 % deckendem Weiss war der Weichzeichner unsichtbar, kostete aber
          Rechenzeit beim Scrollen. Und weil die Schritt-Karten ueberblenden, sprang er am Ende jeder Ueberblendung an
          (ein- oder ausblendender Vorfahr schaltet `backdrop-filter` ab). Gefunden per Glas-Pruefung, siehe
          docs/performance/tasks/2026-10-05-ruckeln-und-cta-glas-tasks.md.
          GLEICH HOCH UNTER 1024 PX (2026-10-16): Die Kachel ist mindestens so hoch wie die hoechste des Ablaufs
          (`--kachel-hoehe`, gemessen in `ScrollPinnedProcess` am Inhalt `data-kachel-inhalt`, plus Innenabstand
          p-5 bzw. p-6). Unten verankert, wachsen kuerzere nach oben: Beim Ueberblenden steht die weisse Flaeche still,
          nur der Text wechselt. Ab 1024 px wie bisher (dort traegt Schritt 1 seinen Knopf). */}
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[rgb(255_255_255/0.92)] p-5 shadow-[0_10px_30px_-18px_rgb(var(--cc-carbon-rgb)/0.5)] max-lg:min-h-[calc(var(--kachel-hoehe,0px)+2.5rem)] sm:right-auto sm:max-w-[68%] sm:p-6 sm:max-lg:min-h-[calc(var(--kachel-hoehe,0px)+3rem)] lg:max-w-[380px]">
        <div data-kachel-inhalt="">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
          Schritt {step.n}
        </span>
        <h3 className="mt-1.5 text-xl font-bold leading-tight tracking-tight text-gray-950 md:text-2xl">
          {step.title}
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-blue-600 align-top"
          />
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-gray-600 md:text-base">{step.description}</p>
        {/* Optionaler Karten-CTA. `tabIndex -1`, solange die Karte nicht aktiv ist — sonst liesse
            sich der unsichtbare Link per Tab-Taste erreichen.
            ERST AB 1024 PX (User, 2026-10-16: Die Textkachel von Schritt 1 „Schaden melden“ war mobil hoeher als die der
            Schritte 2 bis 5, weil nur sie einen Knopf traegt; im Aufbereitungsablauf ebenso Schritt 2 „Termin anfragen“).
            Unter 1024 px steht dieselbe Aktion dauerhaft in der festen Leiste unten (`MobileStickyCTA`: „Schaden“,
            „Termin“). Der Link bleibt im HTML. */}
        {step.cta && (
          <a
            href={step.cta.href}
            {...externAttribute(step.cta.href)}
            tabIndex={isActive ? 0 : -1}
            className="cc-gradient-button mt-4 hidden items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold text-white lg:inline-flex"
          >
            {step.cta.label}
            {istExtern(step.cta.href) ? <ExternMarke href={step.cta.href} groesse={15} /> : <ArrowRight size={15} />}
          </a>
        )}
        </div>
      </div>

      {/* Logo-Siegel unten rechts – erst ab sm (auf Mobile spannt die Textbox voll -> wuerde
          ueberlappen). Gleiches Siegel wie in der Leistungsuebersicht. */}
      <span className="absolute bottom-4 right-4 hidden h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-gray-200 sm:flex lg:h-14 lg:w-14">
        <img
          src={logoMarkSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>
    </motion.article>
  );
};

const ScrollPinnedProcess: React.FC<ScrollPinnedProcessProps> = ({
  id,
  headingId,
  badgeIcon,
  badgeLabel,
  heading,
  intro,
  steps,
  ctas = [],
  bereich,
}) => {
  const trackRef = useRef<HTMLElement>(null);
  const stepSize = 1 / steps.length;
  // War der Ablauf schon vor der App zu sehen (Startseite ohne Vorhang), steht sein Foto sofort da (lib/erstaufbau.ts).
  const [stand] = useState(() => standSchon(id));

  // Fortschritt (0..1) window-basiert ueber den Track messen — treibt AUSSCHLIESSLICH die
  // Karten-Sequenz + Fortschritts-Dots. Der Pin selbst laeuft ueber natives `position: sticky`:
  // compositor-getrieben und damit frei von JS-Frame-Lag. Fruehere Fassung pinnte per Transform;
  // der rAF-gedrosselte Progress hinkte dem Scroll einen Frame nach → der statische Kopf
  // „bounc*te" mit. Behoben, seit `<main>` `overflow: clip` statt `hidden` traegt.
  const progress = useScrollProgress(trackRef, { distance: 'through' });

  // Karten leicht federn → smoothe, ruckelfreie Ein-/Ausblendungen (darf minimal nachlaufen).
  // Backlog 3.1: Auf Touchgeraeten straffer. Beim Fingerscrollen wird schneller und
  // ruckartiger bewegt als mit dem Rad; die weichere Feder wirkte dort als Nachlauf
  // („die Karte kommt zu spaet"). Auf dem Desktop bleibt sie, weil die Daempfung dort
  // genau das Ruckeln nimmt, wegen dem sie eingebaut wurde.
  const grob = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches,
    []
  );
  const cardProgress = useSpring(progress, grob
    ? { stiffness: 260, damping: 34, mass: 0.25 }
    : { stiffness: 140, damping: 30, mass: 0.4 });

  /**
   * Gleich hohe Textkacheln unter 1024 px (2026-10-16, siehe `ProcessCard`): die hoechste natuerliche Inhaltshoehe
   * aller Schritte als `--kachel-hoehe` an die Buehne. Gemessen wird der Inhalt (`data-kachel-inhalt`), nicht die
   * Kachel, sonst hielte die Mindesthoehe sich selbst fest und schrumpfte nach einer Drehung ins Querformat nie wieder.
   * ResizeObserver statt einmaligem Messen: Schrift laedt nach, Fensterbreite aendert sich.
   * `useLayoutEffect`: So misst er noch vor dem ersten Bild. Bis 2026-12-29 stand die Kachel ein Bild lang 25 px zu niedrig da.
   */
  const buehneRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const buehne = buehneRef.current;
    if (!buehne || typeof ResizeObserver === 'undefined') return;
    const inhalte = [...buehne.querySelectorAll<HTMLElement>('[data-kachel-inhalt]')];
    const beobachter = new ResizeObserver(() => {
      const hoechste = Math.max(0, ...inhalte.map((el) => el.offsetHeight));
      buehne.style.setProperty('--kachel-hoehe', `${hoechste}px`);
    });
    inhalte.forEach((el) => beobachter.observe(el));
    return () => beobachter.disconnect();
  }, [steps]);

  // Aktiver Karten-Index fuer Fortschrittsanzeige, Hintergrundfoto und Bedienbarkeit (re-rendert nur bei Wechsel).
  const [active, setActive] = useState(0);
  useEffect(() => {
    const zeige = (v: number) => {
      const i = Math.min(steps.length - 1, Math.max(0, Math.floor(v / stepSize)));
      setActive((prev) => (prev === i ? prev : i));
    };
    // Neu geladen mitten im Ablauf: Der Browser hat schon vor der App an die alte Stelle gescrollt (seit 2026-12-29 steht der
    // Inhalt da, lib/erstaufbau.ts). Ein weiteres Scroll-Ereignis kommt dann nicht.
    zeige(progress.get());
    return progress.on('change', zeige);
  }, [progress, steps.length, stepSize]);

  /**
   * „Ablauf überspringen" (Backlog 5.13, Meeting 2026-09-25): Die gepinnte Strecke ist gewollt, aber
   * aus Andrés Umfeld kam, man muesse „scrollen, scrollen, scrollen" — Aeltere koennten an einen
   * Fehler denken. Der Knopf fuehrt hinter den Ablauf zur naechsten Sektion.
   *
   * UEBER LENIS, nicht nativ: Ein `window.scrollTo` arbeitete gegen dessen Interpolation (dieselbe
   * Lehre wie beim Anker-Sprung in App.tsx und der Suche); `-88` = Hoehe der schwebenden Navigation.
   * Danach bekommt die Zielsektion den Fokus, damit Tastatur und Vorlesegeraet dort weitermachen und
   * nicht im uebersprungenen Ablauf stehen bleiben.
   */
  const ueberspringen = () => {
    const track = trackRef.current;
    if (!track) return;
    const ziel = track.nextElementSibling instanceof HTMLElement ? track.nextElementSibling : null;
    const lenis = getLenis();
    const fokussieren = () => {
      if (!ziel) return;
      if (!ziel.hasAttribute('tabindex')) ziel.setAttribute('tabindex', '-1');
      ziel.setAttribute('data-sprungziel', '');
      ziel.focus({ preventScroll: true });
    };
    if (ziel) {
      if (lenis) lenis.scrollTo(ziel, { offset: -88, onComplete: fokussieren });
      else {
        window.scrollTo({ top: ziel.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' });
        window.setTimeout(fokussieren, 700);
      }
      return;
    }
    // Kein Nachbar (letzte Sektion eines Wrappers): ans Ende der Strecke.
    const ende = track.getBoundingClientRect().bottom + window.scrollY;
    if (lenis) lenis.scrollTo(ende);
    else window.scrollTo({ top: ende, behavior: 'smooth' });
  };

  return (
    // Track: 100vh Scrollweg je Karte. Bewusst als Inline-Style statt Tailwind-Klasse — so
    // waechst die Hoehe automatisch mit `steps.length` mit. (Zuvor hartcodiert: eine zusaetzliche
    // Karte haette sich sonst denselben Scrollweg geteilt und jede Karte zu wenig Strecke bekommen.)
    <section
      ref={trackRef}
      id={id}
      data-auftritt={id}
      aria-labelledby={headingId}
      className="relative bg-white"
      // Backlog 3.1: `svh` statt `vh`. Auf dem Telefon rechnet `vh` die ein- und
      // ausfahrende Browserleiste mit — die Trackhoehe aendert sich also MITTEN im
      // Scrollen, und der Fortschritt springt genau dann, wenn die Leiste umschaltet.
      // Dieselbe Lehre wie bei `BackdropLayout` (dort seit 2026-08 `100svh`), hier war
      // sie noch nicht nachgezogen. `svh` = kleinste Viewporthoehe, aendert sich nicht.
      style={{ height: `${steps.length * 100}svh` }}
    >
      {/* Sticky-Pin: die 100vh-Buehne haftet am Viewport-Top, bis der Track durch ist.
          Compositor-getrieben → der linke Kopf steht absolut still, kein Bounce beim Scrollen. */}
      {/* `max-lg:overflow-hidden` (seit 2026-10-18): schneidet die weisse Flaeche hinter dem Kopf (`.cc-ablauf-kopf`) an der
          Buehnenoberkante ab; sie reicht bewusst zu weit nach oben, weil der Kopf senkrecht mittig steht. */}
      <div className="sticky top-0 h-[100svh] px-6 max-lg:overflow-hidden">
        {/* Full-Bleed-Hintergrund: Foto der AKTIVEN Karte ueber die gesamte (gepinnte) Sektion —
            1:1 dieselbe Veil-/Transparenz-Anordnung + Crossfade wie ServiceGrid. Rein visueller
            Layer HINTER dem Content. `-z-10` bleibt im Stacking-Context der Sticky-`div` (sticky
            erzeugt ihn) → hinter Header+Karten, ueber dem weissen Section-Bg.
            SEIT 2026-10-16 `PhotoBackdrop` statt einer Kopie seiner drei Ebenen, und AUCH MOBIL (User: das Foto „auch in
            der mobilen Ansicht“, wie am Desktop). Bis dahin nur ab `lg`, weil die Desktop-Ebenen auf Kopf links und Karte
            rechts abgestimmt sind; unter 1024 px gilt eine eigene Fassung (`mobil="flaeche"`: die Buehne ist selbst
            fensterhoch). SEIT 2026-10-18 OHNE SCHLEIER UEBER DEM KOPF (User: „so wie bei den Karten“, R30): Das Foto traegt
            nur den leichten Schleier der Karten, der Kopf steht auf deckendem Weiss (`.cc-ablauf-kopf` unten).
            Keine Rundung: Die Buehne laeuft randlos. */}
        <PhotoBackdrop image={steps[active].image} steht={stand} className="" mobil="flaeche" />

        <div className="container relative mx-auto flex h-full flex-col justify-center gap-8 lg:flex-row lg:items-center lg:gap-14">
          {/* Links/oben: statischer Header + CTAs + Fortschritt. `cc-ablauf-kopf`: mobil deckend weiss dahinter, bis zur
              Schrittkarte auslaufend (styles/textschutz.css), damit kein Foto hinter dem Text steht. */}
          <div className="cc-ablauf-kopf lg:w-[45%]">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-3 rounded-full border border-blue-200 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-blue-600">
                {badgeIcon}
                {badgeLabel}
              </div>
              <BereichsPlakette bereich={bereich} className="py-1.5" />
            </div>
            <h2
              id={headingId}
              className="text-2xl font-bold leading-tight tracking-tight text-gray-950 sm:text-3xl md:text-5xl"
            >
              {heading}
            </h2>
            {/* Intro nur ab Desktop – auf Mobile zaehlt jeder vertikale Pixel (Pin = h-screen). */}
            <p className="mt-5 hidden max-w-xl text-base leading-relaxed text-gray-600 md:text-lg lg:block">
              {intro}
            </p>

            {/* Fortschritts-Indikator (Dots + Zaehler, folgen dem aktiven Schritt).
                „ABLAUF ÜBERSPRINGEN" (5.13, seit 6.3 dezent): Im Meeting 2026-09-28 wollte Ali es „sehr dezent auf
                der rechten Seite" statt als Knopf neben den Punkten. Deshalb ein TEXTLINK ohne Rahmen und Flaeche,
                bleibt aber beschriftet (Vorgabe des Users) und 48 px hoch (SEO-GEO §2.3). Unterhalb `lg` rechts in
                dieser Zeile, ab `lg` unten rechts an der Buehne (zweiter Knopf weiter unten). Nur einer ist je
                Breite sichtbar; der andere ist `display: none` und damit auch fuer Vorlesegeraete nicht da. */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5" aria-hidden="true">
                {steps.map((s, i) => (
                  <span
                    key={s.n}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active ? 'w-9 bg-blue-600' : 'w-2.5 bg-blue-200'
                    }`}
                  />
                ))}
                {/* `whitespace-nowrap`: Mit „Überspringen" rechts daneben brach der Zaehler auf 390 px in
                    „01 /" und „05" um (Bildschirmfoto 2026-09-28). */}
                <span className="ml-2 whitespace-nowrap text-xs font-bold tracking-wide text-gray-600">
                  {steps[active].n} / {String(steps.length).padStart(2, '0')}
                </span>
              </div>
              <button type="button" onClick={ueberspringen} className={`${UEBERSPRINGEN_KLASSE} lg:hidden`}>
                Überspringen
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </div>

            {/* CTAs nur ab Desktop – auf Mobile deckt die fixierte Bottom-Nav (Anrufen/Schaden/
                Termin) dieselben Aktionen ab; hier wuerden sie nur den Pin-Viewport sprengen. */}
            {ctas.length > 0 && (
              <div className="mt-8 hidden gap-3 lg:flex lg:flex-row lg:flex-wrap">
                {ctas.map((cta) => (
                  <a
                    key={cta.href}
                    href={cta.href}
                    {...externAttribute(cta.href)}
                    className="cc-gradient-button inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-sm font-bold text-white"
                  >
                    {cta.icon}
                    {cta.label}
                    {istExtern(cta.href) ? <ExternMarke href={cta.href} groesse={16} /> : !cta.icon && <ArrowRight size={16} />}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Rechts/unten: Karten-Buehne. Karten liegen gestapelt (absolute) und blenden
              je nach Scroll nacheinander ein/aus. Feste Hoehe = Platz fuer die absolute Ebene. */}
          <div ref={buehneRef} className="relative h-[300px] w-full sm:h-[340px] lg:h-[380px] lg:w-[55%]">
            {steps.map((step, i) => (
              <ProcessCard
                key={step.n}
                step={step}
                index={i}
                total={steps.length}
                progress={cardProgress}
                isActive={i === active}
              />
            ))}
            {/* Kennzeichnung des gerade gezeigten Motivs — AN DER BUEHNE, nicht in der Karte.
                Die Karten blenden beim Schrittwechsel ineinander; eine mitblendende Plakette
                stand zeitweise bei 33 % Deckkraft und fiel damit unter den AA-Kontrast
                (gemessen mit `npm run kontrast`, drei Befunde). An der Buehne steht sie ruhig,
                folgt aber weiterhin dem aktiven Schritt. */}
            <KiMarke quelle={steps[active].image} className="right-4 top-4" />
          </div>

          {/* „Ablauf überspringen" ab `lg` (6.3): unten rechts am Inhaltsbereich, unter der Kartenbuehne. Dort liegt
              der weisse Rand des Hintergrundfotos, und ab `lg` gibt es keine feste Leiste am Fensterfuss. */}
          <button
            type="button"
            onClick={ueberspringen}
            className={`${UEBERSPRINGEN_KLASSE} absolute bottom-6 right-0 hidden lg:inline-flex`}
          >
            Ablauf überspringen
            <ArrowDown size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScrollPinnedProcess;
