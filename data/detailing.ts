import type { PriceItem } from '../components/PageBlocks';
import { zusatzleistungen } from './zusatzleistungen';
import { buchbarText } from './zusatzregeln';
import { AUFPREIS_SATZ } from './fahrzeugklassen';
import { GUTSCHEIN_BETRAG_MAX, GUTSCHEIN_BETRAG_MIN, euro } from './gutscheinAngebot';

/**
 * Inhalte des Aufbereitungs-Strangs (`/fahrzeugaufbereitung-leipzig`).
 *
 * Ausgelagert, damit die Hub-Seite eine reine Komposition bleibt und die 700-Zeilen-Regen
 * aus CLAUDE.md nicht reisst. Die Preise sind Bestandsdaten des Betriebs — unveraendert
 * uebernommen und zusaetzlich als `Offer`-Schema ausgezeichnet (siehe `seo/pageSchemas.ts`).
 */

/**
 * Aufpreise nach Fahrzeugklasse (Backlog 4.7, Entscheidung 2026-09-16: als Fussnote).
 *
 * EINE QUELLE fuer alle Stellen, die einen Paketpreis nennen: Fussnote unter den Paketen,
 * Preis-FAQ, Schema-Beschreibung und die Preisangaben auf Innen- und Aussenseite. Wer die
 * Prozentsaetze aendert, aendert sie in `data/fahrzeugklassen.ts`. Die Stellen, die den Satz als Fliesstext
 * einbauen, lesen ihn von hier — keine zweite Schreibweise.
 */
export { AUFPREIS_SATZ };

/**
 * Pflegepakete inkl. Preis. Reihenfolge = aufsteigender Leistungsumfang.
 *
 * Backlog 5.32 (Meeting 2026-09-25): Die drei Festpreise tragen ein „ab" — wegen der Aufpreise nach
 * Fahrzeugklasse (`AUFPREIS_SATZ`). Gleich umgestellt: Preis-FAQ, Seitentexte und im Schema
 * `from: true` in `priceOffers` (→ `PriceSpecification.minPrice` statt Fixpreis).
 */
