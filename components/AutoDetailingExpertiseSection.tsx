import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ExpandingCardAccordion, { type ExpandingCardItem } from './ExpandingCardAccordion';
import BereichsPlakette from './BereichsPlakette';
import PhotoBackdrop, { FOTO_UEBER_KARTEN } from './PhotoBackdrop';
import { aufbereitungKacheln } from '../data/detailing';
import { bereichVon } from '../data/services';
import { getKnowledgeArticleBySlug } from '../data/knowledgeArticles';
import { standSchon } from '../lib/erstaufbau';

/** Kachel-Foto je Karte — gleiche Quelle/Benennung wie Leistungsuebersicht (ServiceGrid). */

/**
 * Expertise-Karten. Nutzen bewusst **dieselbe Komponente** wie die Leistungsuebersicht
 * (`ExpandingCardAccordion`, skiper52 Desktop horizontal / skiper53 Mobile vertikal) — dadurch
 * sind Kartenaufteilung UND Animation exakt identisch statt nur nachgebaut. Ersetzt die
 * frueheren flachen Artikel-Chips (gleiche Ziele, jetzt mit Bild + Beschreibung).
 *
 * WISSENS-KARTE ENTFALLEN (Backlog 5.17, 2026-09-27). Die Karte „Mehr über Aufbereitung erfahren"
 * fuehrte auf den Wissenshub — gemessen am ausgelieferten HTML war der Hub von der Startseite aber
 * ohnehin dreimal verlinkt (Navigation, zweimal Footer) und von allen 29 Seiten erreichbar, waehrend
 * KEIN einzelner Ratgeber einen Link von der Startseite hatte. Die Karte trug dazu ein Fuellfoto mit
 * KI-Plakette. Statt ihrer steht unter den Karten eine Ratgeber-Zeile mit Direktlinks auf die vier
 * Aufbereitungsartikel: beschreibende Ankertexte von der staerksten Seite auf die Artikel
 * (SEO-GEO §4.4). Das loest zugleich T4 („zweiter Knopf → Wissensbereich"), ohne einen Link IN die
 * Karte zu setzen — die ganze Karte ist ein <a>, ein zweiter Link darin waere verschachtelt.
 *
 * FOTO-STAND (2026-09-02): Die Kachel „Lackaufbereitung" ist entfallen (Backlog 1.7),
 * ihr Inhalt steht jetzt vollstaendig auf `/aussenaufbereitung-leipzig`. Damit bleiben
 * VIER Karten. Die Motive kamen mit der Rochade aus Backlog 1.13 neu zu:
 * Aussenaufbereitung traegt das vormalige Lackmotiv, Leasingrueckgabe das vormalige
 * Aussenmotiv. Alle vier sind unterschiedlich — der Aufklapp-Effekt lebt vom Bildwechsel.
 * Die Pfade stehen in `aufbereitungKacheln` (data/detailing.ts) und werden dort
 * gemeinsam mit den Subseiten-Karten gepflegt — nie wieder an zwei Stellen.
 */
const expertiseCards: ExpandingCardItem[] = [
  {
    id: 'innen',
    title: 'Innenaufbereitung',
    description: 'Sorgfältige Reinigung und Pflege von Cockpit, Oberflächen, Polstern und Innenraumdetails.',
    href: '/innenaufbereitung-leipzig',
    cta: 'Zur Innenaufbereitung',
    backgroundImage: aufbereitungKacheln.innen,
  },
  {
    id: 'aussen',
    title: 'Außenaufbereitung',
    // Backlog 4.3: „Lackreinigung" entfaellt (2026-09-16).
    description: 'Schonende Außenreinigung, Politur und Versiegelung für ein durchgehend gepflegtes Erscheinungsbild.',
    href: '/aussenaufbereitung-leipzig',
    cta: 'Zur Außenaufbereitung',
    backgroundImage: aufbereitungKacheln.aussen,
  },
  {
    id: 'leasing',
    title: 'Leasingrückgabe vorbereiten',
    description: 'Prüfung und fachgerechte Aufbereitung vor der Rückgabe, damit der Fahrzeugzustand überzeugt.',
    href: '/leasingrueckgabe-leipzig',
    cta: 'Leasingrückgabe ansehen',
    backgroundImage: aufbereitungKacheln.leasing,
  },
  // Backlog 6.8: Care-Plakette je Karte aus dem Katalog (alle drei gehoeren zur Aufbereitung).
].map((karte) => ({ ...karte, bereich: bereichVon(karte.href) }));

/**
 * Ratgeber zum Aufbereitungs-Cluster — Titel und Pfad aus `data/knowledgeArticles.ts`, damit ein
 * umbenannter Artikel hier nicht als toter Link stehen bleibt. Fehlt ein Artikel, bricht der Build
 * (lieber laut als ein Link ins Leere).
 */
const ratgeber = ['was-ist-autoaufbereitung', 'innenaufbereitung', 'lackaufbereitung', 'leasingrueckgabe-vorbereiten'].map((slug) => {
  const artikel = getKnowledgeArticleBySlug(slug);
  if (!artikel) throw new Error(`AutoDetailingExpertiseSection: Ratgeber „${slug}" fehlt in data/knowledgeArticles.ts`);
  return { titel: artikel.cardTitle, pfad: artikel.path };
});

