// PRÜFEN: npx tsx docs/blog-redesign/klickdummy/pruefen.mjs   (vorher bauen.mjs)
//   Teile: … pruefen.mjs rundgang [390,1440] · bedienung [390] (wege, werkzeuge, nachschlagen, kopf) · kulisse · rahmen · text, mehrere mit Komma
//   Gegenprobe: GEGENPROBE=1 … pruefen.mjs rundgang 1280 muss Funde bei Ort, Maße und Kontrast melden, … kulisse bei Bild, … rahmen einen Scrollbalken.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
//  1. Sie sieht nicht, ob etwas gut aussieht. Schiefe Bildausschnitte oder ein leerer Fleck fallen nur auf Aufnahmen auf.
//  2. Ob eine Bewegung schön läuft oder ruckelt, misst sie nicht. Sie prüft nur, dass am Ende der richtige Zustand steht.
//  3. Gemessen wird nur in Chrome ohne Grafikkarte. Safari und echte Handys bleiben eine Prüfung von Hand.
//  4. Textregeln prüft sie über Muster, fachlich Falsches findet sie nicht.
import { knowledgeArticles } from '../../../data/knowledgeArticles.ts';
import { ansichtHolen } from './pruefung/dienst.mjs';
import { rundgang } from './pruefung/rundgang.mjs';
import { kopf, nachschlagen, rahmenPruefen, wege, werkzeuge } from './pruefung/bedienung.mjs';
import { kulisse } from './pruefung/kulisse.mjs';
import { textePruefen } from './pruefung/text.mjs';

const [nur, wert] = process.argv.slice(2);
const beginn = Date.now();
const funde = { Ort: [], Maße: [], Kontrast: [], Bild: [], Bedienung: [], Text: [], Browser: [] };
const ALLE = ['start', ...knowledgeArticles.map((a) => a.slug)];
const haelfte = [ALLE.filter((_, i) => i % 2 === 0), ALLE.filter((_, i) => i % 2)];
ansichtHolen();

const gang = (breite, hoehe, ansichten) => ({ art: 'rundgang', breite, los: () => rundgang({ breite, hoehe, ansichten, funde }) });
const laeufe = [
  ...haelfte.map((h) => gang(390, 760, h)), ...haelfte.map((h) => gang(1440, 900, h)),
  gang(360, 640, ['start', 'dellen-ohne-lackieren-entfernen']), gang(820, 1180, ['start', 'lackaufbereitung']),
  gang(1024, 768, ['start', 'spot-repair']), gang(1280, 720, ['start', 'farbtongenauigkeit']), gang(1920, 940, ['start', 'innenaufbereitung']),
  ...Object.entries({ wege, werkzeuge, nachschlagen, kopf }).flatMap(([name, t]) => [[1440, 900], [390, 760]].map(([breite, hoehe]) => ({ art: 'bedienung', name, breite, los: () => t({ breite, hoehe, funde }) }))),
  ...[[1440, 900], [390, 760], [1536, 730, 1.25], [2560, 1300, 1.5], [393, 780, 2.75]].map(([breite, hoehe, schaerfe]) => ({ art: 'kulisse', breite, los: () => kulisse({ breite, hoehe, schaerfe, funde }) })),
  ...[[1, 13], [13, 99]].map(([ab, bis]) => ({ art: 'rahmen', los: () => rahmenPruefen({ funde, ab, bis }) })),
  { art: 'text', los: () => textePruefen({ ansichten: ALLE, funde }) },
].filter((l) => !nur || ([l.art, l.name].some((n) => nur.split(',').includes(n)) && (!wert || wert.split(',').includes(String(l.breite)))));

// Fünf Browser zugleich, mehr macht der Rechner nicht zuverlässig mit. Die Aufnahmen in hoher Auflösung (`kulisse`) brauchen
// viel Speicher und werden deshalb zwischen die anderen verteilt.
const schwer = laeufe.filter((l) => l.art === 'kulisse');
const leicht = laeufe.filter((l) => l.art !== 'kulisse');
const warteschlange = leicht.flatMap((l, i) => (i % 3 === 0 && schwer.length ? [schwer.shift(), l] : [l])).concat(schwer);
// Jeder Lauf meldet, wie viel er gemessen hat. Nichts gemessen ist ein Fund und kein bestandener Lauf.
const titel = (l) => `${l.name ?? l.art} ${l.breite ?? ''}`.trim();
const gemessen = [];
const ausfuehren = async (lauf) => {
  const stellen = (await lauf.los()) ?? 0;
  gemessen.push(stellen);
  if (!stellen) funde.Browser.push(`Lauf ${titel(lauf)} hat nichts gemessen`);
};
// Stürzt ein Browser ab, ist das weder ein Fund noch bestanden: Der Lauf kommt am Ende allein noch einmal dran.
const abgestuerzt = [];
await Promise.all(Array.from({ length: 5 }, async () => {
  while (warteschlange.length) {
    const lauf = warteschlange.shift();
    try { await ausfuehren(lauf); } catch (e) { console.log(`Browser abgestürzt: ${titel(lauf)}, wird wiederholt (${String(e.message).slice(0, 80)})`); abgestuerzt.push(lauf); }
  }
}));
for (const lauf of abgestuerzt) {
  try { await ausfuehren(lauf); } catch (e) { funde.Browser.push(`Lauf ${titel(lauf)} zweimal abgestürzt, nichts gemessen: ${String(e.message).slice(0, 120)}`); }
}

let summe = 0;
for (const [gebiet, liste] of Object.entries(funde)) {
  const einmal = [...new Set(liste)];
  summe += einmal.length;
  console.log(`${einmal.length ? '✗' : '✓'} ${gebiet}: ${einmal.length || 'keine Funde'}`);
  einmal.slice(0, 40).forEach((x) => console.log(`    ${x}`));
  if (einmal.length > 40) console.log(`    … und ${einmal.length - 40} weitere`);
}
console.log(`${gemessen.length} von ${laeufe.length} Läufen, ${gemessen.reduce((a, b) => a + b, 0)} Messstellen, ${((Date.now() - beginn) / 1000).toFixed(0)} s`);
process.exitCode = summe || !laeufe.length || gemessen.length < laeufe.length ? 1 : 0;
