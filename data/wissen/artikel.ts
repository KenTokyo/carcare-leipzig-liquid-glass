/**
 * Was ein Wissensartikel über seinen Text hinaus braucht: Fotos, Werkzeug, Preisangabe, passende Leistung und zu jedem
 * Abschnitt die zweite Zeile seiner Überschrift. Die Artikeltexte selbst stehen in data/knowledgeArticles.ts.
 *
 * NEUER ARTIKEL: eine eigene Datei in data/wissen/beitraege/, zuerst als Entwurf. Die Anleitung bis zur Freigabe steht dort
 * in index.ts. Hier und in data/knowledgeArticles.ts stehen nur die ersten sieben Artikel.
 *
 * UNTERZEILEN (Prüfung für Google und KI-Suche, 2026-12-29): „Ablauf“ stand siebenmal gleich und sagt allein nichts. Die
 * Zeile darunter nennt das Thema so, wie Kunden suchen, meist als Frage. Der Abschnitt muss sie wirklich beantworten.
 *
 * PREISE kommen aus data/detailing.ts. Hier nie eine Zahl von Hand eintragen.
 */
import { AUFPREIS_SATZ, paketPreis } from '../detailing';
import type { Quelle, Vertiefung, Werkzeugdaten } from './bausteine';
import type { Fotoname } from './bilder';

/** Impressum, „Redaktionell verantwortlich“ nach § 18 Abs. 2 MStV. */
export const VERANTWORTLICH = 'André Bosse';

export type Werkzeugart = 'vergleich' | 'vorher' | 'lackschnitt' | 'checkliste' | 'dellencheck' | 'flaeche' | 'farbton';
export type Abschnittsart = 'definition' | 'wann' | 'ablauf' | 'kosten' | 'tipps' | 'fehler' | 'fragen';
export interface Leistung { name: string; href: string }

export interface Zusatz {
  foto: Fotoname;
  ablaufFoto: Fotoname;
  tippFoto: Fotoname;
  /** Name eines Werkzeugs aus data/wissen/werkzeuge.ts oder die Daten für eines, das mehrere Artikel nutzen können. */
  werkzeug: Werkzeugart | Werkzeugdaten;
  leistung: Leistung;
  /** `pakete` zeigt die Preisliste, `ohne` nichts, sonst steht der Satz aus `OHNE_PREIS`. */
  preis: 'pakete' | 'ohne' | keyof typeof OHNE_PREIS;
  /** Kurzform für die Ortszeile am Telefon, wo der Name neben dem Bereich in einer Zeile steht. */
  kurz?: string;
  /** Zweite Zeile der Überschrift, steht im selben `h2`. */
  unterzeile: Record<Abschnittsart, string>;
  /** Erster Satz unter „Kostenfaktoren“: die Antwort zuerst, danach die Liste. */
  kosten: string;
  /** Eigene Überschriften, wo „Definition“ oder „Kostenfaktoren“ nicht passt. */
  namen?: Partial<Record<Abschnittsart, string>>;
  vertiefung?: Vertiefung[];
  quellen?: Quelle[];
}

const [aussen, innen, beides] = [paketPreis('p1'), paketPreis('p2'), paketPreis('p3')];

/** Für Artikel ohne Paketpreis: Überschrift und Satz, beides aus den Antworten der Website (data/faqs.ts). */
export const OHNE_PREIS = {
  voranschlag: ['Für Reparaturen gibt es keinen Listenpreis.', 'Der Aufwand hängt vom Schadenbild ab. Sie erhalten dafür einen Kostenvoranschlag.'],
  aufwand: ['Lackaufbereitung berechnen wir nach Aufwand.', `Sie geht über die Politur der Brillant Außenpflege hinaus. Dieses Paket gibt es ${aussen}.`],
} as const;

export const PAKETE = {
  titel: 'Diese Pakete haben einen festen Einstiegspreis.',
  zeilen: [['Brillant Außenpflege', aussen], ['Intensiv Innenraumreinigung', innen], ['Premiumpflege innen und außen', beides]],
  hinweis: `Inklusive gesetzlicher Mehrwertsteuer. ${AUFPREIS_SATZ}`,
} as const;

