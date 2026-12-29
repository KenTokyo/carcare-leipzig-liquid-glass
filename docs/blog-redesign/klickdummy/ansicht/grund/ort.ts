// Adresse und Verlauf der Vorschau. Die Ansicht läuft in einem Rahmen ohne eigene Adresse, `history.pushState` ist dort
// verboten. Die Bauteile der Website sprechen deshalb mit diesen beiden Objekten (umgelenkt in bauen.mjs).
const HERKUNFT = 'https://www.carcare-center.de';

let url = new URL('/wissen', HERKUNFT);

export const ort = {
  get href() { return url.href; },
  get origin() { return url.origin; },
  get host() { return url.host; },
  get pathname() { return url.pathname; },
  get search() { return url.search; },
  get hash() { return url.hash; },
  reload: () => undefined,
};

const setzen = (ziel?: string | URL | null) => { if (ziel != null) url = new URL(ziel, url); };

export const verlauf = {
  state: null,
  pushState: (_zustand: unknown, _titel: string, ziel?: string | URL | null) => setzen(ziel),
  replaceState: (_zustand: unknown, _titel: string, ziel?: string | URL | null) => setzen(ziel),
};

declare global {
  interface Window { __ccOrt: typeof ort; __ccVerlauf: typeof verlauf }
}
window.__ccOrt = ort;
window.__ccVerlauf = verlauf;