const AutoDetailingExpertiseSection: React.FC = () => {
  // Full-Bleed-Section-Hintergrund: das Akkordeon meldet via onActiveImageChange das Bild der
  // AKTUELL AUFGEKLAPPTEN Karte hoch (immer genau eine offen, seit 2026-10-16 auch mobil).
  // Identische Mechanik wie in ServiceGrid.
  // Was schon vor der App zu sehen war, steht sofort da (Neuladen, Link auf `/#autoaufbereitung`; lib/erstaufbau.ts).
  const [stand] = useState(() => standSchon('autoaufbereitung'));
  const [activeImage, setActiveImage] = useState<string | null>(stand ? expertiseCards[0].backgroundImage ?? null : null);
  const [kopfEingeblendet, setKopfEingeblendet] = useState(() => standSchon('autoaufbereitung-titel'));

  return (
    // `relative isolate` = eigener Stacking-Context, damit die -z-10-Ebene sauber hinter dem
    // Content und ueber der Section-Bg bleibt (exakt wie ServiceGrid). Weiss statt Eisblau seit
    // 2026-10-16 (User: „durchgehend einen Farbton“), wie alle Sektionen der Startseite.
    <section
      id="autoaufbereitung"
      data-auftritt="autoaufbereitung"
      aria-labelledby="detailing-heading"
      // `max-lg:grid` + Kopf und Karten als zwei Kinder (seit 2026-10-17, wie `ServiceGrid`): Mobil beginnt das Foto erst
      // ueber den Karten, der Kopf braucht keinen Textschutz mehr. Der Abstand zu den Karten steht deshalb am Kopf
      // (`mb-12`, bis dahin `mt-12` am Akkordeon): Er gehoert zu Zeile 1, das Foto setzt 48 px ueber den Karten ein.
      className="relative isolate bg-white px-6 py-20 md:py-28 max-lg:grid"
    >
      {/* Hintergrund hinter dem Grid: Bild der aufgeklappten Karte, Crossfade beim Wechsel.
          Bis 2026-10-16 stand hier eine Kopie der drei Ebenen aus `PhotoBackdrop` (gleiche Werte, inline);
          jetzt die Komponente selbst, damit die mobile Fassung nicht ein zweites Mal gepflegt werden muss. */}
      <PhotoBackdrop image={activeImage} steht={stand} mobil="stehend" className={FOTO_UEBER_KARTEN} />

      <div className="container relative mx-auto">
        {/* Ohne Textschutz (`.cc-kopfschutz` bis 2026-10-17): Hinter dem Kopf liegt mobil kein Foto mehr. */}
        <div className="mb-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            data-auftritt="autoaufbereitung-titel"
            initial={standSchon('autoaufbereitung-titel') ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onAnimationComplete={() => setKopfEingeblendet(true)}
            className="lg:col-span-7"
          >
            {/* Backlog 6.8: Care-Plakette neben der Kopfzeile, wie an allen Aufbereitungsleistungen.
                Sie blendet erst nach dem Block ein (2026-10-05, `sichtbar` in BereichsPlakette: sonst Glas-Sprung). */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="block text-xs font-bold uppercase tracking-[0.24em] text-blue-600">Autoaufbereitung als Expertise</span>
              <BereichsPlakette bereich="care" sichtbar={kopfEingeblendet} />
            </div>
            <h2 id="detailing-heading" className="text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl">
              Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt.
            </h2>
          </motion.div>
          <motion.div
            data-auftritt="autoaufbereitung-text"
            initial={standSchon('autoaufbereitung-text') ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              Mit langjähriger Erfahrung bereiten wir Fahrzeuge für Privatkunden, Autohäuser und Fuhrparks auf. Wir erklären, welche Pflege- und Aufbereitungsleistungen sinnvoll sind, wann sie sich lohnen und worauf Sie bei Lack, Innenraum und Leasingrückgabe achten sollten.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container relative mx-auto">
        {/* Expertise-Karten im Leistungsuebersicht-Design (identische Komponente + Animation).
            Der Ablauf „Wie laeuft eine Autoaufbereitung ab?" ist seit 2026-07-22 eine eigene,
            scroll-gepinnte Sektion (`DetailingProcessSection`) direkt darunter — im exakt
            gleichen Aufbau wie „Unfall & Schaden Leipzig". */}
        <ExpandingCardAccordion items={expertiseCards} onActiveImageChange={setActiveImage} mobilHintergrund />

        {/* Ratgeber-Zeile (5.17): ersetzt die Wissens-Karte. 48 px hohe Ziele (SEO-GEO §2.3).
            MOBIL AUSGEBLENDET (User, 2026-10-16: „macht für mich da gar keinen Sinn und nimmt einfach nur Platz weg“).
            Per CSS (`hidden lg:flex`), nicht per Bedingung: Die fuenf Links bleiben im vorgerenderten HTML und damit
            fuer Suchmaschinen und KI-Crawler sichtbar (Grund der Zeile, SEO-GEO §4.4); ab 1024 px steht sie wie bisher.
            Die Ratgeber bleiben mobil ueber die Navigation („Wissen“) und die Aufbereitungsseiten erreichbar. */}
        <nav aria-label="Ratgeber zur Autoaufbereitung" className="mt-8 hidden flex-wrap items-center gap-3 lg:flex">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.2em] text-gray-600">Ratgeber</span>
          {ratgeber.map((r) => (
            <a
              key={r.pfad}
              href={r.pfad}
              className="inline-flex min-h-12 items-center rounded-full border border-blue-200 bg-white px-5 text-sm font-semibold text-blue-600 shadow-sm transition-colors hover:border-blue-400 hover:bg-blue-50"
            >
              {r.titel}
            </a>
          ))}
          <a
            href="/autoaufbereitung-wissen"
            className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-bold text-blue-600 underline-offset-4 hover:underline"
          >
            Alle Ratgeber
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </section>
  );
};

export default AutoDetailingExpertiseSection;
