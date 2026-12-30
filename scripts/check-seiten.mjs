/**
 * Prüft alle Seiten außer der Startseite bis zur Übernahme durch die App: Wie früh steht der Inhalt da, und sieht man etwas davon,
 * wenn sie ihn übernimmt? Für die Startseite gibt es `npm run startseite`.
 * AUFRUF: npm run seiten                            alles, knapp zwei Minuten
 *         npm run seiten -- ladezeit,fotos          einzelne Teile: ladezeit, fotos, tausch, bildpunkte, bedienung
 *         npm run seiten -- tausch /kontakt         nur diese Seiten (gilt für ladezeit und tausch)
 *         npm run seiten -- tausch --alles          der Tausch an jeder Fensterhöhe jeder Seite, rund fünf Minuten
 *         npm run seiten -- --gegenprobe            baut bekannte Fehler ein und verlangt jede Meldung
 *         ORDNER=<pfad> npm run seiten              ein anderer Build statt dist/. Am Stand vor dem 2026-12-29 muss sie anschlagen
 *
 * LADEZEIT   Handy, schwaches Netz: größtes Element auf jeder Seite in höchstens 2,5 s, und was davor lädt.
 * FOTOS      Der leichte Ausschnitt fürs Handy (data/seitenfotos.ts) zeigt dasselbe wie das ganze Foto.
 * TAUSCH     Handy und Rechner: Der Inhalt steht vor der App da, und nichts springt, verblasst oder verschwindet, wenn sie kommt.
 * BILDPUNKTE Dasselbe an wenigen Stellen Punkt für Punkt: Kein Foto fehlt für ein Bild.
 * BEDIENUNG  Tippen, ausfüllen, scrollen, neu laden, bevor die App da ist. Schrift, Foto oder App kommt spät oder nie.
 *
 * WELCHE SEITEN: alle aus `dist/sitemap.xml`. Eine neue Seite ist damit von selbst dabei. Ob sie ein Foto hat, steht in ihrem HTML; dass
 * es nicht fehlt, prüft `check-erster-inhalt.mjs` beim Bau.
 *
 * ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  1. Die Sekunden gelten für ein nachgestelltes Handy an diesem Rechner. Der echte Server, das echte Netz und ein älteres Gerät können
 *     langsamer sein. Nach dem Hochladen gilt PageSpeed Insights gegen die Live-Adresse.
 *  2. Chrome zählt das Foto hinter der Seite, sobald es zu erscheinen beginnt. Ganz eingeblendet ist es 0,6 s später. Wann, steht in der
 *     Ausgabe, eine Grenze gibt es dafür nicht.
 *  3. Unterhalb des ersten Bildschirms sieht sie jede Art von Baustein einmal, nicht jede Stelle jeder Seite. Ein Baustein ohne
 *     `data-auftritt` kommt nur mit `--alles` dran. Nach größeren Umbauten einmal so laufen lassen.
 *  4. Bildpunkte vergleicht sie an sieben Stellen. Ein Flackern, das kürzer ist als der Abstand zweier Aufnahmen, fällt auch dort nicht auf.
 *  5. Gemessen wird nur in Chrome und in zwei Fenstern, 393 × 780 und 1440 × 900. Browser ohne AVIF nehmen das ganze Foto.
 *  6. Mit der App ändert sich weiterhin, und sie meldet es nicht: Videos laufen an und bekommen ihre Bedienleiste, die Knopfleiste am Handy
 *     gleitet am Seitenende hinaus, auf /karriere öffnet sich danach der Hinweis auf offene Stellen.
 */
import fs from 'node:fs';
import path from 'node:path';
import { DIST_ORDNER } from './lib/dist-ordner.mjs';
import { pruefeDistStand } from './lib/dist-stand.mjs';
import { bedienung } from './lib/seiten/bedienung.mjs';
import { bildpunkte } from './lib/seiten/bildpunkte.mjs';
import { fotos } from './lib/seiten/fotos.mjs';
import { ladezeit } from './lib/seiten/ladezeit.mjs';
import { stellenFuer, tausch } from './lib/seiten/tausch.mjs';
import { HANDY, RECHNER, starteBuehne } from './lib/startseite/dienst.mjs';

const beginn = Date.now();
const angaben = process.argv.slice(2);
const nur = angaben.filter((a) => a.startsWith('/'));
const teile = angaben.filter((a) => !/^(--|\/)/.test(a)).flatMap((a) => a.split(','));
const will = (teil) => !teile.length || teile.includes(teil);
const alles = angaben.includes('--alles');
const ordner = path.resolve(process.env.ORDNER ?? DIST_ORDNER);
if (process.env.ORDNER) console.log(`[seiten] Gemessen wird ${ordner}`); else pruefeDistStand();