export const ZUSATZ: Record<string, Zusatz> = {
  'was-ist-autoaufbereitung': {
    foto: 'seitenwand', ablaufFoto: 'waesche', tippFoto: 'versiegeln', werkzeug: 'vergleich', preis: 'pakete', kurz: 'Autoaufbereitung',
    leistung: { name: 'Fahrzeugaufbereitung Leipzig', href: '/fahrzeugaufbereitung-leipzig' },
    unterzeile: {
      definition: 'Was gehört zu einer Autoaufbereitung?',
      wann: 'Typische Anlässe für eine Autoaufbereitung',
      ablauf: 'Wie läuft eine Autoaufbereitung ab?',
      kosten: 'Was kostet eine Autoaufbereitung?',
      tipps: 'Worauf kommt es bei einer Autoaufbereitung an?',
      fehler: 'Was geht bei der Autoaufbereitung oft schief?',
      fragen: 'Häufige Fragen zur Autoaufbereitung',
    },
    kosten: `Eine Außenpflege gibt es ${aussen}, eine Innenraumreinigung ${innen}, beides zusammen ${beides}. Den genauen Preis bestimmen diese Punkte:`,
  },
  innenaufbereitung: {
    foto: 'cockpit', ablaufFoto: 'pinsel', tippFoto: 'leder', werkzeug: 'vorher', preis: 'pakete',
    leistung: { name: 'Innenaufbereitung Leipzig', href: '/innenaufbereitung-leipzig' },
    unterzeile: {
      definition: 'Was ist eine Innenaufbereitung?',
      wann: 'Typische Anlässe für eine Innenaufbereitung',
      ablauf: 'Wie läuft eine Innenaufbereitung ab?',
      kosten: 'Was kostet eine Innenaufbereitung?',
      tipps: 'Was sollte ich vor der Innenaufbereitung beachten?',
      fehler: 'Welche Fehler schaden dem Innenraum?',
      fragen: 'Häufige Fragen zur Innenaufbereitung',
    },
    kosten: `Die Intensiv Innenraumreinigung gibt es ${innen}. Wie viel Arbeit darin steckt, hängt von diesen Punkten ab:`,
  },
  lackaufbereitung: {
    foto: 'lackpolitur', ablaufFoto: 'maschine', tippFoto: 'endkontrolle', werkzeug: 'lackschnitt', preis: 'aufwand',
    leistung: { name: 'Außenaufbereitung Leipzig', href: '/aussenaufbereitung-leipzig' },
    unterzeile: {
      definition: 'Was leistet eine Lackaufbereitung und was nicht?',
      wann: 'Typische Anlässe für eine Lackaufbereitung',
      ablauf: 'Wie läuft eine Lackaufbereitung ab?',
      kosten: 'Was kostet eine Lackaufbereitung?',
      tipps: 'Worauf kommt es beim Polieren und Versiegeln an?',
      fehler: 'Welche Fehler schaden dem Lack?',
      fragen: 'Häufige Fragen zur Lackaufbereitung',
    },
    kosten: 'Wie viel Arbeit im Lack steckt, sehen wir erst am Fahrzeug. Deshalb gibt es keinen Festpreis, sondern einen Preis nach Aufwand. Diese Punkte bestimmen ihn:',
  },
  'leasingrueckgabe-vorbereiten': {
    foto: 'spiegel', ablaufFoto: 'felge', tippFoto: 'rundum', werkzeug: 'checkliste', preis: 'voranschlag', kurz: 'Leasingrückgabe',
    leistung: { name: 'Leasingrückgabe Leipzig', href: '/leasingrueckgabe-leipzig' },
    unterzeile: {
      definition: 'Was gehört zur Vorbereitung auf die Leasingrückgabe?',
      wann: 'Typische Fälle vor der Leasingrückgabe',
      ablauf: 'Wie läuft die Vorbereitung auf die Leasingrückgabe ab?',
      kosten: 'Was kostet die Vorbereitung auf die Leasingrückgabe?',
      tipps: 'Was sollte ich vor der Leasingrückgabe beachten?',
      fehler: 'Welche Fehler passieren vor der Leasingrückgabe oft?',
      fragen: 'Häufige Fragen zur Leasingrückgabe',
    },
    kosten: `Das hängt davon ab, ob eine Reinigung genügt oder Schäden repariert werden. Die Intensiv Innenraumreinigung gibt es ${innen}, Reparaturen kalkulieren wir nach dem Schadenbild. Diese Punkte zählen:`,
  },
  'dellen-ohne-lackieren-entfernen': {
    foto: 'delle', ablaufFoto: 'heck', tippFoto: 'endkontrolle', werkzeug: 'dellencheck', preis: 'voranschlag', kurz: 'Dellen ohne Lackieren',
    leistung: { name: 'Dellenentfernung Leipzig', href: '/dellenentfernung-leipzig' },
    unterzeile: {
      definition: 'Was ist Dellenentfernung ohne Lackieren?',
      wann: 'Typische Fälle für die Dellenentfernung ohne Lackieren',
      ablauf: 'Wie läuft die Dellenentfernung ohne Lackieren ab?',
      kosten: 'Was kostet es, eine Delle zu entfernen?',
      tipps: 'Was hilft bei der Einschätzung einer Delle?',
      fehler: 'Welche Fehler passieren bei Dellen oft?',
      fragen: 'Häufige Fragen zur Dellenentfernung',
    },
    kosten: 'Das hängt vor allem davon ab, wie viele Dellen es sind, wie groß sie sind und wo sie sitzen. Im Einzelnen bestimmen diese Punkte den Preis:',
  },
  'spot-repair': {
    foto: 'pistole', ablaufFoto: 'maschine', tippFoto: 'schweissen', werkzeug: 'flaeche', preis: 'voranschlag', kurz: 'Spot-Repair',
    leistung: { name: 'Smart Repair Leipzig', href: '/smart-repair-leipzig' },
    unterzeile: {
      definition: 'Was unterscheidet Spot-Repair von einer Komplettlackierung?',
      wann: 'Typische Fälle für Spot-Repair',
      ablauf: 'Wie läuft Spot-Repair ab?',
      kosten: 'Was kostet Spot-Repair?',
      tipps: 'Worauf kommt es bei Spot-Repair an?',
      fehler: 'Welche Fehler passieren bei Spot-Repair oft?',
      fragen: 'Häufige Fragen zu Spot-Repair',
    },
    kosten: 'Das hängt von Größe, Tiefe und Lage des Schadens ab. Eine Stelle auf freier Fläche ist günstiger als ein Schaden an einer Kante. Im Einzelnen zählen diese Punkte:',
  },
  farbtongenauigkeit: {
    foto: 'kabine', ablaufFoto: 'lackglanz', tippFoto: 'sportheck', werkzeug: 'farbton', preis: 'voranschlag', kurz: 'Farbtongenauigkeit',
    leistung: { name: 'Autolackierung Leipzig', href: '/autolackierung-leipzig' },
    unterzeile: {
      definition: 'Warum reicht der Farbcode allein nicht aus?',
      wann: 'Typische Fälle, in denen der Farbton genau stimmen muss',
      ablauf: 'Wie wird der richtige Farbton ermittelt?',
      kosten: 'Was beeinflusst die Kosten einer farbtongenauen Lackierung?',
      tipps: 'Worauf kommt es beim Farbtonvergleich an?',
      fehler: 'Welche Fehler machen eine Reparatur sichtbar?',
      fragen: 'Häufige Fragen zum Farbton',
    },
    kosten: 'Je mehr Effekt im Lack steckt, desto größer der Aufwand: Ein Uni-Lack ist einfacher zu treffen als ein Dreischichtlack. Dazu kommen diese Punkte:',
  },
};
