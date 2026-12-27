import React from 'react';
import { CalendarCheck, FileText, MapPin, Phone, Truck } from 'lucide-react';
import { BackdropLayout, FeatureGrid, PageCTA, PageFAQ, PageHero, PageMeta, PricingGrid, ProcessList, SectionIntro } from '../components/PageBlocks';
import GutscheinSeitenformular from '../components/gutschein/GutscheinSeitenformular';
import { AUFPREIS_SATZ, gutscheinKarten } from '../data/detailing';
import { GUTSCHEIN_SEITE, GUTSCHEIN_ZIEL } from '../data/gutscheinAngebot';

/**
 * Gutscheinseite (User, 2026-12-25): Der Gutschein ist ganzjaehrig bestellbar, ohne Aktion und ohne Saison.
 *
 * EINE SUCHINTENTION: „Gutschein Autoaufbereitung Leipzig“, jemand will verschenken. Was die Pakete im Einzelnen leisten,
 * erklaert `/fahrzeugaufbereitung-leipzig`; hier stehen Auswahl, Ablauf und das Formular.
 * Gueltigkeit, Preisdifferenz und Einloesen: Angaben des Kunden vom 2026-12-26.
 * OFFEN: Widerruf. Bis der Wortlaut geklaert ist, steht dazu nichts auf der Seite.
 * Planung: docs/gutschein/tasks/2026-12-25-gutscheinseite-tasks.md
 */

const steps = [
  { title: 'Gutschein wählen', description: 'Sie wählen im Formular ein oder mehrere Pakete oder einen Betrag und nennen uns Rechnungs- und Versandadresse.' },
  { title: 'Rechnung erhalten', description: 'Wir prüfen Ihre Anfrage und senden Ihnen die Rechnung. Auf der Website bezahlen Sie nichts.' },
  { title: 'Gutschein per Post', description: 'Nach Zahlungseingang schicken wir den Gutschein ohne Versandkosten los, auf Wunsch direkt an die beschenkte Person.' },
  { title: 'Termin und Einlösen', description: 'Die beschenkte Person nennt uns die Gutscheinnummer und vereinbart online, telefonisch oder vor Ort einen Termin bei uns in Leipzig.' },
];

const anlaesse = [
  { title: 'Geburtstag und Jubiläum', description: 'Die beschenkte Person gibt das Auto ab und holt es gepflegt wieder ab. Ob innen, außen oder beides, bestimmen Sie mit dem Paket.' },
  { title: 'Nach dem Gebrauchtwagenkauf', description: 'Die Intensiv Innenraumreinigung umfasst Ablagen und Fächer, Dachhimmel, Teppiche, Scheiben sowie Polster oder Leder. So beginnt die Zeit mit dem neuen Auto sauber.' },
  { title: 'Dankeschön', description: 'Für alle, die Ihnen ihr Auto für den Umzug oder den Urlaub geliehen haben: Mit dem Gutschein geben Sie ihnen ein gepflegtes Auto zurück.' },
  { title: 'Mitarbeiter und Geschäftspartner', description: 'Je Anfrage sind bis zu zehn Gutscheine pro Paket möglich, die Rechnung geht auf Wunsch an Ihre Firma. Für größere Mengen rufen Sie uns an.' },
];

const usp = [
  { title: 'Meisterbetrieb seit 1998', description: 'Wer den Gutschein einlöst, gibt das Fahrzeug in die Hände eines Leipziger Meisterbetriebs für Lack und Karosserie.' },
  { title: 'Alles an einem Standort', description: 'Auf über 3.500 m² arbeiten wir innen, außen und am Lack. Das Fahrzeug wird zwischen den Schritten nicht weitergereicht.' },
  { title: 'Mehr als Fahrzeugpflege', description: 'Ein Wertgutschein lässt sich auch für Smart Repair, Dellenentfernung oder Felgenreparatur einlösen.' },
];

const punkte = [
  { icon: FileText, text: 'Zahlung auf Rechnung, nicht online' },
  { icon: Truck, text: 'Versand per Post ohne Versandkosten' },
  { icon: MapPin, text: 'Eigene Versandadresse für die beschenkte Person möglich' },
  { icon: CalendarCheck, text: 'Zeitlich unbegrenzt gültig' },
];

