import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BackdropLayout, FeatureGrid, PageCTA, PageFAQ, PageHero, PageMeta, PricingGrid, ProcessList, SectionIntro } from '../components/PageBlocks';
import { bereichVon } from '../data/services';
import DetailingGallery from '../components/DetailingGallery';
import GanzwortTitel from '../components/GanzwortTitel';
import Weiterlesen from '../components/Weiterlesen';
import { AUFPREIS_SATZ, carePackages, detailingScopes, detailingSteps, disinfectionServices, zusatzAngebote, zusatzPreis } from '../data/detailing';
import { regelSaetze } from '../data/zusatzregeln';
import { GUTSCHEIN_SEITE } from '../data/gutscheinAngebot';

/**
 * Hub-Seite des Aufbereitungs-Strangs.
 *
 * Buendelt alles, was auf der Startseite zur Fahrzeugaufbereitung vorkommt:
 * Aufbereitungsumfang (innen/aussen/Lack), Leasingrueckgabe, Ablauf (wortgleich zu den
 * Prozesskarten in `components/DetailingProcessSection.tsx`), Pflegepakete mit Preisen
 * und Desinfektion. Inhalte liegen in `data/detailing.ts`, damit diese Datei eine
 * Komposition bleibt (700-Zeilen-Regel aus CLAUDE.md).
 */

const leasingChecks = [
  { title: 'Was der Rückgabegutachter bewertet', description: 'Lackschäden, Schäden an Stoßfängern, Dellen, Felgenschäden, Steinschläge in der Scheibe sowie der Zustand des Innenraums fließen in das Rückgabeprotokoll ein.' },
  { title: 'Was sich vorher beheben lässt', description: 'Parkplatzdellen bei intaktem Lack lackfrei entfernen, kleinere Lackschäden per Spot-Repair, Bordsteinschäden an Felgen bis 1 mm Tiefe und Steinschläge in der Scheibe reparieren.' },
  { title: 'Warum das vorab günstiger ist', description: 'Der Leasinggeber rechnet Schäden nach eigenen Sätzen ab. Eine vorherige Instandsetzung im Fachbetrieb reduziert vermeidbare Nachbelastungen.' },
  { title: 'Wann Sie starten sollten', description: 'Planen Sie den Termin einige Wochen vor der Rückgabe. So bleibt Zeit für Reparatur und Aufbereitung, ohne dass es zum Rückgabetermin eng wird.' },
];

const expertPoints = [
  { title: 'Premiumfahrzeuge', description: 'Sorgfältiger Umgang mit hochwertigen Fahrzeugen und sensiblen Oberflächen.' },
  { title: 'Autohäuser', description: 'Planbare Aufbereitung für Präsentation, Übergabe und Fahrzeugbestand.' },
  { title: 'Fuhrparks', description: 'Wiederkehrende Pflege- und Werterhaltungsprozesse für gewerbliche Fahrzeuge.' },
  { title: 'Hohe Qualitätsstandards', description: 'Strukturierte Arbeitsweise, saubere Übergabe und sichtbarer Anspruch an Details.' },
];

