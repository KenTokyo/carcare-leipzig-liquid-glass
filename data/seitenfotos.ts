/**
 * FOTOS HINTER GANZEN SEITEN (`BackdropLayout`, components/PageBlocks.tsx): die leichte Fassung fürs Handy, seit 2026-12-29.
 *
 * WARUM: Hinter der Seite steht ein Querformat, so hoch wie das Fenster. Am hochkant gehaltenen Handy sieht man davon nur das mittlere
 * Drittel, geladen wurden trotzdem 39 bis 426 KB. Jetzt lädt das Handy genau diesen Ausschnitt als AVIF, 13 bis 101 KB. Alles andere
 * (Rechner, Tablet, quer gehaltenes Handy, Browser ohne AVIF) nimmt weiter das unveränderte WebP.
 *
 * DERSELBE AUSSCHNITT: Das Foto füllt das Fenster in der Höhe. Wird es links und rechts gleich viel schmaler, sitzt die Mitte an
 * derselben Stelle, solange der Ausschnitt breiter ist als das Fenster. Mit `zoom` hängt es am rechten Rand (PhotoBackdrop.tsx),
 * dort muss der rechte Rand bleiben, und links braucht der weiche Auslauf Platz (22 Prozent der Bildbreite).
 *
 * NACH JEDEM BILDTAUSCH an einer dieser Stellen `npm run handyfotos` laufen lassen und die Dateien mitcommitten, sonst sehen Handys das
 * alte Foto. `npm run seiten` vergleicht beide. Ein neues Foto hinter einer Seite gehört hier hinein, sonst bricht der Bau ab
 * (scripts/lib/erst-der-inhalt.mjs).
 */

/** Mittig ausgerichtet: `<BackdropLayout image="…">`. */
const MITTE = [
  'carcare-betriebsrundgang-standbild',
  'carcare-ueber-uns-hero-standbild',
  'carcare-autolackierung-hintergrund-standbild',
  'kacheln/unfallinstandsetzung-hintergrund-leipzig-carcare',
  'kacheln/leasingrueckgabe-leipzig-carcare',
  'kacheln/kundenempfang-schluesseluebergabe-hintergrund-leipzig-carcare',
  'kacheln/autohaeuser-und-fuhrparks-leipzig-carcare',
  'kacheln/innenaufbereitung-leipzig-carcare',
  'kacheln/smart-repair-hintergrund-leipzig-carcare',
  'kacheln/dellenentfernung-leipzig-carcare',
  'kacheln/hagelschadenreparatur-leipzig-carcare',
  'kacheln/felgenreparatur-leipzig-carcare',
  'kacheln/autohaus-fuhrpark-service-leipzig-carcare',
  'kacheln/autoglas-scheibenreparatur-leipzig-carcare',
];

/** Am rechten Rand ausgerichtet: `<BackdropLayout image="…" zoom={1}>`. */
const RECHTS = [
  'kacheln/fahrzeugaufbereitung-leipzig-carcare',
  'kacheln/lackaufbereitung-leipzig-carcare',
  'kacheln/aufbereitung-aktiv-hintergrund-leipzig-carcare',
];

export interface Seitenfoto {
  bild: string;
  hochkant: string;
  /** Breite des Ausschnitts, gemessen an seiner Höhe. */
  verhaeltnis: number;
  rechts: boolean;
}

const eintrag = (verhaeltnis: number, rechts: boolean) => (name: string): Seitenfoto => ({
  bild: `/assets/${name}.webp`,
  hochkant: `/assets/${name}-hochkant.avif`,
  verhaeltnis,
  rechts,
});

export const SEITENFOTOS: Seitenfoto[] = [...MITTE.map(eintrag(0.85, false)), ...RECHTS.map(eintrag(1, true))];

/**
 * So schmal muss das Fenster sein, damit der Ausschnitt reicht. 7 : 10 trifft jedes hochkant gehaltene Handy, auch die kurzen (375 × 553),
 * und kein Tablet (3 : 4). Der Browser misst mit eingefahrenen Leisten, das Foto ohne sie (`svh`), es kann deshalb bis zu einem
 * Fünftel breiter gebraucht werden: 0,7 × 1,2 = 0,84.
 */
export const HOCHKANT_FENSTER = '(max-aspect-ratio: 7/10)';

/** Die leichte Fassung zu einem Foto hinter der Seite, oder `undefined`, wenn es für diese Ausrichtung keine gibt. */
export const hochkantVon = (bild: string, rechts: boolean): string | undefined => SEITENFOTOS.find((f) => f.bild === bild && f.rechts === rechts)?.hochkant;
