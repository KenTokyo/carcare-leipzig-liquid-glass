/**
 * Was es als Gutschein gibt: Pakete, Betragsgrenzen, Vorauswahl.
 *
 * Getrennt von `data/gutschein.ts` (Pruefung, Adressen, Mailtexte), damit Preiskarten und Gutscheinseite nur diese paar
 * Zeilen ins Haupt-Bundle holen; Formular und Pruefung bleiben im nachgeladenen Teil (R35).
 * Paketnamen im Wortlaut des Kunden.
 */
export const GUTSCHEIN_PAKETE = [
  { id: 'brillant', label: 'Brillant Außenpflege' },
  { id: 'innen', label: 'Intensiv Innenraumreinigung' },
  { id: 'premium', label: 'Premiumpflege' },
] as const;

export type GutscheinPaketId = (typeof GUTSCHEIN_PAKETE)[number]['id'];
export const GUTSCHEIN_MAX_ANZAHL = 10;
export const GUTSCHEIN_BETRAG_MIN = 10;
export const GUTSCHEIN_BETRAG_MAX = 5000;

/** Seite rund um den Gutschein. */
export const GUTSCHEIN_SEITE = '/gutschein-fahrzeugaufbereitung-leipzig';
/** Jeder Link mit diesem Anker oeffnet das Gutscheinformular (`GutscheinDialog.tsx`). */
export const GUTSCHEIN_ZIEL = '#gutschein';

/** Womit das Formular beginnt: ein Paket oder der Wunschbetrag. Am Link als `data-gutschein`. */
export type GutscheinVorauswahl = GutscheinPaketId | 'betrag';
export const alsVorauswahl = (wert: string | undefined): GutscheinVorauswahl | undefined =>
  wert === 'betrag' ? 'betrag' : GUTSCHEIN_PAKETE.find((p) => p.id === wert)?.id;

export const euro = (wert: number) =>
  `${wert.toLocaleString('de-DE', { minimumFractionDigits: wert % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`;
