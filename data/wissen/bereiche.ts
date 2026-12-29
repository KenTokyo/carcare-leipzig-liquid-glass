/**
 * EINE Ordnung für den ganzen Wissensbereich: drei Bereiche in der Reihenfolge der Überschrift, jeder Artikel in genau
 * einem. Hier laufen Artikeltexte (data/knowledgeArticles.ts) und Zusätze (data/wissen/artikel.ts) zusammen.
 */
import { knowledgeArticles, type KnowledgeArticle } from '../knowledgeArticles';
import { ZUSATZ, type Abschnittsart, type Leistung, type Werkzeugart } from './artikel';
import { foto, type Foto } from './bilder';
import { WERKZEUGE } from './werkzeuge';

export interface Artikel extends KnowledgeArticle {
  bereich: string;
  foto: Foto;
  ablaufFoto: Foto;
  tippFoto: Foto;
  werkzeug: Werkzeugart;
  leistung: Leistung;
  preis: 'pakete' | 'voranschlag' | 'aufwand';
  kurzname: string;
  unterzeile: Record<Abschnittsart, string>;
  kosten: string;
}
export interface Bereich {
  id: string;
  titel: string;
  worum: string;
  art: 'care' | 'repair';
  leistung: Leistung;
  artikel: Artikel[];
}

const ORDNUNG = [
  {
    id: 'aufbereitung', titel: 'Aufbereitung', worum: 'Innenraum, Politur, Schutz', art: 'care',
    artikel: ['was-ist-autoaufbereitung', 'innenaufbereitung', 'lackaufbereitung', 'leasingrueckgabe-vorbereiten'],
    leistung: { name: 'Fahrzeugaufbereitung Leipzig', href: '/fahrzeugaufbereitung-leipzig' },
  },
  {
    id: 'karosserie', titel: 'Karosserie', worum: 'Dellen, Unfall, Richten', art: 'repair',
    artikel: ['dellen-ohne-lackieren-entfernen'],
    leistung: { name: 'Unfallinstandsetzung Leipzig', href: '/unfallinstandsetzung-leipzig' },
  },
  {
    id: 'lack', titel: 'Lack', worum: 'Kratzer, Farbton, Klarlack', art: 'repair',
    artikel: ['spot-repair', 'farbtongenauigkeit'],
    leistung: { name: 'Autolackierung Leipzig', href: '/autolackierung-leipzig' },
  },
] as const;

const alsArtikel = (slug: string, bereich: string): Artikel => {
  const text = knowledgeArticles.find((a) => a.slug === slug);
  const zusatz = ZUSATZ[slug];
  if (!text || !zusatz) throw new Error(`Wissen: Für „${slug}“ fehlt ${text ? 'der Eintrag in data/wissen/artikel.ts' : 'der Text in data/knowledgeArticles.ts'}.`);
  const { foto: kopf, ablaufFoto, tippFoto, kurz, ...rest } = zusatz;
  return { ...text, ...rest, bereich, kurzname: kurz ?? text.cardTitle, foto: foto(kopf), ablaufFoto: foto(ablaufFoto), tippFoto: foto(tippFoto) };
};

export const BEREICHE: Bereich[] = ORDNUNG.map((b) => ({ ...b, artikel: b.artikel.map((slug) => alsArtikel(slug, b.id)) }));
export const ARTIKEL: Artikel[] = BEREICHE.flatMap((b) => b.artikel);

// Ein Artikel ohne Bereich stünde nirgends im Verzeichnis und wäre von der Übersicht aus nicht zu finden.
const ohneBereich = knowledgeArticles.filter((a) => !ARTIKEL.some((x) => x.slug === a.slug)).map((a) => a.slug);
if (ohneBereich.length) throw new Error(`Wissen: ohne Bereich in data/wissen/bereiche.ts: ${ohneBereich.join(', ')}`);

export const artikelVon = (slug: string | null | undefined): Artikel | null => ARTIKEL.find((a) => a.slug === slug) ?? null;
export const bereichVon = (id: string): Bereich => BEREICHE.find((b) => b.id === id)!;
/** Weiter im selben Bereich, danach im nächsten; nach dem letzten Artikel wieder von vorn. */
export const naechster = (a: Artikel): Artikel => ARTIKEL[(ARTIKEL.indexOf(a) + 1) % ARTIKEL.length];

export interface Abschnitt { id: string; titel: string }
/** Abschnitte eines Artikels in der Reihenfolge der Seite. `id` ist zugleich das Sprungziel. */
export const abschnitteVon = (a: Artikel): Abschnitt[] => [
  { id: 'definition', titel: 'Definition' },
  { id: 'werkzeug', titel: WERKZEUGE[a.werkzeug].name },
  { id: 'wann', titel: 'Wann lohnt sich das?' },
  { id: 'ablauf', titel: 'Ablauf' },
  { id: 'kosten', titel: 'Kostenfaktoren' },
  { id: 'tipps', titel: 'Profi-Tipps' },
  { id: 'fehler', titel: 'Häufige Fehler' },
  { id: 'fragen', titel: 'Fragen' },
];

const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export const datum = (iso: string): string => {
  const [jahr, monat, tag] = iso.split('-').map(Number);
  return `${tag}. ${MONATE[monat - 1]} ${jahr}`;
};

/**
 * Lesezeit aus dem Text statt von Hand. Bis 2026-12-29 standen sechs bis acht Minuten an Artikeln, die in zwei gelesen
 * sind. 200 Wörter je Minute ist ein ruhiges Lesetempo, gezählt werden alle Sätze des Artikels samt Werkzeug.
 */
const WOERTER_JE_MINUTE = 200;
const zaehle = (x: unknown): number => {
  if (typeof x === 'string') return x.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(x)) return x.reduce((n: number, y) => n + zaehle(y), 0);
  if (x && typeof x === 'object') return Object.entries(x).reduce((n, [k, y]) => n + (k === 'id' ? 0 : zaehle(y)), 0);
  return 0;
};
export const woerterVon = (a: Artikel): number =>
  zaehle([a.title, a.introAnswer, a.definition, a.whenItPays, a.process, a.kosten, a.costFactors, a.tips, a.mistakes, a.faqs, WERKZEUGE[a.werkzeug].texte]);
export const lesezeit = (a: Artikel): string => `${Math.max(1, Math.round(woerterVon(a) / WOERTER_JE_MINUTE))}\u00a0Min.`;
