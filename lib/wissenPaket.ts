/**
 * Der Wissensbereich ist ein eigenes Paket: Seite, Artikeltexte, Werkzeuge und Styles lädt nur, wer ihn öffnet. Alle anderen
 * Seiten sind dadurch leichter geworden statt schwerer, denn vorher lagen schon die Artikeltexte im Hauptpaket.
 *
 * WARUM NICHT `React.lazy` (siehe auch vite.config.ts): Es zeichnete zuerst eine Seite ohne Inhalt, die Fußzeile stünde oben
 * und spränge hinunter, und der Prerender könnte genau diese Lücke festhalten. Hier ist das Paket da, BEVOR gezeichnet wird:
 *  - Aufruf einer Wissensadresse: `index.tsx` wartet darauf. Das kostet keine zusätzliche Runde, denn im vorgerenderten HTML
 *    stehen Skript und Styles des Pakets schon im <head> (Vite trägt sie beim Laden ein, der Prerender hält sie fest).
 *  - Wechsel von einer anderen Seite: `App.tsx` wartet darauf, die alte Seite bleibt so lange stehen. Vorgeladen wird, sobald
 *    der Zeiger oder der Finger auf einem Link in den Wissensbereich liegt.
 */
import type { ComponentType } from 'react';

type Seite = ComponentType<{ path: string }>;
let seite: Seite | null = null;
let lauf: Promise<void> | null = null;

export const istWissen = (pfad: string): boolean => /^\/wissen(\/[a-z0-9-]+)?\/?$/.test(pfad);
/** Die geladene Seite, `null` solange das Paket fehlt. */
export const wissenSeite = (): Seite | null => seite;
export const ladeWissen = (): Promise<void> => {
  lauf ??= import('../pages/WissenPage').then(
    (paket) => { seite = paket.default; },
    // Kein Netz: Der nächste Versuch darf neu laden.
    (fehler) => { lauf = null; throw fehler; },
  );
  return lauf;
};
