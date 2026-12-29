// PRÜFEN: npx tsx docs/blog-redesign/klickdummy/pruefen.mjs   (vorher bauen.mjs)
//   Teile: … pruefen.mjs rundgang [390,1440] · bedienung [390] (wege, werkzeuge, nachschlagen, kopf) · rahmen · text
//   Gegenprobe: GEGENPROBE=1 … pruefen.mjs rundgang 1280 muss Funde bei Ort, Maße und Kontrast melden, … rahmen einen Scrollbalken.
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
import { textePruefen } from './pruefung/text.mjs';

const [nur, wert] = process.argv.slice(2);
const beginn = Date.now();
const funde = { Ort: [], Maße: [], Kontrast: [], Bedienung: [], Text: [], Browser: [] };
const ALLE = ['start', ...knowledgeArticles.map((a) => a.slug)];
const haelfte = [ALLE.filter((_, i) => i % 2 === 0), ALLE.filter((_, i) => i % 2)];
ansichtHolen();

const gang = (breite, hoehe, ansichten) => ({ art: 'rundgang', breite, los: () => rundgang({ breite, hoehe, ansichten, funde }) });
const laeufe = [
  ...haelfte.map((h) => gang(390, 760, h)), ...haelfte.map((h) => gang(1440, 900, h)),
  gang(360, 640, ['start', 'dellen-ohne-lackieren-entfernen']), gang(820, 1180, ['start', 'lackaufbereitung']),
  gang(1280, 720, ['start', 'farbtongenauigkeit']), gang(1920, 940, ['start', 'innenaufbereitung']),
  ...Object.entries({ wege, werkzeuge, nachschlagen, kopf }).flatMap(([name, t]) => [[1440, 900], [390, 760]].map(([breite, hoehe]) => ({ art: 'bedienung', name, breite, los: () => t({ breite, hoehe, funde }) }))),
  ...[[1, 13], [13, 99]].map(([ab, bis]) => ({ art: 'rahmen', los: () => rahmenPruefen({ funde, ab, bis }) })),
  { art: 'text', los: () => textePruefen({ ansichten: ALLE, funde }) },
].filter((l) => !nur || ([l.art, l.name].includes(nur) && (!wert || wert.split(',').includes(String(l.breite)))));

// Fünf Browser zugleich, mehr macht der Rechner nicht zuverlässig mit.
let geprueft = 0;
const warteschlange = [...laeufe];
await Promise.all(Array.from({ length: 5 }, async () => { while (warteschlange.length) { const stellen = await warteschlange.shift().los(); geprueft += stellen ?? 0; } }));

let summe = 0;
for (const [gebiet, liste] of Object.entries(funde)) {
  const einmal = [...new Set(liste)];
  summe += einmal.length;
  console.log(`${einmal.length ? '✗' : '✓'} ${gebiet}: ${einmal.length || 'keine Funde'}`);
  einmal.slice(0, 40).forEach((x) => console.log(`    ${x}`));
  if (einmal.length > 40) console.log(`    … und ${einmal.length - 40} weitere`);
}
console.log(`${laeufe.length} Läufe, ${geprueft} Messstellen, ${((Date.now() - beginn) / 1000).toFixed(0)} s`);
process.exitCode = summe || !geprueft ? 1 : 0;