const lies = (pfad) => fs.readFileSync(path.join(ordner, pfad, 'index.html'), 'utf8');
const alleSeiten = [...fs.readFileSync(path.join(ordner, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1])
  .filter((p) => p !== '/')
  .map((pfad) => {
    const html = lies(pfad);
    return {
      pfad,
      foto: /data-seitenfoto="[^"]*\/([^/"]+)-hochkant\.avif"/.exec(html)?.[1] ?? '',
      arten: [...new Set([...html.matchAll(/data-auftritt="([a-z]+)/g)].map((m) => m[1]))].filter((a) => a !== 'seitenkopf'),
    };
  });
if (alleSeiten.length < 15) { console.error(`[seiten] ABBRUCH: nur ${alleSeiten.length} Seiten in ${path.join(ordner, 'sitemap.xml')}`); process.exit(1); }
const seiten = nur.length ? alleSeiten.filter((s) => nur.includes(s.pfad)) : alleSeiten;
if (!seiten.length) { console.error(`[seiten] ABBRUCH: ${nur.join(', ')} steht nicht in der Sitemap`); process.exit(1); }

const ersetze = (alt, neu) => (html) => { const h = html.replace(alt, neu); if (h === html) throw new Error(`Gegenprobe greift nicht mehr: ${alt}`); return h; };
const an = (pfad) => alleSeiten.find((s) => s.pfad === pfad);
const MIT_FOTO = '/unfallinstandsetzung-leipzig';
/** Name, Seite, eingebauter Fehler, Teil, erwartete Meldung. */
const GEGENPROBEN = [
  ['App lädt sofort', MIT_FOTO, (h) => ersetze('</head>', `<script type="module" crossorigin src="${/\/assets\/index-[\w-]+\.js/.exec(h)[0]}"></script></head>`)(h), (o) => ladezeit({ ...o, seiten: [an(MIT_FOTO)], nachmessen: false }), /lädt nicht erst nach dem Foto/],
  ['Kein Ausschnitt fürs Handy', MIT_FOTO, ersetze(/<source type="image\/avif"[^>]*>/, ''), (o) => ladezeit({ ...o, seiten: [an(MIT_FOTO)], nachmessen: false }), /statt des leichten Ausschnitts/],
  ['Foto beginnt unsichtbar', MIT_FOTO, ersetze('opacity:.01', 'opacity:0'), (o) => ladezeit({ ...o, seiten: [an(MIT_FOTO)], nachmessen: false }), /Das größte Element/],
  ['Inhalt geleert', '/kontakt', ersetze('</body>', '<script>document.getElementById("root").replaceChildren()</script></body>'), (o) => tausch({ ...o, geraet: HANDY, stellen: [[an('/kontakt'), 'oben']] }), /steht nicht da, solange die App lädt/],
  ['Foto blendet neu ein', MIT_FOTO, ersetze('</body>', '<script>document.querySelector("[data-seitenfoto]").removeAttribute("data-seitenfoto")</script></body>'), (o) => tausch({ ...o, geraet: HANDY, stellen: [[an(MIT_FOTO), 'oben']] }), /fällt beim Tausch von \d+ auf \d+ Prozent zurück/],
  ['Fußzeile anders als mit der App', MIT_FOTO, ersetze('innerHeight-24', 'innerHeight-9e4'), (o) => tausch({ ...o, geraet: RECHNER, stellen: [[an(MIT_FOTO), 'ende']] }), /Beim Tausch springt um|px höher/],
  ['Karten gestaucht', '/karriere', ersetze('flex-grow:6!important', 'flex-grow:1!important'), (o) => tausch({ ...o, geraet: RECHNER, stellen: [[an('/karriere'), 'art:jobbereiche']] }), /springt um/],
  ['Abschnitt unter der Kopfzeile', '/fahrzeugaufbereitung-leipzig', ersetze('scroll-margin-top:88px', 'scroll-margin-top:0'), (o) => tausch({ ...o, geraet: RECHNER, stellen: [[an('/fahrzeugaufbereitung-leipzig'), '#preise']] }), /Der Abschnitt steht vor der App/],
  ['Foto fehlt für einen Augenblick', '/fahrzeugaufbereitung-leipzig', ersetze('</body>', '<script>new MutationObserver(()=>{if(!document.querySelector("[data-vor-der-app]")&&!window.x){window.x=1;const b=document.querySelector("#root .-z-10");b.style.visibility="hidden";setTimeout(()=>{b.style.visibility=""},120)}}).observe(document.getElementById("root"),{childList:true,subtree:true})</script></body>'), (o) => bildpunkte({ ...o, geraet: RECHNER, stellen: [['/fahrzeugaufbereitung-leipzig', 'oben']] }), /Kacheln anders aus/],
  ['Früher Tipp verloren', '/leistungen', ersetze('window.__ccFrueh=', 'window.__nichts='), (o) => bedienung({ ...o, geraet: HANDY }), /Eine Frage, vor der App angetippt, bleibt ohne Wirkung/],
  ['Formular lädt die Seite neu', '/gutschein-fahrzeugaufbereitung-leipzig', ersetze('addEventListener("submit"', 'addEventListener("nichts"'), (o) => bedienung({ ...o, geraet: HANDY }), /lädt die Seite vor der App neu/],
  ['Eingetragenes geht verloren', '/karriere', ersetze(/id="bewerbung-name"([^>]*) name="name"/, 'id="bewerbung-name"$1 name="anders"'), (o) => bedienung({ ...o, geraet: RECHNER }), /geht Eingetragenes verloren/],
  ['Falscher Reiter', '/kontakt', ersetze('#contact-business):target){visibility:hidden;', '#contact-business):target){'), (o) => bedienung({ ...o, geraet: RECHNER }), /zeigt vor der App den Reiter/],
  ['Reiter ohne Platz', '/kontakt', ersetze('visibility:hidden;min-height:100vh', 'visibility:hidden'), (o) => tausch({ ...o, geraet: RECHNER, stellen: [[an('/kontakt'), '#contact-termin']] }), /Beim Tausch springt um/],
  ['Text wartet nicht auf das Skript', MIT_FOTO, ersetze('#root{display:none}', '#nichts{}'), (o) => bedienung({ ...o, geraet: HANDY }), /Fotos laden, bevor das Startskript da ist/],
  ['Fußzeile schon gezeichnet', MIT_FOTO, ersetze('.site-footer-shell{visibility:hidden}', '#nichts{}'), (o) => bedienung({ ...o, geraet: RECHNER }), /wiederbesucht: Chrome zählt vor der App einen Layout-Sprung/],
  ['App wartet immer auf das Foto', MIT_FOTO, ersetze(/setTimeout\((\w+),(\w+)\)\}\)\(/, 'setTimeout($1,9e4)})('), (o) => bedienung({ ...o, geraet: RECHNER }), /startet die App nicht/],
];

const funde = [];
const zeilen = [];
/** Arbeitet die Aufträge mit so vielen Browsern zugleich ab. Jeder bekommt seinen eigenen Server. */
const abarbeiten = async (auftraege, zugleich) => {
  const offen = [...auftraege];
  await Promise.all(Array.from({ length: zugleich }, async () => { for (let a = offen.shift(); a; a = offen.shift()) await a(); }));
};
if (angaben.includes('--gegenprobe')) {
  const proben = GEGENPROBEN.filter(([, pfad, aendere]) => aendere(lies(pfad)));
  await abarbeiten(proben.map(([name, seite, aendere, los, erwartet]) => async () => {
    const buehne = await starteBuehne(ordner, (text, pfad) => (pfad.replace(/\/$/, '') === seite ? aendere(text) : text));
    const gemeldet = [];
    try { await los({ buehne, funde: gemeldet, zeilen: [] }); } catch (e) { gemeldet.push(`Abbruch: ${e.message}`); }
    buehne.stopp();
    const treffer = gemeldet.find((f) => erwartet.test(f));
    if (treffer) zeilen.push(`${name}: gemeldet, „${treffer}“`); else funde.push(`Gegenprobe „${name}“ nicht gemeldet (${gemeldet.join('; ') || 'keine Funde'})`);
  }), 4);
} else {
  const los = (name, teil, dazu) => async () => {
    const buehne = await starteBuehne(ordner);
    try { await teil({ buehne, funde, zeilen, ...dazu }); } catch (e) { funde.push(`${name}: abgebrochen (${e.message})`); }
    buehne.stopp();
  };
  // Die Ladezeit allein, sie reagiert auf jeden Browser nebenan.
  if (will('ladezeit')) await los('Ladezeit', ladezeit, { seiten })();
  if (will('fotos')) await fotos({ ordner, funde, zeilen });
  const auftraege = [];
  const verglichen = {};
  for (const geraet of [HANDY, RECHNER]) {
    if (will('tausch')) {
      const stellen = stellenFuer(seiten, alles);
      const zaehle = async (o) => { const summe = verglichen[geraet.name] ??= [0, 0]; (await tausch(o)).forEach((n, i) => { summe[i] += n; }); };
      // Je Gerät zwei Browser, jeder nimmt sich die Hälfte. Alle Stellen einer Seite bleiben beieinander.
      const haelften = [[], []];
      for (const s of stellen) haelften[seiten.indexOf(s[0]) % 2].push(s);
      haelften.filter((h) => h.length).forEach((h) => auftraege.unshift(los(`${geraet.name}, Tausch`, zaehle, { geraet, stellen: h, alles })));
    }
    if (will('bedienung')) auftraege.push(los(`${geraet.name}, Bedienung`, bedienung, { geraet }));
    if (will('bildpunkte')) auftraege.push(los(`${geraet.name}, Bildpunkte`, bildpunkte, { geraet }));
  }
  await abarbeiten(auftraege, 4);
  for (const [geraet, [stellen, inhalte]] of Object.entries(verglichen)) zeilen.push(`${geraet}: Tausch an ${stellen} Stellen Bild für Bild verglichen, ${inhalte} Texte und Bilder`);
}
zeilen.forEach((z) => console.log(`[seiten] ${z}`));
funde.forEach((f) => console.log(`[seiten] ✗ ${f}`));
console.log(`[seiten] ${funde.length ? `${funde.length} Funde` : 'ok'}, ${Math.round((Date.now() - beginn) / 1000)} s`);
process.exit(funde.length ? 1 : 0);