export const carePackages: PriceItem[] = [
  {
    id: 'p1',
    title: 'Brillant Außenpflege',
    price: 'ab 169,00 €',
    fussnote: true,
    leistung: 'aussen',
    gutschein: 'brillant',
    // Backlog 2.10: Der zweite Satz trennt zwei Dinge, die sonst verwechselt werden —
    // die im Paket enthaltene Lackversiegelung und die separat buchbare
    // Keramikversiegelung. Das Paket ist deren Voraussetzung, nicht deren Ersatz.
    // Backlog 4.5: „schonende Handoberwäsche" statt „Oberwäsche inkl. Abledern" — Wortlaut des Kunden.
    // Backlog 4.3 (2026-09-16): „Lackreinigung" entfaellt insgesamt, Entscheidung des Kunden.
    // Backlog 6.24 (Mail Andre 2026-09-28): „Intensive Vorreinigung inkl. Entfernung von Ablagerungen".
    // Backlog 6.7 (Andres Regeln, 2026-10-02): Keramik UND Nano nur zur Brillant Außenpflege oder zur Lackaufbereitung.
    // Bis dahin hiess es „Dieses Paket ist zugleich die Voraussetzung …“ — als waere es die einzige. Die Trennung aus
    // 2.10 (enthaltene Lackversiegelung ≠ separat buchbare Keramik) bleibt. ⚠️ Von Hand formuliert: Aendert sich die
    // Regel in data/zusatzleistungen.ts, diesen Satz mit anpassen (Liste im Kopf der Datei).
    // Andre, 2026-10-05 (Nachtrag 6.24): „Lackversiegelung entfernen“, und im Ablauf „intensive“ statt „schonende“
    // Handoberwaesche. Seitdem enthaelt das Paket KEINE Versiegelung mehr; der Satz zu Keramik und Nano bleibt, er sagt
    // jetzt, wie man zur Versiegelung kommt. Dieselbe Aenderung an: FAQ „umfang“/„paketwahl“, services.ts, Schema, Seite.
    description:
      'Intensive Vorreinigung inklusive Entfernung von Ablagerungen, Felgenreinigung, Insektenentfernung, intensive Handoberwäsche, Scheibenreinigung und Hochglanzpolitur. Keramik- und Nanoversiegelung sind nicht enthalten. Sie buchen sie zu diesem Paket oder zur Lackaufbereitung dazu, weil der Lack dafür gereinigt und poliert sein muss.',
  },
  {
    id: 'p2',
    // Backlog 4.21: Programmname des Kunden. Bis 2026-09-16 stand hier „Intensiv Innenreinigung".
    title: 'Intensiv Innenraumreinigung',
    price: 'ab 199,00 €',
    fussnote: true,
    leistung: 'innen',
    gutschein: 'innen',
    // Backlog 4.6: Teppichreinigung ergaenzt, „Schonende Oberwaesche" statt „inkl. Abledern".
    // Die Polstershampoonierung stand schon drin — als Alternative zur Lederpflege, und
    // so bleibt sie: Stoff wird shampooniert, Leder gepflegt. Die Teppiche gelten fuer beide.
    // Backlog 6.24 (Mail Andre 2026-09-28): „Reinigung aller Ablagen und Fächer, Dachhimmelreinigung".
    description:
      'Schonende Oberwäsche, intensive Reinigung des gesamten Innenraumes mit allen Ablagen und Fächern, Dachhimmelreinigung, Polstershampoonierung oder alternativ Lederpflege, Teppichreinigung sowie Scheibenreinigung innen und außen.',
  },
  {
    id: 'p3',
    title: 'Premiumpflege',
    price: 'ab 299,00 €',
    fussnote: true,
    leistung: 'komplett',
    gutschein: 'premium',
    description:
      'Brillant Außenpflege und Intensiv Innenraumreinigung kombiniert, inklusive Motorreinigung und Versiegelung. Fahrzeuge mit extremen Verschmutzungen (z. B. Tierhaare) bedürfen einer gesonderten Absprache.',
  },
  {
    id: 'p4',
    title: 'Premiumpflege „exklusiv“',
    // Backlog 4.4 + 4.10 (2026-09-16): kein Festpreis mehr. Bis dahin „ab 348,00 €" — an fuenf
    // Stellen gemeinsam umgestellt: hier, `priceOffers`, Preis-Einleitung, zwei FAQ.
    price: 'Preis nach Absprache',
    leistung: 'exklusiv',
    // Backlog 2.9: Der Zusatz „Aussen UND Innen" ist ausdruecklich ergaenzt. Ohne ihn
    // las sich das Paket wie eine reine Lackbehandlung — die Nennung von Wachs,
    // Carnauba und Glanzgrad zieht den Blick nach aussen. Es umfasst beides.
    description:
      'Aufbereitung von außen und innen in liebevoller Handarbeit mit ausgesuchten Produktlinien, unter anderem Wachsen von Swissvax mit Carnaubaanteilen von 30 bis 60 %. Je höher der Anteil, desto höher der Glanzgrad Ihres Lackes. Der Innenraum wird dabei ebenso behandelt wie der Lack. Den Preis stimmen wir nach Aufwand persönlich mit Ihnen ab.',
  },
  {
    // Backlog 4.9 (2026-09-16): Die Lackaufbereitung steht jetzt BEI den Paketen, mit
    // „Preis nach Aufwand" — ausdruecklich ohne Stundenverrechnungssatz (Kunde). Sie ist
    // kein fuenftes Paket in der aufbauenden Reihe, deshalb ueber die volle Breite.
    id: 'p5',
    title: 'Lackaufbereitung',
    price: 'Preis nach Aufwand',
    breit: true,
    leistung: 'lack',
    anfrageLabel: 'Lackaufbereitung anfragen',
    description:
      // Backlog 5.33 (Meeting 2026-09-25): Die Lackaufbereitung geht tiefer als die Brillant Außenpflege
      // und soll staerker herausgestellt werden. Swissvax gehoert zur Premiumpflege „exklusiv" und steht
      // deshalb hier nicht mehr — dafuer Keramik- und Nanoversiegelung, die Andre pushen moechte.
      // Backlog 6.24 (Mail Andre 2026-09-28): Umfang in Andres Worten, im Stil der Paketlisten darueber.
      'Lacktiefenpolitur, Entfernung von Oberflächenkratzern und Antihologramm-Bearbeitung, abgestimmt auf den Zustand Ihres Fahrzeuglackes. Nach Absprache und auf Wunsch erweiterbar mit Wachs-, Nano- oder Keramikversiegelung. Wie viel Arbeit nötig ist, zeigt erst die Begutachtung. Danach nennen wir Ihnen den Preis.',
  },
];

