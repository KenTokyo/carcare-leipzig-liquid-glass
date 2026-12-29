// Inhalte: Artikeltexte kommen wortgleich aus data/knowledgeArticles.ts, Ordnung, Fotos und Werkzeugtexte aus dem Entwurf.
import type { KnowledgeArticle } from '../../../../../data/knowledgeArticles';
import { knowledgeArticles as ROH } from '../../../vorschau/inhalt/artikelstand.mjs';
import { BEREICHE as ORDNUNG } from '../../../aufteilung/inhalt.mjs';
import { BILDER } from '../../../vorschau/inhalt/bilder.mjs';
import { KARTEN, FACHWOERTER, H1_VORSCHLAG, PUNKTE } from '../../../vorschau/inhalt/uebersicht.mjs';
import { OHNE_PREIS, PREISE, ZUSATZ } from '../../../vorschau/inhalt/artikelzusatz.mjs';

export interface Foto { src: string; alt: string; fokus: string }
export interface Leistung { name: string; href: string }

interface Zusatz { stand: string; baustein: string; ablaufBild: string; tippBild: string; preis?: boolean; ohnePreis?: string; leistung: string[] }

const bilder = BILDER as Record<string, { quelle: string; alt: string; fokus: string }>;
export const foto = (name: string): Foto => {
  const b = bilder[name];
  return { src: b.quelle.replace(/^public/, ''), alt: b.alt, fokus: b.fokus };
};
const leistung = ([name, href]: string[]): Leistung => ({ name, href });

interface Rohartikel extends KnowledgeArticle { readTime: string }
const knowledgeArticles = ROH as Rohartikel[];

export interface Artikel extends Rohartikel {
  bereich: string;
  foto: Foto;
  ablaufFoto: Foto;
  tippFoto: Foto;
  werkzeug: string;
  stand: string;
  leistung: Leistung;
  mitPreis: boolean;
  ohnePreis: string[];
}

const karten = KARTEN as Record<string, { bild: string }>;
const zusatz = ZUSATZ as Record<string, Zusatz>;
const ohnePreis = OHNE_PREIS as Record<string, string[]>;

const alsArtikel = (slug: string, bereich: string): Artikel => {
  const roh = knowledgeArticles.find((a) => a.slug === slug)!;
  const z = zusatz[slug];
  return {
    ...roh, bereich, foto: foto(karten[slug].bild), ablaufFoto: foto(z.ablaufBild), tippFoto: foto(z.tippBild), werkzeug: z.baustein, stand: z.stand,
    leistung: leistung(z.leistung), mitPreis: Boolean(z.preis), ohnePreis: ohnePreis[z.ohnePreis ?? 'voranschlag'],
  };
};

export interface Bereich { id: string; titel: string; worum: string; art: 'care' | 'repair'; leistung: Leistung; artikel: Artikel[] }

export const BEREICHE: Bereich[] = ORDNUNG.map((b) => ({
  id: b.id, titel: b.titel, worum: b.worum, art: b.id === 'aufbereitung' ? 'care' : 'repair', leistung: leistung(b.leistung),
  artikel: b.artikel.map((slug) => alsArtikel(slug, b.id)),
}));

export const ARTIKEL: Artikel[] = BEREICHE.flatMap((b) => b.artikel);
/** Kurzform für die Ortszeile am Handy, dort steht der Name neben dem Bereich in einer Zeile. */
const KURZ: Record<string, string> = {
  'was-ist-autoaufbereitung': 'Autoaufbereitung', 'leasingrueckgabe-vorbereiten': 'Leasingrückgabe', 'dellen-ohne-lackieren-entfernen': 'Dellen ohne Lackieren',
  'spot-repair': 'Spot-Repair', farbtongenauigkeit: 'Farbtongenauigkeit',
};
export const kurzname = (a: Artikel) => KURZ[a.slug] ?? a.cardTitle;
export const artikelVon = (slug: string | null) => ARTIKEL.find((a) => a.slug === slug) ?? null;
export const bereichVon = (id: string) => BEREICHE.find((b) => b.id === id)!;

/** Weiter im selben Bereich, danach im nächsten; nach dem letzten Artikel wieder von vorn. */
export const naechster = (a: Artikel) => ARTIKEL[(ARTIKEL.indexOf(a) + 1) % ARTIKEL.length];

export const TITEL = H1_VORSCHLAG;
export const EINLEITUNG = 'In unserem Wissensbereich erklären wir fachlich und praxisnah, wann professionelle Fahrzeugaufbereitung sinnvoll ist, wie typische Arbeiten ablaufen und wo Smart Repair oder Leasingrückgabe-Vorbereitung helfen können.';

export const NACHSCHLAGEN = [
  { id: 'am-auto', titel: 'Wo sitzt das Problem?' },
  { id: 'fachwoerter', titel: 'Fachwörter von\u00a0A\u00a0bis\u00a0Z' },
];

export interface Punkt { x: number; y: number; teil: string; frage: string; antwort: string; slug: string }
export const AUTO = foto('rundum');
export const STELLEN = PUNKTE as Punkt[];
export interface Wort { wort: string; bereich: string; text: string; slug?: string }
export const WOERTER = FACHWOERTER as Wort[];
export const PAKETE = PREISE as { titel: string; zeilen: string[][]; hinweis: string };

export interface Abschnitt { id: string; titel: string }
export const WERKZEUGNAME: Record<string, string> = {
  vergleich: 'Wäsche oder Aufbereitung?', vorher: 'Vorher und nachher', lackschnitt: 'Wie tief ist der Kratzer?', checkliste: 'Ihre Checkliste',
  dellencheck: 'Geht es ohne Lackieren?', flaeche: 'Fläche im Vergleich', farbton: 'Farbton im Licht',
};
export const abschnitteVon = (a: Artikel): Abschnitt[] => [
  { id: 'definition', titel: 'Definition' },
  { id: 'werkzeug', titel: WERKZEUGNAME[a.werkzeug] },
  { id: 'wann', titel: 'Wann lohnt sich das?' },
  { id: 'ablauf', titel: 'Ablauf' },
  { id: 'kosten', titel: 'Kostenfaktoren' },
  { id: 'tipps', titel: 'Profi-Tipps' },
  { id: 'fehler', titel: 'Häufige Fehler' },
  { id: 'fragen', titel: 'Fragen' },
];

const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
export const datum = (iso: string) => { const [j, m, t] = iso.split('-').map(Number); return `${t}. ${MONATE[m - 1]} ${j}`; };
