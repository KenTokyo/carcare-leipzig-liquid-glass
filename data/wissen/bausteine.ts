/**
 * Bausteine, die ein Artikel zusätzlich haben kann (seit 2026-12-29, erste Welle neuer Artikel). Die sieben Artikel davor
 * kommen ohne sie aus. Alles hier sind reine Daten, gezeichnet wird in components/wissen/.
 */
import type { Abschnittsart } from './artikel';
import type { Fotoname } from './bilder';

/** Erste Spalte = Zeilenkopf. Am Telefon steht er als eigene Zeile über den Werten. */
export interface Tabelle { spalten: string[]; zeilen: string[][]; hinweis?: string }

/** Eigener Abschnitt zu einer Kundenfrage, die in keinen der festen Abschnitte passt. Steht im Verzeichnis. */
export interface Vertiefung {
  id: string;
  /** Vor welchem festen Abschnitt er steht. */
  vor: Abschnittsart;
  titel: string;
  unterzeile: string;
  /** Der erste Absatz ist die Antwort und steht größer. */
  text: string[];
  punkte?: string[];
  art?: 'haken' | 'kreuz';
  tabelle?: Tabelle;
}

/** `stand` = Datum der Quelle, wie sie es selbst nennt. Ohne `href`, wenn es keine frei lesbare Fassung beim Herausgeber gibt. */
export interface Quelle { name: string; stand: string; href?: string }

/** `verboten` steht mit Kreuz unter den Punkten. Der Satz muss auch ohne das Zeichen stimmen, Suchmaschinen sehen es nicht. */
export interface Stufe { id: string; knopf: string; titel: string; text: string; punkte: string[]; verboten?: string[]; foto: Fotoname }
export interface Frage { id: string; frage: string; hilfe?: string }
export interface Ergebnis { id: string; titel: string; text: string }

/** `name` steht im Verzeichnis, `titel` und `text` über dem Werkzeug. */
interface Kopfdaten { name: string; titel: string; text: string }
/** Zwei bis drei Zustände zum Umschalten, je mit eigenem Foto. Mit `zeichnung` steht statt der Fotos eine Zeichnung, die die Kennungen der Stufen kennt. */
export interface Stufendaten extends Kopfdaten { art: 'stufen'; wahl: string; stufen: Stufe[]; zeichnung?: 'rad'; hinweis?: string }
/** Ja-Nein-Fragen. Das Ergebnis ist das der ersten verneinten Frage (`id` der Frage), sonst `gut`. */
export interface Kurzcheckdaten extends Kopfdaten { art: 'kurzcheck'; bild: Fotoname | 'scheibe'; knopf: string; fragen: Frage[]; ergebnis: Ergebnis[] }
export interface Checklistendaten extends Kopfdaten { art: 'checkliste'; gruppen: [string, string[]][] }
/** Reparieren oder auszahlen. Gerechnet wird in components/wissen/werkzeuge/Rechnung.tsx. */
export interface Rechnungsdaten extends Kopfdaten { art: 'rechnung'; reparieren: string[]; auszahlen: string[]; hinweis: string }

export type Werkzeugdaten = Stufendaten | Kurzcheckdaten | Checklistendaten | Rechnungsdaten;
