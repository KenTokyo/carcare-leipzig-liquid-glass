// Muss als ERSTES geladen werden: Bilder, Suchindex und Versand kommen aus der Datei selbst, nichts geht ins Netz.
import './ort';

const lies = (id: string) => JSON.parse(document.getElementById(id)?.textContent ?? 'null');

// 1. Bilder: „/assets/…“ → eingebettete Aufnahme. Der Pfad bleibt in den Bauteilen der der Website.
const lager: Record<string, string> = lies('cc-bilder') ?? {};
const adressen = new Map<string, string>();
export const bildAdresse = (pfad: string): string => {
  if (!pfad.startsWith('/assets/')) return pfad;
  const fertig = adressen.get(pfad);
  if (fertig) return fertig;
  const daten = lager[pfad];
  if (!daten) {
    console.warn(`Vorschau: Bild fehlt ${pfad}`);
    return 'data:,';
  }
  const [kopf, inhalt] = daten.split(',');
  const bytes = Uint8Array.from(atob(inhalt), (z) => z.charCodeAt(0));
  const adresse = URL.createObjectURL(new Blob([bytes], { type: kopf.slice(5, kopf.indexOf(';')) }));
  adressen.set(pfad, adresse);
  return adresse;
};

const setzen = Element.prototype.setAttribute;
Element.prototype.setAttribute = function (name: string, wert: string) {
  const bild = (name === 'src' || name === 'poster') && typeof wert === 'string' && wert.startsWith('/assets/');
  setzen.call(this, name, bild ? bildAdresse(wert) : wert);
};
for (const klasse of [HTMLImageElement, HTMLMediaElement, HTMLSourceElement]) {
  const alt = Object.getOwnPropertyDescriptor(klasse.prototype, 'src');
  if (alt?.set) Object.defineProperty(klasse.prototype, 'src', { ...alt, set(wert: string) { alt.set!.call(this, bildAdresse(String(wert))); } });
}

// 2. Netz: Suche aus der Datei, die Bereitschaft des Formulars ist immer „ja“, der Versand endet vor dem Verschicken.
const antwort = (inhalt: unknown, status = 200) => new Response(typeof inhalt === 'string' ? inhalt : JSON.stringify(inhalt), { status, headers: { 'Content-Type': 'application/json' } });
window.fetch = async (ziel, angaben) => {
  const adresse = typeof ziel === 'string' ? ziel : ziel instanceof URL ? ziel.href : ziel.url;
  if (adresse.includes('/suchindex.json')) return antwort(lies('cc-suchindex') as string);
  if (adresse.includes('/api/anfrage')) {
    if ((angaben?.method ?? 'GET').toUpperCase() === 'GET') return antwort({ bereit: true });
    window.dispatchEvent(new CustomEvent('vorschau:hinweis', { detail: 'In der Vorschau wird nichts verschickt.' }));
    return antwort({ fehler: 'In der Vorschau wird nichts verschickt.' }, 503);
  }
  return antwort({}, 404);
};

// 3. Bewegung: Windows meldet auf manchen Rechnern systemweit „weniger Bewegung“. Projektregel: Die Website zeigt ihre
// Bewegung trotzdem, die Vorschau also auch.
const abfragen = window.matchMedia.bind(window);
window.matchMedia = (frage: string) => (/prefers-reduced-motion/.test(frage) ? abfragen('not all') : abfragen(frage));

// 4. Speicher: Als einzelne Datei oder in einem abgeschotteten Rahmen kann er gesperrt sein.
try {
  window.sessionStorage.getItem('x');
} catch {
  const leer = { getItem: () => null, setItem: () => undefined, removeItem: () => undefined, clear: () => undefined, key: () => null, length: 0 };
  Object.defineProperty(window, 'sessionStorage', { value: leer });
  Object.defineProperty(window, 'localStorage', { value: leer });
}