const VehicleDetailingPage: React.FC = () => (
  // Motiv der Kachel „Fahrzeugaufbereitung" aus der Leistungsuebersicht.
  // `zoom` bewusst nur hier: Das Motiv (1400x1045) ist hochformatiger als die Backdrop-
  // Flaeche; formatfuellend wirkte es zu nah herangeholt und zeigte nur eine glatte
  // Karosseriefläche. `1` = der weiteste Blick, den die Flaeche ohne sichtbare Bildkante
  // zulaesst. Die anderen drei Seiten bleiben formatfuellend, dort passt der Ausschnitt.
  <BackdropLayout image="/assets/kacheln/fahrzeugaufbereitung-leipzig-carcare.webp" zoom={1}>
    <PageMeta
      canonical="/fahrzeugaufbereitung-leipzig"
      title="Fahrzeugaufbereitung Leipzig | ab 169 € | CarCare Center"
      description="Fahrzeugaufbereitung in Leipzig mit festen Paketpreisen: Außenpflege ab 169 €, Innenraumreinigung ab 199 €, Premiumpflege ab 299 €. Innen, Außen, Lack."
    />
    <PageHero
      eyebrow="Fahrzeugaufbereitung Leipzig"
      bereich={bereichVon('/fahrzeugaufbereitung-leipzig')}
      title="Professionelle Fahrzeugaufbereitung in Leipzig mit festen Paketpreisen."
      description="Innenraum- und Außenpflege, Politur, Versiegelung, Geruchsentfernung und die Vorbereitung auf Verkauf oder Leasingrückgabe. Vier aufeinander aufbauende Pflegepakete ab 169 €, ausgeführt im Meisterbetrieb auf über 3.500 m²."
      primaryCta={{ label: 'Aufbereitungstermin anfragen', href: '/kontakt#contact-termin' }}
      secondaryCta={{ label: 'Direkt anrufen', href: 'tel:+493412617790' }}
      keywords={['Autoaufbereitung Leipzig', 'Lackpolitur Leipzig', 'Innenreinigung Leipzig', 'Leasingrückgabe Leipzig']}
    />

    {/* Preise bewusst weit oben: Sie sind die haeufigste Frage und der Teil, den
        KI-Antwortsysteme am ehesten zitieren. */}
    <section id="preise" className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Pflegepakete & Preise"
          title="Was kostet eine Autoaufbereitung in Leipzig?"
          // Backlog 6.24 (Mail Andre 2026-09-28): die letzten beiden Saetze in Andres Fassung, in „Sie/wir“ umformuliert.
          description="Vier aufeinander aufbauende Pakete, von der Brillant Außenpflege ab 169 € bis zur Premiumpflege „exklusiv“ in Handarbeit mit Swissvax-Carnaubawachs, deren Preis wir persönlich mit Ihnen abstimmen. Zur Orientierung: Geht es um Glanz und Lackschutz von außen, reicht die Brillant Außenpflege. Steht der Innenraum mit Polstern, Leder oder Gerüchen im Vordergrund, passt die Intensiv Innenraumreinigung. Wünschen Sie beides, oder stehen Verkauf oder Leasingrückgabe an, wählen Sie die Premiumpflege. Die Lackaufbereitung geht mit speziellen und abrasiven Polituren in die Tiefe des Lackes, wir berechnen sie nach Aufwand."
        />
        {/* Backlog 4.7: Aufpreise als Fussnote — Entscheidung des Kunden vom 2026-09-16.
            Der Satz kommt aus `AUFPREIS_SATZ`, dieselbe Quelle wie die Preis-FAQ. */}
        <PricingGrid
          items={carePackages}
          fussnote={AUFPREIS_SATZ}
          note="Alle Preise inkl. gesetzlicher Mehrwertsteuer. Der genaue Umfang wird nach Fahrzeugzustand und Wunsch persönlich abgestimmt."
        />
        <p className="mt-6 text-sm leading-relaxed text-gray-700">
          Zum Verschenken:{' '}
          <a href={GUTSCHEIN_SEITE} className="font-bold text-blue-600 underline-offset-4 hover:underline">
            Gutschein für die Fahrzeugaufbereitung ansehen
          </a>
        </p>
      </div>
    </section>

    {/*
      Backlog 1.10: Ozon und Heissvernebelung stehen bewusst DIREKT unter den
      Pflegepaketen. Vorher lagen sie weit unten hinter Umfang, Leasingrueckgabe,
      Ablauf und Galerie — wer die Preise las, sah die Zusatzleistungen nicht mehr.
    */}
    <section id="desinfektion" className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Desinfektion & Hygiene"
          title="Innenraum-Desinfektion gegen Keime, Viren und Gerüche."
          description="Für ein hygienisch sauberes Fahrzeug: professionelle Verfahren, die Bakterien, Viren, Schimmelpilze und Gerüche auch in unzugänglichen Bereichen erreichen."
        />
        <PricingGrid
          items={disinfectionServices}
          ctaLabel="Termin anfragen"
          note="Alle Preise inkl. gesetzlicher Mehrwertsteuer. Ideal ergänzend zur Innenaufbereitung, z. B. bei Gerüchen, nach Krankheit oder vor dem Fahrzeugverkauf."
        />
      </div>
    </section>

    {/*
      Exklusiv- und Zusatzleistungen (Mail Andre 2026-09-28): Keramik und Nano als eigene Kacheln
      „zur besseren Vermarktung“, dazu Frontscheibenversiegelung und die Pflege-Extras. Bewusst HINTER
      der Desinfektion: Backlog 1.10 verlangt Ozon und Heissvernebelung direkt unter den Paketen.
      Name, Preis, Text und Vorauswahl aus `data/zusatzleistungen.ts`, derselben Liste wie im Formular.
      Diese Seite zeigt ALLE Aufbereitungsleistungen, die Unterseiten nur ihre (User, 2026-09-28).
      Seit 6.7 (Andres Buchungsregeln, 2026-10-02) nennt die Einleitung die Regel fuer Keramik und Nano, abgeleitet
      aus `data/zusatzregeln.ts`; wozu die uebrigen buchbar sind, steht auf jeder Kachel. Bis dahin hiess es pauschal
      „die Sie zu Ihrem Paket buchen oder direkt anfragen“ — fuer die Motorreinigung stimmte das nicht mehr.
    */}
    <section id="zusatzleistungen" className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Exklusiv- und Zusatzleistungen"
          title="Was kosten Keramikversiegelung und Zusatzleistungen?"
          description={`Die Keramikversiegelung kostet ${zusatzPreis('keramik')}, die Nanoversiegelung ${zusatzPreis('nano')}. ${regelSaetze(['keramik', 'nano'], 'Beide')} Dazu kommen die Frontscheibenversiegelung und Pflege-Extras zum Festpreis. Wozu Sie welche Leistung buchen können, steht auf der jeweiligen Kachel.`}
        />
        <PricingGrid items={zusatzAngebote} ctaLabel="Termin anfragen" note="Alle Preise inkl. gesetzlicher Mehrwertsteuer." />
      </div>
    </section>

    {/*
      Layout bewusst UNVERAENDERT gegenueber dem Stand vor 2026-08-09: eine Sektion,
      dreispaltiges Kartenraster, `shadow-sm`. Ein zwischenzeitlicher Umbau auf drei
      volle Bildsektionen wurde zurueckgenommen — er verdreifachte die Malflaeche direkt
      oberhalb der Parallax-Galerie. Weil auf dieser Seite JEDE Sektion transparent ist
      (`.cc-backdrop-content > section`), muessen darunter das Sticky-Foto und seine drei
      Verlaufsebenen pro Scrollframe neu gezeichnet werden; grosse `shadow-lg`-Flaechen
      darauf kosteten sichtbar Frames, und zwar zuerst dort, wo etwas animiert.

      Die beiden Anforderungen aus dem Auftrag sind hier erfuellt, ohne das Layout zu
      aendern: jede Karte traegt eine eigene `id` als Sprungziel und das Foto der
      zugehoerigen Startseiten-Kachel.
    */}
    <section id="umfang" className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Aufbereitungsumfang"
          title="Die drei Bereiche Innen, Außen und Lack im Überblick."
          description="Die Bereiche lassen sich einzeln oder kombiniert beauftragen. Welche Kombination sinnvoll ist, hängt von Zustand und Ziel ab. Der vollständige Leistungsumfang steht auf der jeweiligen Seite."
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {detailingScopes.map((scope) => (
            // `scroll-mt-28` haelt das Sprungziel unter der schwebenden Navigation frei.
            <article
              key={scope.title}
              id={scope.id}
              className="flex scroll-mt-28 flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <img
                src={scope.image}
                alt={scope.imageAlt}
                width={scope.imageWidth}
                height={scope.imageHeight}
                loading="lazy"
                decoding="async"
                className="mb-5 aspect-[16/10] w-full rounded-xl object-cover"
              />
              <GanzwortTitel text={scope.title} className="font-bold leading-tight text-gray-950 [--titel-max:1.25rem]" />
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{scope.intro}</p>
              {/*
                Die Detaillisten stehen seit 2026-09-02 auf den eigenen Seiten
                (Backlog 1.8/1.9). Hier bleibt der Teaser — die Liste wird nur
                gerendert, wenn ein Bereich noch eine fuehrt.
              */}
              {scope.items && (
                <ul className="mt-5 flex-grow space-y-2.5">
                  {scope.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-gray-600">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-600" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <a href={scope.href} className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
                {scope.hrefLabel} <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="leasingrueckgabe" className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Leasingrückgabe"
          title="Fahrzeug vor der Leasingrückgabe vorbereiten."
          description="Bei der Rückgabe bewertet ein Gutachter den Fahrzeugzustand und rechnet Schäden nach den Sätzen des Leasinggebers ab. Vieles davon lässt sich vorher im Fachbetrieb günstiger beheben."
        />
        <FeatureGrid items={leasingChecks} columns="four" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="/leasingrueckgabe-leipzig" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Alles zur Leasingrückgabe <ArrowRight size={14} />
          </a>
          <a href="/wissen/leasingrueckgabe-vorbereiten" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Ratgeber Leasingrückgabe <ArrowRight size={14} />
          </a>
          <a href="/dellenentfernung-leipzig" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Dellen lackfrei entfernen <ArrowRight size={14} />
          </a>
          <a href="/smart-repair-leipzig" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Smart Repair bei Lackschäden <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>

    <DetailingGallery />

    <section id="ablauf" className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Ablauf"
          title="So läuft Ihre Autoaufbereitung bei uns."
          description="Von der Leistungsauswahl bis zur gepflegten Übergabe in fünf klaren Schritten, aus einer Hand."
        />
        <ProcessList steps={detailingSteps} />
      </div>
    </section>

    <section className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Expertise"
          title="Für Premiumfahrzeuge, Autohäuser und Fuhrparks, mit hohen Qualitätsstandards."
          description="Wir arbeiten markenunabhängig, sorgfältig und mit dem Anspruch, Fahrzeugzustand und Wert sichtbar zu verbessern."
        />
        <FeatureGrid items={expertPoints} columns="four" />
      </div>
    </section>

    <section className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro eyebrow="FAQ" title="Häufige Fragen zur Fahrzeugaufbereitung." />
        <PageFAQ route="/fahrzeugaufbereitung-leipzig" />
      </div>
    </section>

    <Weiterlesen
      beschreibung="Was zu einer Autoaufbereitung gehört, wann sie sich lohnt und wovon der Preis abhängt, erklären die Ratgeber unabhängig von der Beauftragung."
      ratgeber={[
        { label: 'Was ist Autoaufbereitung?', artikel: 'was-ist-autoaufbereitung' },
        { label: 'Ratgeber Innenaufbereitung', artikel: 'innenaufbereitung' },
        { label: 'Ratgeber Lackaufbereitung', artikel: 'lackaufbereitung' },
      ]}
    />

    <PageCTA
      title="Ihr Fahrzeug soll sichtbar gepflegter wirken?"
      description="Fragen Sie Ihren Aufbereitungstermin in Leipzig an. Wir empfehlen die passende Leistung für Zustand und Ziel."
      primaryLabel="Termin anfragen"
      primaryHref="/kontakt#contact-termin"
    />
  </BackdropLayout>
);

export default VehicleDetailingPage;
