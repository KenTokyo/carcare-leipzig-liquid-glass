/**
 * Prüft den Wissensbereich (`/wissen` und alle Artikel) im Browser, gegen `vite preview` (also gegen dist/).
 * AUFRUF: npm run wissen                         alles
 *         npm run wissen -- rundgang 390,1440    nur ein Teil, optional nur diese Breiten
 *         npm run wissen -- wege,werkzeuge       einzelne Teile der Bedienung: wege, werkzeuge, nachschlagen, kopf, adressen, tausch, uebernahme, rueckkehr, bausteine
 *         ADRESSE=https://… npm run wissen        gegen eine Adresse im Netz statt gegen dist/, etwa die Blog-Testseite
 *         WISSEN_ENTWUERFE=1 npm run wissen      gegen den Build mit den Entwürfen (dist-entwuerfe/)
 *         GEGENPROBE=1 npm run wissen -- rundgang 1280   muss Funde bei Ort, Maße und Kontrast melden, `kulisse 1440` bei Bild
 *
 * RUNDGANG  Steht an jeder Stelle da, in welchem Bereich und Artikel man ist? Ragt etwas hinaus? Ist jede Schrift lesbar?
 * BEDIENUNG Verzeichnis, Blatt am Handy, Werkzeuge, Fachwörter, Suche, Zurück-Taste, Einstieg über jede Adresse.
 * BAUSTEINE Werkzeuge der neueren Artikel, geprüft gegen die Angaben im Artikel selbst.
 * TAUSCH    Der Inhalt steht vor der App da. Sieht man, wie sie ihn übernimmt? Oben, an jedem Werkzeug, an Haken und Fragen.
 * ÜBERNAHME Bleibt man dabei an seiner Stelle, geht etwas verloren, und was, wenn die App nie kommt?
 * RÜCKKEHR  Von einer Leistungsseite zurück an dieselbe Stelle, kein Rahmen um Sprungziele, Doppelklick löst nur einmal aus.
 * KULISSE   Liegt hinter jedem Foto dasselbe Foto, sichtbar und ohne Kante? Auch bei 125 und 150 Prozent.
 *
 * ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  1. Sie sieht nicht, ob etwas gut aussieht. Schiefe Bildausschnitte oder ein leerer Fleck fallen nur auf Aufnahmen auf.
 *  2. Ob eine Bewegung schön läuft oder ruckelt, misst sie nicht. Sie prüft nur, dass am Ende der richtige Zustand steht.
 *  3. Gemessen wird nur in Chrome ohne Grafikkarte. Safari und echte Handys bleiben eine Prüfung von Hand.
 *  4. `vite preview` antwortet auf unbekannte Adressen mit 200. Den Status 404 und die 301 prüft `npm run weiterleitungen`.
 *  5. Ob alle Texte im HTML stehen, prüft scripts/check-wissen-html.mjs bei jedem Build.
 */
import { ARTIKEL } from '../data/wissen/bereiche.ts';
import { startePreview } from './lib/preview-server.mjs';
import { bausteine, MIT_BAUSTEINEN } from './lib/wissen/bausteine.mjs';
import { adressen, kopf, nachschlagen, wege, werkzeuge } from './lib/wissen/bedienung.mjs';
import { UEBERSICHT, setzeBasis } from './lib/wissen/dienst.mjs';
import { kulisse } from './lib/wissen/kulisse.mjs';
import { rueckkehr } from './lib/wissen/rueckkehr.mjs';
import { rundgang } from './lib/wissen/rundgang.mjs';
import { tausch, uebernahme } from './lib/wissen/uebernahme.mjs';

const [nur, wert] = process.argv.slice(2);
const beginn = Date.now();
const funde = { Ort: [], Maße: [], Kontrast: [], Bild: [], Bedienung: [], Browser: [] };
const artikel = (slug) => `${UEBERSICHT}/${slug}`;
const ALLE = [UEBERSICHT, ...ARTIKEL.map((a) => a.path)];
const haelfte = [ALLE.filter((_, i) => i % 2 === 0), ALLE.filter((_, i) => i % 2)];

