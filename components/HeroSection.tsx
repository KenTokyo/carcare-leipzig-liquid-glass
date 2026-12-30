import React, { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { AlertTriangle, Award, CalendarClock, MapPin, PaintBucket, Users } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { STANDBILD, standSchon } from '../lib/erstaufbau';
import { SCHADEN_ZIEL } from '../data/schadenmeldung';
import { ExternMarke, externAttribute } from './ExternerLink';
import KiMarke from './KiMarke';

/**
 * Parallax-Reise in % der EBENENHOEHE. Herleitung (Ebene 120 %, `-top` -10 %):
 * Die Ebene ragt oben wie unten 10 % der Rahmenhoehe ueber. Damit an beiden Extremen
 * kein grauer Rand entsteht, muss die Reise <= 10 % der Rahmenhoehe bleiben; mit dem
 * projektueblichen 2-%-Deckungspuffer je Seite bleiben ±8 % der Rahmenhoehe
 * = 8/120 = ±6.67 % der Ebenenhoehe.
 * Aendern? Ebenenhoehe, `-top` UND diesen Wert immer gemeinsam neu herleiten.
 */
const PARALLAX_REISE_PROZENT = 6.67;

/**
 * Einblendung des Kopfblocks (Slogan, Ueberschrift, Text, CTAs).
 *
 * DIE DECKKRAFT STEHT AN JEDEM ELEMENT, NICHT AM BLOCK (2026-10-05). Bis dahin blendete der ganze Block von 0 auf 1 ein.
 * Chrome schaltet `backdrop-filter` aus, solange ein Vorfahr nicht voll deckt (der Vorfahr wird zur „Backdrop Root“,
 * der Weichzeichner sieht das Foto dahinter nicht mehr). Die Glas-CTAs zeigten deshalb 0,65 s lang das Foto scharf und
 * sprangen im letzten Bild auf milchiges Glas, sichtbar nach jedem Logo-Klick zurueck zur Startseite. Gemessen:
 * Block-Deckkraft 0,99 → Auto scharf durch die Buttons, 1 → Glas. Jetzt bewegt sich der Block nur (`y`, ein Transform ist
 * keine Backdrop Root), und jedes Element blendet sich selbst ein: Das Glas ist ab dem ersten Bild aktiv und wird
 * stufenlos sichtbar. Plan: docs/performance/tasks/2026-10-05-ruckeln-und-cta-glas-tasks.md.
 * ⚠️ Kein `opacity` an einen Vorfahren der CTAs haengen, auch nicht an die CTA-Zeile.
 */
const HERO_ZEIT = { duration: 0.65, ease: 'easeOut' } as const;
const EINBLENDEN = { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: HERO_ZEIT } as const;
/** Ohne Vorhang (zweiter Besuch, Neuladen, Link auf einen Abschnitt) steht der Kopf schon da, bevor die App kommt (lib/erstaufbau.ts). */
const STEHT = { ...EINBLENDEN, initial: false } as const;

/**
 * Vertrauensmerkmale an der Hero-Unterkante. Uebernommen aus der frueher eigenstaendigen
 * `TrustBar`-Sektion, die dafuer am 2026-07-22 aufgeloest wurde (User-Vorgabe, Referenz-Layout:
 * Logo-Leiste am Fuss des Heros). Ausschliesslich harte Fakten (SEO-GEO §4.3), Wortlaut aus den
 * Projekt-USP-Bausteinen. Nach dem Hero startet die Seite direkt mit der Leistungsuebersicht.
 *
 * Backlog 4.11 (2026-09-11): Bezeichnung „Kfz-Lackier- und Karosseriebauhandwerk". Das
 * „seit 1998" steht hier nicht mehr — es haette jetzt den Karosseriebau-Meister seit 1998
 * behauptet, der laut Chronik des Kunden erst 2013 dazukam (4.18, offene Frage R13). Das
 * Jahr steht weiterhin in der Subline direkt darueber und geht dem Hero nicht verloren.
 */
const trustFacts = [
  { icon: <Award size={18} />, label: 'Meisterbetrieb', sub: 'Kfz-Lackier- und Karosseriebauhandwerk' },
  { icon: <PaintBucket size={18} />, label: 'Glasurit-Lackpartner', sub: 'farbtongenaue Reparaturlackierung' },
  { icon: <Users size={18} />, label: 'Über 50 Mitarbeiter', sub: 'eingespielte Teams, klare Abläufe' },
  { icon: <MapPin size={18} />, label: 'Standort Leipzig', sub: 'An den Tierkliniken 42' },
];

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const steht = standSchon();
  const einblenden = steht ? STEHT : EINBLENDEN;

  // Vertikaler Bild-Parallax (skiper29 / „Siena"): das ueberformatige Bild zieht
  // langsamer als die Seite durch den overflow-hidden-Rahmen. Fortschritt robust
  // ueber die eigene Sektionshoehe gemessen (siehe useScrollProgress).
  //
  // ⚠️ STAERKE BEWUSST REDUZIERT (2026-07-20): Die Ebene war urspruenglich `h-[147%]`
  // (Reise ±14.6 %), nachgebaut nach der skiper29-Referenz. Preis war ein brutaler
  // Bildanschnitt, weil `object-cover` auf die hohe Ebene skaliert: Desktop nur 52 %
  // der Bildbreite sichtbar, mobil 33 % — und mobil zusaetzlich 0.52x Pixeldichte
  // (= sichtbar weichgezeichnet auf Retina). Jetzt `md:h-[120%]` → 64 % sichtbar.
  // Der Referenz-Look wich damit bewusst der Bildaussage. Messwerte + verworfene
  // Alternativen: docs/hero-bild-verlauf/tasks/2026-07-20-hero-bildausschnitt-optimierung-tasks.md
  //
  // MOBIL GANZ AUS: Dort ist der Rahmen extrem hochkant (AR ~0.36 gegen Bild-AR 0.75),
  // jede Ueberhoehung der Ebene kostet ueberproportional Bildbreite UND Schaerfe. Ebene
  // = Rahmenhoehe, Reise 0 → kein Ueberhang, kein Zuschnittverlust. Die Bewegung fehlt
  // auf kleinen Displays kaum, der Schaerfegewinn ist dagegen deutlich (0.52x → 0.76x).
  //
  // BEWUSST NICHT auf prefers-reduced-motion gegated: Windows meldet bei
  // deaktivierten „Animationseffekten" reduced-motion systemweit an alle Browser —
  // ein Gate toetet die Marken-Animation daher auch bei Nutzern ohne vestibulaeren
  // Bedarf. Die uebrige Site animiert konsistent ungegated (whileInView-Reveals,
  // ExpandingCardAccordion). Siehe mobile-accordion-animation-tasks.md, Phase 5.
  const progress = useScrollProgress(sectionRef);
  // 768px = Tailwinds `md` — deckungsgleich mit den `md:`-Klassen der Bild-Ebene unten.
  const istDesktop = useMediaQuery('(min-width: 768px)');
  const reise = istDesktop ? PARALLAX_REISE_PROZENT : 0;
  const parallaxY = useTransform(progress, [0, 1], [`${-reise}%`, `${reise}%`]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="home-heading"
      className="relative overflow-hidden bg-transparent"
    >
      <div className="hero-card-shell relative min-h-[92svh] overflow-hidden rounded-[1.45rem] bg-gray-950 md:min-h-[calc(100svh-2rem)] md:rounded-[1.75rem]">
      <div className="absolute inset-0">
        {/* Bild-Ebene. MOBIL: exakt Rahmenhoehe (`top-0 h-full`), keine Reise → kein
            Ueberhang, maximale Bildbreite und Schaerfe. AB `md`: 120 % Hoehe, vertikal
            zentriert (-10 %), sodass die Reise (±6.67 % der Ebene = ±8 % der Rahmenhoehe)
            an beiden Extremen den Rahmen voll deckt (~2 % Reserve je Seite).
            Die Verlaufs-Ebene darunter bleibt statisch.
            `md:-translate-y-[6.67%]` ist die Ausgangslage der Reise (`PARALLAX_REISE_PROZENT`) fuer die Zeit VOR der App: Das
            Foto im ausgelieferten HTML sitzt damit auf jedem Fenster sofort richtig. Sobald die App da ist, gewinnt ihr
            Inline-Transform. Der Prerender laesst den Inline-Transform deshalb weg, er kennt nur seine eigene Breite. */}
        <motion.div
          style={STANDBILD ? undefined : { y: parallaxY }}
          className="absolute inset-x-0 top-0 h-full will-change-transform md:-top-[10%] md:h-[120%] md:-translate-y-[6.67%]"
        >
          {/* Art Direction statt einem Bild fuer alles: Beide Quellen zeigen dasselbe Motiv
              (blauer Taycan nach der Aufbereitung + roter Unfallwagen), aber in eigenem Zuschnitt —
              Desktop als 21:9-Panorama (2400x1029), Mobile als Hochkant-Fassung (1744x2336).
              Ohne den Hochkant-Zuschnitt wuerde `object-cover` das Panorama im hochkanten
              Hero-Rahmen auf einen schmalen, stark gezoomten Streifen reduzieren.
              Weil beide dasselbe Motiv zeigen, gilt der `alt` unten fuer beide Quellen.
              Breakpoint 767px = Tailwinds `md`, passend zu den `md:`-Klassen der Sektion.
              AVIF ZUERST (2026-12-29): dasselbe Hochkant-Foto mit 178 statt 382 KB. Es ist am Handy das groesste Element, und
              dort zaehlt auf schwacher Leitung jedes Kilobyte (docs/startseite-ladezeit/). Beide erzeugt `npm run images`.
              ⚠️ Beim Tausch beide Dateien ersetzen; der Vorhang nimmt von selbst die, die der Browser hier waehlt (index.html). */}
          <picture>
            <source
              type="image/avif"
              media="(max-width: 767px)"
              srcSet="/assets/hero-leipzig-carcare-mobile.avif"
              width={1744}
              height={2336}
            />
            <source
              media="(max-width: 767px)"
              srcSet="/assets/hero-leipzig-carcare-mobile.webp"
              width={1744}
              height={2336}
            />
            <img
              src="/assets/hero-leipzig-carcare-desktop.webp"
              alt="Zwei Porsche Taycan in der Werkstatt des CarCare Center Leipzig: ein blauer Wagen nach der Aufbereitung, dahinter ein roter Wagen mit demontierter Front in der Unfallinstandsetzung"
              width={2400}
              height={1029}
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </picture>
        </motion.div>
        {/* EINZIGE Verdunkelungs-Ebene (User-Vorgabe 2026-07-20): radialer Schwarzverlauf mit
            Zentrum in der Ecke oben links — 94 % dort, 45 % in der Bildmitte, 0 % unten rechts.
            Ersetzt die frueheren zwei Ebenen (seitlicher `hero-copy-veil` + vertikaler
            `bg-gradient-to-t`). Definition inkl. Herleitung `circle` vs `ellipse` in index.css; unter 640 px Hoehe
            mit einem Zusatzstopp fuer die Unterzeile (styles/hero.css, R29). */}
        <div className="hero-radial-veil absolute inset-0" />
        {/* Dezentes Scrim von unten (2026-07-22, User-Vorgabe): gibt der Vertrauensleiste am
            Hero-Fuss Halt, ohne das Motiv insgesamt abzudunkeln. Bewusst nur das untere Drittel
            und mit weichem Auslauf — oben greift bereits das radiale Veil. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[rgb(var(--cc-carbon-rgb)/0.72)] via-[rgb(var(--cc-carbon-rgb)/0.3)] to-transparent"
        />
        {/* Kennzeichnung des Startmotivs. Oben rechts, weil dort weder die Navigation
            (endet bei ~88 px) noch die Ueberschrift oder die Vertrauensleiste liegen. */}
        <KiMarke quelle="/assets/hero-leipzig-carcare-desktop.webp" className="right-5 top-24 md:right-8 md:top-28" />
      </div>

      {/* Zwei Zonen: Kopfblock (vertikal zentriert, `flex-1`) und Vertrauensleiste an der
          Unterkante. Ab `md` ist der Kopfblock zusaetzlich HORIZONTAL zentriert (User-Vorgabe
          2026-07-22 nach Referenz-Layout). Auf Mobile bewusst linksbuendig: die H1 bricht dort
          auf ~5 Zeilen um, zentriert wirkt das unruhig und kostet Lesbarkeit.
          `min-h` statt fixer Hoehe -> die Sektion darf wachsen, wenn Inhalt + Leiste mehr
          Platz brauchen (wichtig auf kleinen Displays). */}
      {/* `pb-28` unterhalb `lg`: Die fixierte MobileStickyCTA (~83 px, `lg:hidden`) wuerde die
          Vertrauensleiste sonst anschneiden — genau das passierte im ersten Entwurf. Ab `lg`
          faellt die Leiste weg, dort reicht `pb-10`.
          NIEDRIGE TELEFONFENSTER (seit 2026-10-16, User: „In der iPhone 14 Pro Ansicht … sind die Buttons auf der
          Fußzeile der Hero Sektion“): Das reichte nur, solange der Inhalt ins Fenster passt. In Safari mit
          eingeblendeten Leisten bleiben dem iPhone 14 Pro 659 px, die Knoepfe verdeckten die Vertrauensleiste dort um
          84 px. Unter 800 px Hoehe ziehen `cc-hero-*` (styles/hero.css) die Abstaende zusammen, ohne etwas auszublenden.
          Unter 640 px Hoehe (iPhone SE und mini in Safari, R29, Variante a des Users) beginnt die Vertrauensleiste beim
          Laden knapp unter dem Fensterrand; der Kopfblock steht dann mittig zwischen Navigation und Knoepfen. */}
      <div className="cc-hero-rahmen container relative z-10 mx-auto flex min-h-[92svh] flex-col px-5 pb-28 pt-28 md:min-h-[calc(100svh-2rem)] md:px-8 md:pt-32 lg:pb-10 xl:px-10">
        {/* Nur Bewegung, keine Deckkraft: siehe EINBLENDEN oben. */}
        <motion.div
          initial={steht ? false : { y: 24 }}
          animate={{ y: 0 }}
          transition={HERO_ZEIT}
          className="cc-hero-kopf flex flex-1 flex-col justify-center py-6 md:items-center md:justify-start md:py-0 md:text-center"
        >
          {/* Bewusst OHNE Badges/Chips (2026-07-22, User-Vorgabe „komplett minimal"):
              Der Hero traegt nur H1, Subline, die zwei CTAs und die Vertrauensleiste unten.

              BACKLOG 2.4 — gekuerzt und neu gewichtet (2026-09-06):
              H1 von 75 auf 53 Zeichen, Subline von 165 auf 128. Der Hero nimmt damit
              spuerbar weniger Hoehe ein, was die Vorgabe war.

              WARUM DIESE REIHENFOLGE: Die H1 fuehrt jetzt mit „Unfallinstandsetzung,
              Karosserie und Lack" statt mit der Aufbereitung. Das folgt der Richtung
              aus 2.7 (Fahrzeugpflege geringer gewichten, Karosserie- und
              Lackierarbeiten aufnehmen) und bedient zugleich die suchstaerksten
              Begriffe des Gewerks — „Unfallinstandsetzung Leipzig",
              „Autolackierung Leipzig", „Karosserie Leipzig". Der Ort steht in der H1,
              nicht erst in der Subline (SEO-GEO §3.2, lokale Landingpage-Logik).

              WARUM DIE FRAGE WEG IST: „…? Wir kuemmern uns." kostete eine ganze Zeile
              fuer eine Aussage ohne Fakt. Die Subline traegt jetzt stattdessen die
              belegbaren Zahlen (1998, 3.500 m²) und die eigentliche
              Kaufentscheidung — „alles aus einer Hand". Antwort-zuerst statt Aufhaenger.

              SEIT 2026-09-28 (6.8) steht darueber der Slogan „We Care. We Repair." — er erledigt 2.7/2.8/3.36
              (ueber 5.4); diese Zeile ist seitdem der Untertitel und bleibt das <h1>. */}
          {/* `hyphens-auto`: „Unfallinstandsetzung," ist bei `text-4xl` breiter als ein
              Telefon. Gemessen am 2026-09-07 lief das Wort um 32 px (390 px), 62 px
              (360 px) und 102 px (320 px) aus dem Kasten — und wurde vom
              `overflow-hidden` der `hero-card-shell` STILL ABGESCHNITTEN, ohne dass die
              Seite horizontal scrollte. Die wichtigste Ueberschrift der Startseite war
              damit auf jedem Telefon unvollstaendig.
              Silbentrennung statt kleinerer Schrift: `<html lang="de">` steht, der
              Browser trennt „Unfall-instandsetzung" korrekt, und die Schriftgroesse
              bleibt die gestalterisch gewollte. `break-words` faengt zusaetzlich den
              Fall ab, dass ein Browser keine Trennmuster fuer Deutsch mitbringt. */}
          {/* SLOGAN „We Care. We Repair." (Backlog 6.8, Meeting 2026-09-28; ersetzt 5.4 und 5.5).
              Gross im Titelbild; die bisherige Ueberschrift steht darunter als Untertitel.

              WORTLAUT UND GESTALT (Seitendurchgang mit dem User): 2026-09-28 abends „WeCare.WeRepair.", Care und
              Repair OHNE farbigen Hintergrund, „einfach nur dezent mit der Schrift"; 2026-09-29 „zwischen dem We und
              dem Care bzw. dem Repair einen normalen Space". Nach dem Punkt steht ebenfalls ein normales Leerzeichen,
              sonst klebte „Care.We" zusammen. Bis 2026-09-28 stand hier „We Care and Repair" mit Plaketten in den
              Wagenfarben; die Farben tragen jetzt nur noch die kleinen Plaketten an den Leistungen.

              GESCHUETZTE LEERZEICHEN (`&nbsp;`) innerhalb der beiden Haelften: Bricht der Slogan (auf dem Handy), dann
              nur zwischen „We Care." und „We Repair.", nie als „We Care. We / Repair.". Am Desktop eine Zeile.
              `lang="en"`: Vorlesegeraete sprechen den Satz sonst deutsch aus.
              Kein <h1>: Die Ueberschrift muss das Seitenthema nennen (SEO-GEO §3.2), das tut die Zeile darunter. */}
          <motion.p
            {...einblenden}
            lang="en"
            // `md:text-5xl`: Bei 56 px stiess der Slogan auf 768 px an die KI-Plakette oben rechts (Bildschirmfoto
            // 2026-09-28); bei 48 px bleibt Abstand. Ab `lg` ist die Zeile breit genug fuer 72/96 px.
            className="max-w-5xl text-[2.6rem] font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.55)] sm:text-6xl md:text-5xl lg:text-7xl xl:text-8xl"
          >
            We&nbsp;Care. We&nbsp;Repair.
          </motion.p>

          {/* Die bisherige Ueberschrift als Untertitel (6.8) — bleibt das <h1> mit den Suchbegriffen und dem Ort.
              5.5 („Karosserie" nicht trennen): `hyphens-manual` statt `hyphens-auto`. In dieser Groesse passt
              „Unfallinstandsetzung," auch auf 320 px in eine Zeile; die Trennung war nur bei 36 px Schrift noetig. */}
          <motion.h1
            {...einblenden}
            id="home-heading"
            className="mt-6 max-w-3xl break-words text-xl font-bold leading-snug tracking-tight text-white [hyphens:manual] drop-shadow-[0_2px_18px_rgb(0_0_0/0.6)] sm:text-2xl md:mt-7 md:text-3xl"
          >
            Unfallinstandsetzung, Karosserie und Lack in Leipzig.
          </motion.h1>

          <motion.p
            {...einblenden}
            className="mt-4 max-w-2xl text-base leading-relaxed text-gray-200 drop-shadow-[0_1px_12px_rgb(0_0_0/0.5)] md:mt-5 md:text-xl"
          >
            Meisterbetrieb seit 1998. Auf über 3.500 m² übernehmen wir Reparatur, Lackierung und Fahrzeugaufbereitung, alles aus einer Hand.
          </motion.p>

          {/* CTAs erst ab `lg` — bewusst der Gegenpart zur `MobileStickyCTA`, die `lg:hidden` ist.
              Unterhalb 1024 px bietet die fixierte Bottom-Leiste dieselben zwei Ziele
              (`#contact-schaden`, `#contact-termin`) PLUS „Anrufen", ist ab Sekunde null sichtbar
              und liegt in der Daumenzone. Beides gleichzeitig hiesse: dieselbe Aktion doppelt im
              Blickfeld (fuenf CTAs auf einem Screen) und ~176 px verschenkte Hoehe.
              ⚠️ Die beiden Breakpoints gehoeren zusammen: Aendert sich `lg:hidden` in
              MobileStickyCTA, muss dieses `lg:flex` mitwandern — sonst entsteht entweder erneut
              die Dopplung oder ein Bereich ganz ohne CTA.
              `hidden` statt Entfernen: die `<a href>` bleiben im HTML und damit crawlbar
              (SEO-GEO §4.4 interne Verlinkung), die Sticky-Bar nutzt dagegen JS-`<button>`. */}
          <div className="mt-9 hidden flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex lg:justify-center">
            {/* Die Buttons blenden sich SELBST ein (EINBLENDEN): Ihre eigene Deckkraft laesst den Weichzeichner aktiv. */}
            <motion.a
              {...einblenden}
              href={SCHADEN_ZIEL}
              {...externAttribute(SCHADEN_ZIEL)}
              className="cc-glass-button inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-sm font-bold text-white"
            >
              <AlertTriangle size={18} />
              Schaden melden
              <ExternMarke href={SCHADEN_ZIEL} groesse={16} />
            </motion.a>
            <motion.a
              {...einblenden}
              href="/kontakt#contact-termin"
              className="cc-glass-button inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-sm font-bold text-white"
            >
              <CalendarClock size={18} />
              Termin für Aufbereitung anfragen
            </motion.a>
          </div>
        </motion.div>

        {/* Vertrauensleiste am Hero-Fuss (ersetzt die frueher eigenstaendige TrustBar-Sektion).
            Weisse Schrift liegt auf dem Foto -> `drop-shadow` je Zeile + duenne Trennlinie
            als optischer Halt. Mobile 2x2, ab `md` eine zentrierte Reihe.
            `data-erster-bildschirm`: muss beim Laden ganz und unverdeckt im Fenster stehen oder ganz knapp darunter
            beginnen (unter 640 px Hoehe, R29), nie angeschnitten; `npm run mobil` prueft das, auch in den niedrigen
            Fenstern eines iPhone in Safari (2026-10-16) und kleiner Android-Telefone (2026-10-17). */}
        <motion.div
          initial={steht ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
          data-erster-bildschirm=""
          className="cc-hero-vertrauen mt-8 border-t border-white/15 pt-6"
        >
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.24em] text-white/70 drop-shadow-[0_1px_8px_rgb(0_0_0/0.65)]">
            Dafür steht das CarCare Center Leipzig
          </p>
          {/* Zweite Trennlinie UNTER dem Label — das Label steht damit zwischen zwei Strichen
              (User-Vorgabe 2026-07-22); der obere Strich ist das `border-t` dieses Blocks. */}
          <div aria-hidden="true" className="cc-hero-trenner mt-6 border-t border-white/15" />
          <ul className="cc-hero-fakten mt-6 grid grid-cols-2 gap-x-5 gap-y-5 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-10 md:gap-y-4 lg:gap-x-14">
            {trustFacts.map((fakt) => (
              <li key={fakt.label} className="flex items-center gap-2.5">
                <span className="shrink-0 text-blue-300 drop-shadow-[0_1px_8px_rgb(0_0_0/0.65)]">{fakt.icon}</span>
                <span>
                  <span className="block text-sm font-bold leading-tight text-white drop-shadow-[0_1px_8px_rgb(0_0_0/0.65)]">
                    {fakt.label}
                  </span>
                  {/* Unterzeile erst ab `sm`: auf 390 px brach sie in der 2-Spalten-Leiste auf
                      drei Zeilen um und wirkte unruhig. Dort tragen die vier Kernbegriffe allein
                      — naeher am Referenz-Stil (dort stehen unten nur Wortmarken). */}
                  <span className="mt-0.5 hidden text-[10px] uppercase leading-tight tracking-[0.12em] text-white/65 drop-shadow-[0_1px_8px_rgb(0_0_0/0.65)] sm:block">
                    {fakt.sub}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default HeroSection;