const GutscheinPage: React.FC = () => (
  // Echte Aufnahme aus unserer Aufbereitung, eigener Ausschnitt 16:10 (`scripts/lib/fotos-liste.mjs`). `zoom={1}` richtet es
  // rechts aus: Auf dem Handy steht so der Arm mit der Spruehflasche im Bild, mittig waere es nur die Tuerverkleidung.
  <BackdropLayout image="/assets/kacheln/aufbereitung-aktiv-hintergrund-leipzig-carcare.webp" zoom={1}>
    <PageMeta
      canonical={GUTSCHEIN_SEITE}
      title="Gutschein Autoaufbereitung Leipzig | CarCare Center"
      description="Gutschein für die Autoaufbereitung in Leipzig verschenken: drei Pakete ab 169 € oder ein Betrag nach Wunsch. Jetzt anfragen, auf Rechnung, Versand per Post."
    />
    <PageHero
      eyebrow="Gutschein Leipzig"
      bereich="care"
      title="Gutschein für die Fahrzeugaufbereitung in Leipzig."
      description="Verschenken Sie ein gepflegtes Auto: eines unserer drei Aufbereitungspakete ab 169 € oder einen Betrag nach Wunsch. Sie fragen online an, erhalten eine Rechnung und nach Zahlungseingang den Gutschein per Post, ohne Versandkosten."
      primaryCta={{ label: 'Gutschein anfragen', href: GUTSCHEIN_ZIEL }}
      secondaryCta={{ label: 'Direkt anrufen', href: 'tel:+493412617790' }}
    />

    <section id="pakete" className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Pakete & Wunschbetrag"
          title="Welche Gutscheine gibt es?"
          description="Drei Pakete für außen, innen oder beides zusammen. Wenn Sie nicht wissen, was zum Fahrzeug passt, nehmen Sie den Wertgutschein."
        />
        <PricingGrid
          items={gutscheinKarten}
          ctaHref={GUTSCHEIN_ZIEL}
          ctaLabel="Als Gutschein anfragen"
          fussnote={AUFPREIS_SATZ}
          note="Alle Preise inkl. gesetzlicher Mehrwertsteuer."
        />
        <p className="mt-6 text-sm leading-relaxed text-gray-700">
          Was zu den Paketen gehört:{' '}
          <a href="/fahrzeugaufbereitung-leipzig" className="font-bold text-blue-600 underline-offset-4 hover:underline">
            Fahrzeugaufbereitung in Leipzig ansehen
          </a>
        </p>
      </div>
    </section>

    <section id="ablauf" className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro
          eyebrow="Ablauf"
          title="So kommt der Gutschein zu Ihnen."
          description="Vier Schritte von der Anfrage bis zum gepflegten Fahrzeug."
        />
        <ProcessList steps={steps} />
      </div>
    </section>

    <section id="gutschein-formular" className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto grid grid-cols-1 gap-x-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro
            eyebrow="Anfrage"
            title="Gutschein online anfragen."
            description="Vier kurze Schritte: Gutschein, Rechnungsadresse, Versandadresse, absenden. Danach erhalten Sie eine Bestätigung per E-Mail."
          />
          <ul className="mb-10 space-y-4">
            {punkte.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm font-semibold leading-snug text-gray-950">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon size={18} /></span>
                {text}
              </li>
            ))}
            <li className="flex items-center gap-3 text-sm font-semibold leading-snug text-gray-950">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Phone size={18} /></span>
              <span>Lieber telefonisch: <a href="tel:+493412617790" className="whitespace-nowrap underline underline-offset-4">0341 - 261 77 90</a></span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <GutscheinSeitenformular />
        </div>
      </div>
    </section>

    <section id="anlaesse" className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro eyebrow="Anlässe" title="Wann passt ein Gutschein für das Auto?" />
        <FeatureGrid items={anlaesse} columns="four" />
      </div>
    </section>

    <section className="bg-white px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro eyebrow="Warum CarCare Center Leipzig" title="Eingelöst wird im Meisterbetrieb." />
        <FeatureGrid items={usp} />
      </div>
    </section>

    <section className="bg-gray-50/70 px-6 py-20 md:py-28">
      <div className="container mx-auto">
        <SectionIntro eyebrow="FAQ" title="Häufige Fragen zum Gutschein." />
        <PageFAQ route="/gutschein-fahrzeugaufbereitung-leipzig" />
      </div>
    </section>

    <PageCTA
      title="Nicht sicher, welches Paket passt?"
      description="Rufen Sie uns an, wir beraten Sie zum passenden Umfang. Oder Sie nehmen den Wertgutschein, dann wählt die beschenkte Person selbst."
      primaryLabel="Gutschein anfragen"
      primaryHref={GUTSCHEIN_ZIEL}
    />
  </BackdropLayout>
);

export default GutscheinPage;
