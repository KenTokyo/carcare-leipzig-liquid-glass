/**
 * Prüft die Startseite bis zur Übernahme durch die App: Wie früh steht das große Foto da, und sieht man etwas davon?
 * AUFRUF: npm run startseite                          alles, rund 25 s
 *         npm run startseite -- ladezeit,vorhang      einzelne Teile: ladezeit, foto, vorhang, tausch, bedienung
 *         npm run startseite -- --gegenprobe          baut bekannte Fehler ein und verlangt jede Meldung
 *         ORDNER=<pfad> npm run startseite            ein anderer Build statt dist/. Am Stand vor dem 2026-12-29 muss sie anschlagen
 *
 * LADEZEIT  Handy, schwaches Netz: größtes Element in höchstens 2,5 s, und was davor lädt.
 * FOTO      Die leichte Fassung fürs Handy (AVIF) zeigt dasselbe Bild wie das WebP.
 * VORHANG   Erster Aufruf: Er deckt, zeigt das richtige Foto, geht auf wie immer. Auch wenn die App nie kommt.
 * TAUSCH    Zweiter Besuch und Links auf Abschnitte: Der Inhalt steht vor der App da, und den Wechsel sieht man nicht.
 * BEDIENUNG Tippen, scrollen, neu laden, bevor die App da ist. Schrift, Foto oder das Ende der Seite kommt spät oder nie.
 *
 * ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST (Pflichtfrage aus CLAUDE.md):
 *  1. Die Sekunden gelten für ein nachgestelltes Handy an diesem Rechner. Der echte Server, das echte Netz und ein älteres Gerät
 *     können langsamer sein. Nach dem Hochladen gilt PageSpeed Insights gegen die Live-Adresse.
 *  2. Mit Vorhang zählt der Augenblick, in dem das Foto dahinter gezeichnet ist. Man sieht es dann durch den Schleier. Wann der
 *     Vorhang aufgeht, steht in der Ausgabe. Geprüft ist nur, dass er nach der App nicht länger braucht als früher.
 *  3. Sie vergleicht Lage, Deckkraft und Dateinamen, nicht die Bildpunkte. Eine falsche Farbe fiele nur auf Aufnahmen auf.
 *  4. Gemessen wird nur in Chrome. Browser ohne AVIF nehmen das schwerere WebP und sind damit nicht gemessen.
 *  5. In vollem Umfang nur in zwei Fenstern, 393 × 780 und 1440 × 900. In einem hohen Handyfenster zählt nur die Fußzeile, auf dem
 *     Tablet quer nur die Bedienung.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { DIST_ORDNER } from './lib/dist-ordner.mjs';
import { pruefeDistStand } from './lib/dist-stand.mjs';
import { bedienung } from './lib/startseite/bedienung.mjs';
import { HANDY, HANDY_HOCH, RECHNER, starteBuehne, TABLET_QUER } from './lib/startseite/dienst.mjs';
import { ladezeit } from './lib/startseite/ladezeit.mjs';
import { tausch } from './lib/startseite/tausch.mjs';
import { vorhang } from './lib/startseite/vorhang.mjs';

const beginn = Date.now();
const teile = process.argv.slice(2).filter((a) => !a.startsWith('--')).flatMap((a) => a.split(','));
const will = (teil) => !teile.length || teile.includes(teil);
const ordner = path.resolve(process.env.ORDNER ?? DIST_ORDNER);
if (process.env.ORDNER) console.log(`[startseite] Gemessen wird ${ordner}`); else pruefeDistStand();

/** Mittlerer Abstand je Farbwert (0 bis 255). Dieselbe Aufnahme in zwei Formaten liegt bei rund 2, ein anderes Motiv bei über 20. */
const foto = async (funde, zeilen) => {
  const datei = (art) => path.join(ordner, 'assets', `hero-leipzig-carcare-mobile.${art}`);
  if (!fs.existsSync(datei('avif'))) { funde.push('Die leichte Fassung des Kopffotos (AVIF) fehlt'); return; }
  const [a, b] = await Promise.all(['avif', 'webp'].map(async (art) => ({ kb: Math.round(fs.statSync(datei(art)).size / 1024), mass: await sharp(datei(art)).metadata(), punkte: await sharp(datei(art)).resize(436).removeAlpha().raw().toBuffer() })));
  const abstand = a.punkte.length === b.punkte.length ? a.punkte.reduce((s, x, i) => s + Math.abs(x - b.punkte[i]), 0) / a.punkte.length : 255;
  if (a.mass.width !== b.mass.width || a.mass.height !== b.mass.height || abstand > 5) funde.push(`AVIF und WebP des Kopffotos zeigen nicht dasselbe Bild (Abstand ${abstand.toFixed(1)}). Beide neu erzeugen: npm run images`);
  if (a.kb > b.kb * 0.7) funde.push(`Das AVIF ist mit ${a.kb} KB kaum leichter als das WebP mit ${b.kb} KB`);
  zeilen.push(`Kopffoto fürs Handy: AVIF ${a.kb} KB, WebP ${b.kb} KB, Abstand ${abstand.toFixed(1)}`);
};

