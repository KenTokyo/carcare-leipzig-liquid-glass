import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { bereichDesEintrags, overviewServices } from '../data/services';
import { videoPlatz } from '../data/videos';
import ExpandingCardAccordion, { type ExpandingCardItem } from './ExpandingCardAccordion';
import PhotoBackdrop, { FOTO_UEBER_KARTEN } from './PhotoBackdrop';
import { standSchon } from '../lib/erstaufbau';

/**
 * Die Kacheldaten liegen zentral in `data/services.ts` — dieselbe Quelle speist die
 * vollstaendige Leistungsseite (`/leistungen`). Neue Leistungen dort ergaenzen, nicht hier.
 *
 * Eigenes Foto je Kachel: Der ExpandOnHover-Effekt (skiper52/53) lebt davon, dass sich die
 * Karten optisch unterscheiden — mit einem gemeinsamen Default-Bild wirkt das Aufklappen flach.
 * Dateien liegen in /public/assets/kacheln (aus PNG konvertiert via `npm run images`).
 */

/**
 * Video statt Foto, wo der Katalog eines nennt (`video` in data/services.ts). Bis 2026-10-03 stand hier eine eigene
 * Liste nur fuer diese Kachelreihe (Wunsch vom 2026-09-21, Datenvolumen); seitdem zeigt die Neu- und
 * Reparaturlackierung das Lackiervideo ueberall (User), also steht es im Katalog. Das Standbild ersetzt das Kachelfoto,
 * damit beim Anlaufen nichts umspringt.
 *
 * Care und/oder Repair an jeder Leistungskarte (Backlog 6.8), aus dem Katalogeintrag — dieselbe Ableitung wie in den
 * Seitenkoepfen (`bereichVon`); die Leasingrueckgabe traegt seit 2026-10-03 beide.
 */
const karten: ExpandingCardItem[] = overviewServices.map((service) => {
  const karte = { ...service, bereich: bereichDesEintrags(service) };
  if (!service.video) return karte;
  const platz = videoPlatz(service.video);
  if (!platz.quelle || !platz.poster) return karte;
  return { ...karte, backgroundImage: platz.poster, backgroundVideo: platz.quelle };
});

const ServiceGrid: React.FC = () => {
  // Full-Bleed-Section-Hintergrund: das ExpandingCardAccordion reicht via onActiveImageChange
  // das Bild der AKTUELL AUFGEKLAPPTEN Karte hoch. Der Hintergrund bleibt also stehen, solange
  // eine Karte offen ist (immer genau eine) — nicht nur beim Hovern. Seit 2026-10-16 auch mobil.
  // War die Sektion schon vor der App zu sehen (Neuladen, Link auf `/#leistungen`), steht ihr Foto sofort da (lib/erstaufbau.ts).
  const [stand] = useState(() => standSchon('leistungen'));
  const [activeImage, setActiveImage] = useState<string | null>(stand ? karten[0].backgroundImage ?? null : null);

  return (
    <section
      id="leistungen"
      data-auftritt="leistungen"
      aria-labelledby="services-heading"
      // `relative isolate` = eigener Stacking-Context, damit die -z-10-Ebene sauber hinter
      // dem Content und ueber der Section-Bg bleibt (der App-Shell `main` spannt per
      // transform bereits einen Context auf; ohne `isolate` rutschte -z-10 dorthin).
      // WEISS statt Eisblau (`bg-gray-50/70`) seit 2026-10-16 (User: „durchgehend einen Farbton“): Alle uebrigen
      // Sektionen der Startseite sind weiss, und das Foto laeuft an seinen Raendern ohnehin in Weiss aus.
      // `max-lg:grid` + Kopf und Karten als zwei Kinder (seit 2026-10-17): Mobil beginnt das Foto erst ueber den Karten
      // (`FOTO_UEBER_KARTEN`), der Kopf steht auf Weiss und braucht keinen Textschutz mehr. Am Desktop Blockfluss wie bisher;
      // der Abstand `mb-12` des Kopfes faellt dort durch seinen Container, die Abstaende bleiben gleich.
      className="relative isolate bg-white px-6 py-20 md:py-28 max-lg:grid"
    >
      {/* Hintergrund hinter dem Grid: Bild der aufgeklappten Karte, Crossfade beim Wechsel.
          Die Behandlung (Veils + Vignette) liegt seit 2026-08-03 in `PhotoBackdrop` — die
          Hero-Bereiche der Hub-Seiten nutzen dieselbe Komponente. Mobil steht das Foto in Fensterhoehe. */}
      <PhotoBackdrop image={activeImage} steht={stand} mobil="stehend" className={FOTO_UEBER_KARTEN} />

      <div className="container relative mx-auto">
        {/* Ohne Textschutz (`.cc-kopfschutz` bis 2026-10-17): Hinter dem Kopf liegt mobil kein Foto mehr, siehe oben. */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.24em] text-blue-600">Leistungsübersicht</span>
            <h2 id="services-heading" className="text-3xl font-bold leading-tight tracking-tight text-gray-950 md:text-5xl">
              Unsere Leistungen rund ums Fahrzeug.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-gray-600 md:text-lg">
              Von der gründlichen Fahrzeugaufbereitung bis zur kompletten Unfallinstandsetzung: Wir bieten Pflege, Werterhalt, Reparatur und Schadenabwicklung aus einer Hand.
            </p>
          </div>
          <a href="#contact-termin" className="cc-gradient-button inline-flex w-fit items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold text-white">
            Termin oder Beratung anfragen
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="container relative mx-auto">
        <ExpandingCardAccordion items={karten} onActiveImageChange={setActiveImage} mobilHintergrund />
      </div>
    </section>
  );
};

export default ServiceGrid;