/**
 * Zusatzleistung als Preiskachel. Name, Preis und Text kommen aus `data/zusatzleistungen.ts` — derselben
 * Liste wie die Kaestchen im Formular. `leistung` = ID der Zusatzleistung: Der Anfrage-Link der Kachel
 * hakt sie im Formular an (`startwerte` in `components/RequestForm.tsx`). Bei Keramik und Nano ist dieselbe ID
 * seit 2026-10-03 auch eine Leistung (6.6): Dann waehlt die Kachel die Leistung vor, das Kaestchen kommt fest
 * angehakt mit. `buchbar` (6.7): die Zeile „… buchbar.“ aus derselben Regel, nach der das Formular sperrt.
 */
const zusatzKachel = (id: string): PriceItem => {
  const z = zusatzleistungen.find((eintrag) => eintrag.id === id);
  if (!z) throw new Error(`data/detailing.ts: Zusatzleistung „${id}“ fehlt in data/zusatzleistungen.ts`);
  return { id: `zusatz-${z.id}`, title: z.label, price: z.preis, description: z.beschreibung, leistung: z.id, buchbar: buchbarText(z) };
};

/**
 * Anzeigepreis einer Zusatzleistung fuer Fliesstext (Einleitungen, FAQ) — keine zweite Schreibweise des Preises.
 * Mit geschuetzten Leerzeichen: Im Fliesstext brach mobil sonst „169,00 / €“ zwischen Betrag und Waehrung um.
 */
const fliesstextPreis = (preis: string) =>
  // Stilblatt 9 (Lektorat 2026-10-07): im Fliesstext ganze Euro ohne „,00“; „95,20 €“ bleibt.
  preis.replace(/,00(?=\s?€)/, '').replace(/ /g, '\u00A0');
export const zusatzPreis = (id: string): string => fliesstextPreis(zusatzKachel(id).price);

/** Desinfektions- und Hygieneleistungen inkl. Preis (Backlog 1.10 / 1.11). */
export const disinfectionServices: PriceItem[] = ['ozon', 'heissvernebelung'].map(zusatzKachel);

/**
 * Exklusiv- und Zusatzleistungen mit Preis (Mail Andre 2026-09-28): Versiegelungen und Pflege-Extras.
 * Keramik und Nano als eigene Kacheln „zur besseren Vermarktung“ (Andre), seit 6.17 mit „ab“-Preis.
 */
export const zusatzAngebote: PriceItem[] = ['keramik', 'nano', 'frontscheibe', 'felgen', 'cabrio', 'motor'].map(zusatzKachel);

/**
 * Karten der Gutscheinseite (User, 2026-12-25): die Pakete, die es als Gutschein gibt, und der Wunschbetrag. Preise und
 * Texte der Pakete kommen aus `carePackages`, damit der Gutschein nie anders beschrieben ist als die Leistung selbst.
 */
export const gutscheinKarten: PriceItem[] = [
  ...carePackages.filter((p) => p.gutschein),
  {
    id: 'wertgutschein',
    title: 'Wertgutschein',
    price: 'Betrag nach Wunsch',
    description:
      `Sie bestimmen den Betrag von ${euro(GUTSCHEIN_BETRAG_MIN)} bis ${euro(GUTSCHEIN_BETRAG_MAX)}, die beschenkte Person sucht sich die Leistung selbst aus. Frei einlösbar für unsere Leistungen, zum Beispiel für Aufbereitung, Smart Repair oder Felgenreparatur.`,
    gutschein: 'betrag',
    anfrageLabel: 'Wertgutschein anfragen',
  },
];

const paket = (id: string): PriceItem => {
  const gefunden = carePackages.find((p) => p.id === id);
  if (!gefunden) throw new Error(`data/detailing.ts: Paket „${id}“ fehlt in carePackages`);
  return gefunden;
};

