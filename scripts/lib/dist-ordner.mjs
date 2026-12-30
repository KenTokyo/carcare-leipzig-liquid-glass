/**
 * In welchen Ordner gebaut und woraus gemessen wird.
 *
 * Mit `WISSEN_ENTWUERFE=1` sind die Artikelentwürfe aus data/wissen/beitraege/ dabei (`npm run wissen-entwuerfe`). Diese
 * Fassung liegt in einem EIGENEN Ordner und nie in `dist/`. Vercel nimmt `dist/`, dort kann also kein Entwurf liegen. Die
 * Blog-Testseite bekommt ihn nur ausdrücklich: `npm run blog-testseite -- --entwuerfe`. Wer eine Messung über die Entwürfe laufen lassen will, setzt denselben Schalter davor.
 */
export const MIT_ENTWUERFEN = process.env.WISSEN_ENTWUERFE === '1';
export const DIST_ORDNER = MIT_ENTWUERFEN ? 'dist-entwuerfe' : 'dist';