const gang = (breite, hoehe, seiten) => ({ art: 'rundgang', breite, los: (funde) => rundgang({ breite, hoehe, seiten, funde }) });
const FENSTER = [[1440, 900], [390, 760]];
const laeufe = [
  ...haelfte.map((h) => gang(390, 760, h)), ...haelfte.map((h) => gang(1440, 900, h)),
  gang(360, 640, [UEBERSICHT, artikel('dellen-ohne-lackieren-entfernen')]), gang(820, 1180, [UEBERSICHT, artikel('lackaufbereitung')]),
  gang(1024, 768, [UEBERSICHT, artikel('spot-repair')]), gang(1280, 720, [UEBERSICHT, artikel('farbtongenauigkeit')]), gang(1920, 940, [UEBERSICHT, artikel('innenaufbereitung')]),
  ...Object.entries({ wege, werkzeuge, nachschlagen, kopf, adressen, tausch, uebernahme, rueckkehr }).flatMap(([name, t]) => FENSTER.map(([breite, hoehe]) => ({ art: 'bedienung', name, breite, los: (funde) => t({ breite, hoehe, funde }) }))),
  ...(MIT_BAUSTEINEN.length ? [0, 1] : []).flatMap((h) => FENSTER.map(([breite, hoehe]) => ({ art: 'bedienung', name: 'bausteine', breite, los: (funde) => bausteine(h)({ breite, hoehe, funde }) }))),
  ...[[1440, 900], [390, 760], [1536, 730, 1.25], [2560, 1300, 1.5], [393, 780, 2.75]].map(([breite, hoehe, schaerfe]) => ({ art: 'kulisse', breite, los: (funde) => kulisse({ breite, hoehe, schaerfe, funde }) })),
].filter((l) => !nur || ([l.art, l.name].some((n) => nur.split(',').includes(n)) && (!wert || wert.split(',').includes(String(l.breite)))));

const ADRESSE = process.env.ADRESSE?.replace(/\/$/, '');
const { basis, stopp } = ADRESSE ? { basis: ADRESSE, stopp: () => {} } : await startePreview(4214);
setzeBasis(basis);

// Fünf Browser zugleich, mehr macht der Rechner nicht zuverlässig mit. Die Aufnahmen in hoher Auflösung (`kulisse`) brauchen
// viel Speicher und werden deshalb zwischen die anderen verteilt.
const schwer = laeufe.filter((l) => l.art === 'kulisse');
const leicht = laeufe.filter((l) => l.art !== 'kulisse');
const warteschlange = leicht.flatMap((l, i) => (i % 3 === 0 && schwer.length ? [schwer.shift(), l] : [l])).concat(schwer);
// Jeder Lauf meldet, wie viel er gemessen hat. Nichts gemessen ist ein Fund und kein bestandener Lauf.
const titel = (l) => `${l.name ?? l.art} ${l.breite}`;
const gemessen = [];
const dauer = [];
const ausfuehren = async (lauf) => {
  const ab = Date.now();
  // Jeder Lauf sammelt für sich. Stürzt sein Browser ab, zählt nur die Wiederholung, und Meldungen des Browsers nennen den Lauf.
  const eigene = Object.fromEntries(Object.keys(funde).map((gebiet) => [gebiet, []]));
  const stellen = (await lauf.los(eigene)) ?? 0;
  for (const [gebiet, liste] of Object.entries(eigene)) funde[gebiet].push(...(gebiet === 'Browser' ? liste.map((x) => `${titel(lauf)}: ${x}`) : liste));
  gemessen.push(stellen);
  dauer.push(`${titel(lauf)} ${((Date.now() - ab) / 1000).toFixed(0)} s`);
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
stopp();

let summe = 0;
for (const [gebiet, liste] of Object.entries(funde)) {
  const einmal = [...new Set(liste)];
  summe += einmal.length;
  console.log(`${einmal.length ? '✗' : '✓'} ${gebiet}: ${einmal.length || 'keine Funde'}`);
  einmal.slice(0, 40).forEach((x) => console.log(`    ${x}`));
  if (einmal.length > 40) console.log(`    … und ${einmal.length - 40} weitere`);
}
if (process.env.ZEITEN) console.log(dauer.join(' · '));
console.log(`[wissen] ${gemessen.length} von ${laeufe.length} Läufen, ${gemessen.reduce((a, b) => a + b, 0)} Messstellen, ${((Date.now() - beginn) / 1000).toFixed(0)} s`);
process.exit(summe || !laeufe.length || gemessen.length < laeufe.length ? 1 : 0);