/**
 * WELCHE KACHEL AUF WELCHER SEITE (User, 2026-09-28): Die Uebersicht `/fahrzeugaufbereitung-leipzig`
 * zeigt ALLE Aufbereitungsleistungen, Aussen- und Innenseite nur die zugeordneten. Die kombinierten
 * Pakete (Premiumpflege, „exklusiv“) gehoeren keiner Seite allein — sie stehen auf der Uebersicht,
 * die beiden Unterseiten verweisen darauf. Umhaengen = eine ID hier verschieben.
 */
/** Anzeigepreis eines Pakets fuer Fliesstext — wie `zusatzPreis`. */
export const paketPreis = (id: string): string => fliesstextPreis(paket(id).price);

export const angeboteAussen = {
  pakete: [paket('p1'), paket('p5')],
  zusatz: zusatzAngebote,
};
export const angeboteInnen = {
  // Einzelne Karte ueber die volle Breite, damit sie nicht allein in der halben Spalte steht.
  pakete: [{ ...paket('p2'), breit: true }],
  zusatz: disinfectionServices,
};

/**
 * Maschinenlesbare Fassung der Kacheln fuer `offerCatalogSchema` — ABGELEITET aus genau den Kacheln,
 * die eine Seite zeigt (SEO-GEO §5: nur Sichtbares auszeichnen). Bis 2026-09-28 stand hier eine
 * handgeschriebene Zweitliste (`priceOffers`) mit eigenen Kurztexten; jede neue Kachel haette dort
 * nachgetragen werden muessen.
 *
 * Betrag aus dem Anzeigepreis: „ab 169,00 €“ → `minPrice` 169.00 (`from`), „95,20 €“ → `price` 95.20,
 * „Preis nach Aufwand/Absprache“ → keine Preisfelder, der Wortlaut steht dann in der Beschreibung.
 * Die Zeile „… buchbar.“ (6.7) steht sichtbar auf der Kachel und geht deshalb mit in die Beschreibung.
 */
export const schemaAngebote = (kacheln: PriceItem[]) =>
  kacheln.map((kachel) => {
    const treffer = kachel.price.match(/^(ab\s+)?([\d.]+),(\d{2})\s*€$/);
    const zusatz = kachel.fussnote ? ` ${AUFPREIS_SATZ}` : treffer ? '' : ` ${kachel.price}.`;
    return {
      name: kachel.title,
      description: `${kachel.description}${zusatz}${kachel.buchbar ? ` ${kachel.buchbar}` : ''}`,
      ...(treffer ? { price: `${treffer[2].replace(/\./g, '')}.${treffer[3]}`, from: Boolean(treffer[1]) } : {}),
    };
  });

/**
 * EINZIGE QUELLE der Motive im Aufbereitungs-Kontext.
 *
 * Bis 2026-09-02 lagen die Bildpfade doppelt: hier in `detailingScopes` und in
 * `components/AutoDetailingExpertiseSection.tsx` in `expertiseCards`. Wer nur eine
 * Stelle drehte, bekam auf Startseiten-Kachel und Subseiten-Karte verschiedene
 * Motive — dasselbe Muster wie bei den FAQ vor dem Single-Source-Umbau.
 *
 * ZUORDNUNG NACH DER ROCHADE (Backlog 1.13, Kundenvorgabe):
 *   aussen  <- vormals Lackaufbereitungsmotiv
 *   leasing <- vormals Aussenaufbereitungsmotiv
 *   lack    <- Lackiermotiv, durch die Rochade frei geworden
 *
 * DATEINAMEN BLEIBEN: `fahrzeugaufbereitung-…` und `smart-repair-…` sind KEINE
 * Ein-Zweck-Assets, sie tragen auch die Kacheln „Fahrzeugaufbereitung" bzw.
 * „Smart Repair" in `data/services.ts`. Ein Umbenennen nach dem neuen Einsatzort
 * wuerde die Namen dort falsch machen. Deshalb hier dokumentiert statt umbenannt.
 *
 * LIEFERUNG VOM 2026-09-21 (echte Fotos, Bildliste `docs/bilder/README.md`):
 *   innen   <- neues Foto unter demselben Namen (B27, B45, B67)
 *   leasing <- eigenes Motiv `leasingrueckgabe-aufbereitung-…` (B29, Backlog 2.14/R2)
 *   aussen  <- Lackaufbereitungsfoto (Mitarbeiterin mit Poliermaschine): B28, B66.
 *              Damit endet die Leihgabe von `fahrzeugaufbereitung-…` an dieser Stelle (R2).
 *              Die Überblickskarte B46 zeigt seit 2026-10-14 ein eigenes Waschfoto (Backlog 5.36),
 *              direkt in `umfang` unten statt über diesen Eintrag.
 *   lack    <- dasselbe Foto (B47). Auf Wunsch des Users vom 2026-09-21; bis 2026-10-14 standen
 *              auf `/fahrzeugaufbereitung-leipzig` die Karten „Außen" und „Lack" mit demselben Bild nebeneinander.
 *   Die fruehere Lackierkabine (`lackierkabine-…`) steht nur noch auf der Karriereseite.
 */