const ersetze = (alt, neu) => (html) => { const h = html.replace(alt, neu); if (h === html) throw new Error(`Gegenprobe greift nicht mehr: ${alt}`); return h; };
const GEGENPROBEN = [
  ['App lädt sofort', (h) => ersetze('</head>', `<script type="module" crossorigin src="${/\/assets\/index-[\w-]+\.js/.exec(h)[0]}"></script></head>`)(h), (o) => ladezeit({ ...o, laeufe: 1 }), /lädt nicht erst nach dem Kopffoto/],
  ['Kein AVIF', ersetze(/<source type="image\/avif"[^>]*>/, ''), (o) => ladezeit({ ...o, laeufe: 1 }), /statt der leichteren AVIF-Fassung/],
  ['Inhalt geleert', ersetze('</body>', '<script>document.getElementById("root").replaceChildren()</script></body>'), (o) => tausch({ ...o, geraet: HANDY, stellen: [''] }), /steht nicht da, solange die App lädt/],
  ['Seite hinter dem Vorhang', ersetze('[data-hinter-vorhang=aus]{display:none}', '[data-hinter-vorhang=aus]{}'), (o) => vorhang({ ...o, geraet: HANDY }), /Dahinter zeichnet der Browser/],
  ['Anderes Foto im Vorhang', ersetze('setProperty("--cc-kopffoto"', 'setProperty("--nichts"'), (o) => vorhang({ ...o, geraet: HANDY }), /Er zeigt vor der App/],
  ['Vorhang ohne App', ersetze('classList.remove("cc-preloading")', 'classList.remove("nichts")'), (o) => vorhang({ ...o, geraet: RECHNER }), /bleibt für immer zu/],
  ['Abschnitt unter der Kopfzeile', ersetze('scroll-margin-top:88px', 'scroll-margin-top:0'), (o) => tausch({ ...o, geraet: RECHNER, stellen: ['faq'] }), /Der Abschnitt steht vor der App/],
  ['Karten gestaucht', ersetze('flex-grow:6!important', 'flex-grow:1!important'), (o) => tausch({ ...o, geraet: RECHNER, stellen: ['leistungen'] }), /springt um/],
  ['Kopffoto wandert nicht', ersetze('view-timeline:--kopf', '--nichts:0'), (o) => tausch({ ...o, geraet: RECHNER, stellen: ['leistungen'] }), /springt um \d+ px: Bild hero-leipzig/],
  ['Kachelhöhe nicht gemessen', ersetze('[style*="--kachel-hoehe"]', '[style*="--nichts"]'), (o) => tausch({ ...o, geraet: HANDY, stellen: ['unfall-schaden'] }), /springt um/],
  ['Fußzeile zählt mit', ersetze('</head>', '<style>.site-footer-shell img{visibility:visible!important}</style></head>'), (o) => tausch({ ...o, geraet: HANDY_HOCH, stellen: [''] }), /größte Element kommt erst mit der App: footer-/],
  ['Text wartet nicht auf das Skript', ersetze('#root{display:none}', '#nichts{}'), (o) => bedienung({ ...o, geraet: HANDY }), /Fotos laden neben dem Kopffoto/],
  ['Text wartet zu kurz auf die Schrift', ersetze(/,1e3,(?=2500,8e3\))/, ',300,'), (o) => bedienung({ ...o, geraet: HANDY }), /erst in der Ersatzschrift/],
  ['Früher Tipp verloren', ersetze('window.__ccFrueh=', 'window.__nichts='), (o) => bedienung({ ...o, geraet: HANDY }), /vor der App angetippt, bleibt ohne Wirkung/],
];

const funde = [];
const zeilen = [];
if (process.argv.includes('--gegenprobe')) {
  const html = fs.readFileSync(path.join(ordner, 'index.html'), 'utf8');
  // Drei zugleich: Mehr Browser bremsen einander, und die Fehler sollen aus dem richtigen Grund auffallen.
  const offen = GEGENPROBEN.filter(([, aendere]) => aendere(html));
  await Promise.all(Array.from({ length: 3 }, async () => {
    for (let probe = offen.shift(); probe; probe = offen.shift()) {
      const [name, aendere, los, erwartet] = probe;
      const buehne = await starteBuehne(ordner, (text, pfad) => (pfad === '/' ? aendere(text) : text));
      const gemeldet = [];
      try { await los({ buehne, funde: gemeldet, zeilen: [] }); } catch (e) { gemeldet.push(`Abbruch: ${e.message}`); }
      buehne.stopp();
      const treffer = gemeldet.find((f) => erwartet.test(f));
      if (treffer) zeilen.push(`${name}: gemeldet, „${treffer}“`); else funde.push(`Gegenprobe „${name}“ nicht gemeldet (${gemeldet.join('; ') || 'keine Funde'})`);
    }
  }));
} else {
  const los = async (name, teil, angaben) => {
    const buehne = await starteBuehne(ordner);
    try { await teil({ buehne, funde, zeilen, ...angaben }); } catch (e) { funde.push(`${name}: abgebrochen (${e.message})`); }
    buehne.stopp();
  };
  // Die Ladezeit allein, sie reagiert auf jeden Browser nebenan.
  if (will('ladezeit')) await los('Ladezeit', ladezeit);
  if (will('foto')) await foto(funde, zeilen);
  const TEILE = { vorhang, tausch, bedienung };
  const laeufe = [HANDY, RECHNER].flatMap((geraet) => Object.keys(TEILE).map((name) => [name, { geraet }]));
  // Zwei Fenster, in denen am 2026-12-29 etwas anderes schiefging als an Handy und Rechner: die Fußzeile und die Karten.
  laeufe.push(['tausch', { geraet: HANDY_HOCH, stellen: [''] }], ['bedienung', { geraet: TABLET_QUER }]);
  await Promise.all(laeufe.filter(([name]) => will(name)).map(([name, angaben]) => los(`${angaben.geraet.name}, ${name}`, TEILE[name], angaben)));
}
zeilen.forEach((z) => console.log(`[startseite] ${z}`));
funde.forEach((f) => console.log(`[startseite] ✗ ${f}`));
console.log(`[startseite] ${funde.length ? `${funde.length} Funde` : 'ok'}, ${Math.round((Date.now() - beginn) / 1000)} s`);
process.exit(funde.length ? 1 : 0);
