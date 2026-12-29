/**
 * Naht zwischen der App (Adresse → Seite) und einer Seite, die ihre Wechsel selbst gestaltet.
 *
 * WARUM: Im Wissensbereich wächst beim Öffnen eines Artikels das Foto der Zeile in den Artikelkopf, und beim Zurückgehen
 * steht man wieder an derselben Zeile (`components/wissen/grund/wege.ts`). Dafür muss die offene Seite den Wechsel selbst
 * auslösen und danach selbst bestimmen, wo sie steht. Die App kennt davon nur diese Funktionen; für alle anderen Seiten
 * bleibt ihr Verhalten, wie es war.
 */

/** Der Abschnitt aus der Adresse (`#kosten`). Eine beschädigte Angabe (`#%E0`) ist kein Abschnitt und darf nichts anhalten. */
export const ankerAusAdresse = (): string => {
  try { return decodeURIComponent(window.location.hash.slice(1)); } catch { return ''; }
};

/** Übernimmt den Wechsel auf `pfad` und ruft dabei `setzen` auf. `false` = nicht zuständig, dann wechselt die App wie immer. */
export type Uebernahme = (pfad: string, setzen: () => void, ereignis: Event) => boolean;

let uebernahme: Uebernahme | null = null;
let beansprucht = false;

/** Von der offenen Seite beim Einhängen angemeldet, der Rückgabewert meldet sie wieder ab. */
export const uebernimmWechsel = (f: Uebernahme) => {
  uebernahme = f;
  return () => {
    if (uebernahme === f) uebernahme = null;
  };
};
/** Setzt die offene Seite ihre Sprungziele selbst? Dann überlässt ihr die Suche auch Treffer auf derselben Seite. */
export const wirdUebernommen = () => uebernahme !== null;

/** Von der App bei jeder neuen Adresse gerufen. */
export const wechsle = (pfad: string, setzen: () => void, ereignis: Event) => {
  if (!uebernahme?.(pfad, setzen, ereignis)) setzen();
};

/** Die Seite sagt: Ich bestimme die Scrollposition, die App lässt sie in Ruhe. Gilt für genau einen Wechsel. */
export const beanspruchePosition = (ja = true) => {
  beansprucht = ja;
};
export const positionBeansprucht = () => {
  const war = beansprucht;
  beansprucht = false;
  return war;
};
