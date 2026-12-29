/**
 * EINE Ordnung für den ganzen Wissensbereich: drei Bereiche in der Reihenfolge der Überschrift, jeder Artikel in genau
 * einem. Hier laufen Artikeltexte (data/knowledgeArticles.ts), Zusätze (data/wissen/artikel.ts) und die neuen Artikel mit
 * eigener Datei (data/wissen/beitraege/) zusammen.
 */
import { knowledgeArticles, type KnowledgeArticle } from '../knowledgeArticles';
import { ZUSATZ, type Abschnittsart, type Leistung, type Werkzeugart, type Zusatz } from './artikel';
import type { Quelle, Vertiefung, Werkzeugdaten } from './bausteine';
import { BEITRAEGE } from './beitraege';
import { foto, type Foto } from './bilder';
import { ARTIKELTITEL } from './titel';
import { WERKZEUGE } from './werkzeuge';

export interface Artikel extends KnowledgeArticle {
  bereich: string;
  foto: Foto;
  ablaufFoto: Foto;
  tippFoto: Foto;
  werkzeug: Werkzeugart | Werkzeugdaten;
  leistung: Leistung;
  preis: Zusatz['preis'];
  kurzname: string;
  unterzeile: Record<Abschnittsart, string>;
  kosten: string;
  namen?: Partial<Record<Abschnittsart, string>>;
  vertiefung: Vertiefung[];
  quellen: Quelle[];
  /** Noch nicht freigegeben, nur im Build mit Entwürfen dabei. */
  entwurf: boolean;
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

const alsArtikel = (text: KnowledgeArticle, zusatz: Zusatz, bereich: string, entwurf: boolean): Artikel => {
  const { foto: kopf, ablaufFoto, tippFoto, kurz, vertiefung = [], quellen = [], ...rest } = zusatz;
  return { ...text, ...rest, vertiefung, quellen, entwurf, bereich, kurzname: kurz ?? text.cardTitle, foto: foto(kopf), ablaufFoto: foto(ablaufFoto), tippFoto: foto(tippFoto) };
};
const ausListe = (slug: string, bereich: string): Artikel => {
  const text = knowledgeArticles.find((a) => a.slug === slug);
  const zusatz = ZUSATZ[slug];
  if (!text || !zusatz) throw new Error(`Wissen: Für „${slug}“ fehlt ${text ? 'der Eintrag in data/wissen/artikel.ts' : 'der Text in data/knowledgeArticles.ts'}.`);
  return alsArtikel(text, zusatz, bereich, false);
};

export const BEREICHE: Bereich[] = ORDNUNG.map((b) => ({
  ...b,
  artikel: [...b.artikel.map((slug) => ausListe(slug, b.id)), ...BEITRAEGE.filter((x) => x.bereich === b.id).map((x) => alsArtikel(x.text, x.zusatz, b.id, x.entwurf))],
}));
export const ARTIKEL: Artikel[] = BEREICHE.flatMap((b) => b.artikel);

// Ein Artikel ohne Bereich stünde nirgends im Verzeichnis und wäre von der Übersicht aus nicht zu finden.
const ohneBereich = knowledgeArticles.filter((a) => !ARTIKEL.some((x) => x.slug === a.slug)).map((a) => a.slug);
if (ohneBereich.length) throw new Error(`Wissen: ohne Bereich in data/wissen/bereiche.ts: ${ohneBereich.join(', ')}`);

// Andere Seiten verlinken mit dem Titel aus data/wissen/titel.ts, ohne alle Artikel zu laden. Er muss derselbe sein.
for (const a of ARTIKEL) {
  const titel = (ARTIKELTITEL as Record<string, string>)[a.slug];
  if (titel !== undefined && titel !== a.cardTitle) throw new Error(`Wissen: „${a.slug}“ heißt in data/wissen/titel.ts „${titel}“, im Artikel „${a.cardTitle}“.`);
}

export const artikelVon = (slug: string | null | undefined): Artikel | null => ARTIKEL.find((a) => a.slug === slug) ?? null;
export const bereichVon = (id: string): Bereich => BEREICHE.find((b) => b.id === id)!;
/** Weiter im selben Bereich, danach im nächsten; nach dem letzten Artikel wieder von vorn. */
export const naechster = (a: Artikel): Artikel => ARTIKEL[(ARTIKEL.indexOf(a) + 1) % ARTIKEL.length];

export interface Abschnitt { id: string; titel: string }
const NAMEN: Record<Abschnittsart, string> = {
  definition: 'Definition', wann: 'Wann lohnt sich das?', ablauf: 'Ablauf', kosten: 'Kostenfaktoren', tipps: 'Profi-Tipps', fehler: 'Häufige Fehler', fragen: 'Fragen',
};
export const titelVon = (a: Artikel, art: Abschnittsart): string => a.namen?.[art] ?? NAMEN[art];
export const vertiefungVor = (a: Artikel, art: Abschnittsart): Vertiefung[] => a.vertiefung.filter((v) => v.vor === art);
/** Name im Verzeichnis und alle Texte des Werkzeugs, gleich, ob es ein eigenes oder ein gemeinsames ist. */
export const werkzeugVon = (a: Artikel): { name: string; texte: unknown } => (typeof a.werkzeug === 'string' ? WERKZEUGE[a.werkzeug] : { name: a.werkzeug.name, texte: a.werkzeug });

/** Abschnitte eines Artikels in der Reihenfolge der Seite. `id` ist zugleich das Sprungziel. */
export const abschnitteVon = (a: Artikel): Abschnitt[] =>
  (Object.keys(NAMEN) as Abschnittsart[]).flatMap((art) => [
    ...vertiefungVor(a, art).map(({ id, titel }) => ({ id, titel })),
    { id: art, titel: titelVon(a, art) },
    ...(art === 'definition' ? [{ id: 'werkzeug', titel: werkzeugVon(a).name }] : []),
  ]);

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
/** Angaben, die nicht als Text auf der Seite stehen: Kennungen, Fotonamen, Adressen, Beschriftungen nur für Vorleseprogramme. */
export const KEIN_TEXT = ['id', 'vor', 'art', 'foto', 'bild', 'href', 'wahl', 'zeichnung'];
const zaehle = (x: unknown): number => {
  if (typeof x === 'string') return x.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(x)) return x.reduce((n: number, y) => n + zaehle(y), 0);
  if (x && typeof x === 'object') return Object.entries(x).reduce((n, [k, y]) => n + (KEIN_TEXT.includes(k) ? 0 : zaehle(y)), 0);
  return 0;
};
export const woerterVon = (a: Artikel): number =>
  zaehle([a.title, a.introAnswer, a.definition, a.whenItPays, a.process, a.kosten, a.costFactors, a.tips, a.mistakes, a.faqs, a.vertiefung, werkzeugVon(a).texte]);
export const lesezeit = (a: Artikel): string => `${Math.max(1, Math.round(woerterVon(a) / WOERTER_JE_MINUTE))}\u00a0Min.`;
