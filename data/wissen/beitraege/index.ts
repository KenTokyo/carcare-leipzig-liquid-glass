/**
 * Neue Artikel des Wissensbereichs: welche freigegeben sind und welche noch Entwurf.
 *
 * ENTWÜRFE sieht nur, wer mit `npm run wissen-entwuerfe` baut (http://localhost:4403/wissen). Im normalen Build, auf der
 * Blog-Testseite und live gibt es sie nicht, auch nicht im JavaScript. Darüber wacht scripts/check-wissen-html.mjs.
 *
 * EINEN ARTIKEL FREIGEBEN, nachdem die Werkstatt ihn gelesen hat und der User es sagt:
 *  1. Seinen Namen unten aus `ENTWUERFE` nach `FREIGEGEBEN` setzen und in seiner Datei `stand` auf den Tag setzen.
 *  2. Kurztitel in data/wissen/titel.ts ergänzen und von der passenden Leistungsseite verlinken (components/Weiterlesen.tsx).
 *  3. `npm run wissensbilder` (Vorschaubild zum Teilen) und `npm run vercel-config`.
 *  4. `npm run build`. Fehlt etwas davon, bricht er mit einer Meldung ab.
 *
 * scripts/routes.mjs liest die beiden Listen und die Importzeilen als Text: ein Import je Zeile, in den Listen nur Namen.
 */
import type { Beitrag, Lieferung } from './typ';
import frischLackiert from './frisch-lackiert-waschanlage';
import vogelkot from './vogelkot-harz-insekten';
import versiegelung from './wachs-nano-keramik';
import stossfaenger from './riss-im-stossfaenger';
import hagel from './hagelschaden-auszahlen';
import steinschlag from './steinschlag-scheibe';
import felge from './bordsteinschaden-alufelge';
import verkauf from './auto-vor-verkauf-reparieren';

const FREIGEGEBEN: Lieferung[] = [];
const ENTWUERFE: Lieferung[] = [frischLackiert, vogelkot, versiegelung, stossfaenger, hagel, steinschlag, felge, verkauf];

export const MIT_ENTWUERFEN = process.env.WISSEN_ENTWUERFE === '1';

/** Für den Wächter: jeder Entwurf, auch wenn der Build ihn weglässt. Auf der Website nie aufrufen. */
export const alleEntwuerfe = (): Beitrag[] => ENTWUERFE.map((liefere) => liefere());

export const BEITRAEGE: (Beitrag & { entwurf: boolean })[] = [
  ...FREIGEGEBEN.map((liefere) => ({ ...liefere(), entwurf: false })),
  ...(process.env.WISSEN_ENTWUERFE === '1' ? alleEntwuerfe() : []).map((b) => ({ ...b, entwurf: true })),
];
