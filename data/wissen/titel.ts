/**
 * Kurztitel jedes Artikels, die Adresse folgt aus dem Schlüssel. Eigene kleine Datei, weil auch andere Seiten auf Artikel
 * verlinken: Sie sollen dafür nicht alle Artikeltexte mitladen (siehe lib/wissenPaket.ts). `cardTitle` in
 * data/knowledgeArticles.ts nimmt den Titel von hier, er steht also nur an einer Stelle.
 */
export const ARTIKELTITEL = {
  'was-ist-autoaufbereitung': 'Was ist Autoaufbereitung?',
  innenaufbereitung: 'Innenaufbereitung',
  lackaufbereitung: 'Lackaufbereitung',
  'leasingrueckgabe-vorbereiten': 'Leasingrückgabe vorbereiten',
  'dellen-ohne-lackieren-entfernen': 'Dellen ohne Lackieren entfernen',
  'spot-repair': 'Was ist Spot-Repair?',
  farbtongenauigkeit: 'Farbtongenauigkeit beim Lackieren',
} as const;

export type Artikelslug = keyof typeof ARTIKELTITEL;

/** Für Links von anderen Seiten. Ein Tippfehler im Namen fällt beim Typecheck auf und nicht erst als toter Link. */
export const artikelweg = (slug: Artikelslug) => ({ titel: ARTIKELTITEL[slug], pfad: `/wissen/${slug}` });