export const aufbereitungKacheln = {
  innen: '/assets/kacheln/innenaufbereitung-leipzig-carcare.webp',
  aussen: '/assets/kacheln/lackaufbereitung-leipzig-carcare.webp',
  lack: '/assets/kacheln/lackaufbereitung-leipzig-carcare.webp',
  leasing: '/assets/kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp',
  // `wissen` entfallen (Backlog 5.17, 2026-09-27): Die Wissens-Karte der Startseite ist weg, das Motiv
  // `wissensdatenbank-…` wird nirgends mehr verwendet (Liste „unbenutzt" in `npm run bilder`).
} as const;

export interface DetailingScope {
  /**
   * Anker-Ziel auf `/fahrzeugaufbereitung-leipzig`. Die gleichnamigen Kacheln der
   * Startseiten-Sektion „Autoaufbereitung" springen hierher, statt wie frueher in den
   * Wissensbereich abzubiegen (Auftrag User 2026-08-09).
   */
  id: string;
  title: string;
  /**
   * EIGENSTAENDIG formulierter Teaser — bewusst KEIN Anriss des Detailtexts der
   * Unterseite. Ein gekuerzter Auszug waere nur eine kleinere Dublette, keine
   * geloeste (SEO-GEO-STANDARDS.md §4.5).
   */
  intro: string;
  /**
   * Konkrete Arbeitsschritte. Seit 2026-09-02 optional: Innen-, Aussen- und
   * Lackaufbereitung haben eigene Seiten (Backlog 1.8/1.9), die Detailliste steht
   * dort. Hier bleibt nur der Teaser plus Link.
   */
  items?: string[];
  /**
   * DASSELBE Motiv wie auf der zugehoerigen Startseiten-Kachel. Der Wiedererkennungswert
   * ist der Punkt: Wer auf das Innenraum-Foto klickt, landet auf dem Innenraum-Foto.
   */
  image: string;
  imageAlt: string;
  /** Reale Dateimasse — gegen Layout-Shift (SEO-GEO-STANDARDS.md §2.2 / CLS < 0,1). */
  imageWidth: number;
  imageHeight: number;
  /** Weiterfuehrender Ratgeber im Wissens-Cluster. */
  href: string;
  hrefLabel: string;
}

/**
 * Die drei Aufbereitungsbereiche als eigenstaendig verstaendliche Bloecke
 * (Antwort-zuerst-Prinzip, SEO-GEO-STANDARDS.md §4.3).
 */
export const detailingScopes: DetailingScope[] = [
  {
    id: 'innenaufbereitung',
    image: aufbereitungKacheln.innen,
    imageAlt: 'Mitarbeiter reinigt mit dem Detailpinsel die Mittelkonsole eines Sportwagens, Innenaufbereitung im CarCare Center Leipzig',
    imageWidth: 2000,
    imageHeight: 1500,
    title: 'Innenaufbereitung',
    intro:
      'Sitze, Cockpit, Oberflächen und Scheiben werden gereinigt und gepflegt, nicht nur gesaugt. Auf Wunsch kommen Geruchsentfernung und die Behandlung belasteter Innenraumluft dazu.',
    href: '/innenaufbereitung-leipzig',
    hrefLabel: 'Zur Innenaufbereitung',
  },
  {
    id: 'aussenaufbereitung',
    // Seit 2026-10-14 eigenes Foto NUR hier (B46, Backlog 5.36): Wäsche des gelben Sportwagens. Bewusst nicht
    // `aufbereitungKacheln.aussen`, das speist auch die Startseite (B28) und die Außenaufbereitungsseite (B66).
    image: '/assets/kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp',
    imageAlt: 'Zwei Mitarbeiter waschen in unserer Waschhalle einen gelben Sportwagen, einer mit dem Hochdruckreiniger, Außenaufbereitung im CarCare Center Leipzig',
    imageWidth: 1200,
    imageHeight: 750,
    title: 'Außenaufbereitung',
    // Andre, 2026-10-05 (Nachtrag 6.24), in „wir/Sie“ gesetzt: „Felgen werden gereinigt, Insektenablagerungen entfernt,
    // dazu eine intensive Handoberwäsche bilden die Grundlage für eine anschließende Hochglanzpolitur. Eine
    // Scheibenreinigung innen-außen sorgt für klaren Durchblick. Für mehr Tiefe kombiniert man mit unserer Lackaufbereitung.“
    intro:
      'Wir reinigen die Felgen und entfernen Insektenablagerungen. Zusammen mit einer intensiven Handoberwäsche bildet das die Grundlage für die anschließende Hochglanzpolitur. Eine Scheibenreinigung innen und außen sorgt für klaren Durchblick. Für mehr Tiefe kombinieren Sie die Außenaufbereitung mit unserer Lackaufbereitung.',
    href: '/aussenaufbereitung-leipzig',
    hrefLabel: 'Zur Außenaufbereitung',
  },
  {
    id: 'lackaufbereitung',
    image: aufbereitungKacheln.lack,
    // Beschreibt das gezeigte Motiv. (Bis 2026-09-21 stand hier die Lackierkabine mit einem Text,
    // der eine polierte Lackoberflaeche versprach — die war auf dem Bild nicht zu sehen.)
    imageAlt: 'Poliermaschine auf dem Lack eines dunkelblauen SUV, der Radlauf ist abgeklebt. Lackaufbereitung im CarCare Center Leipzig',
    imageWidth: 2000,
    imageHeight: 1500,
    title: 'Lackaufbereitung',
    intro:
      'Die Lackaufbereitung geht tiefer als die Außenpflege: Politur nimmt leichte Kratzer und matte Stellen aus dem Lack, eine Versiegelung schützt den Glanz, auf Wunsch als Keramik- oder Nanoversiegelung. Ausführlich beschrieben auf der Seite zur Außenaufbereitung.',
    href: '/aussenaufbereitung-leipzig',
    hrefLabel: 'Zur Lackaufbereitung',
  },
];

/**
 * Ablauf der Aufbereitung — EINE QUELLE fuer die Prozesskarten der Startseite
 * (`components/DetailingProcessSection.tsx`) und den Ablauf auf `/fahrzeugaufbereitung-leipzig`.
 *
 * Bis 2026-09-27 stand der Wortlaut zweimal: hier und als Kopie in der Komponente. Beide waren
 * noch gleich, aber jede Korrektur musste doppelt gemacht werden (gefunden bei Backlog 5.18).
 * Die Startseite liest Titel und Text jetzt von hier; nur ihre Bilder stehen in der Komponente.
 *
 * Backlog 5.18 (Meeting 2026-09-25): „Außen" als Bereichsname gross wie „Lack", und „nach dem
 * hoechsten Standard" statt „nach unserem Standard" — das klang, als haetten wir einen eigenen
 * Standard erfunden.
 */
export const detailingSteps = [
  { title: 'Leistung auswählen', description: 'Passendes Paket oder individuelle Aufbereitung wählen.' },
  { title: 'Termin anfragen', description: 'Wunschtermin online oder telefonisch übermitteln.' },
  { title: 'Fahrzeug abgeben', description: 'Persönliche Übergabe mit kurzer Beratung vor Ort.' },
  { title: 'Professionelle Aufbereitung', description: 'Innen, Außen, Lack und Details, gründlich und nach festem Ablauf.' },
  { title: 'Gepflegt zurückerhalten', description: 'Sichtbar aufgewertet und bereit für Alltag oder Rückgabe.' },
];
