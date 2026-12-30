// TAUSCH: Der ausgelieferte Inhalt steht schon da, bevor die App geladen ist (lib/erstaufbau.ts). Geprüft wird, dass man nicht sieht,
// wie sie ihn übernimmt. Verglichen wird Bild für Bild alles, was gerade im Fenster steht.
//
// WO: ganz oben auf jeder Seite, bei jeder Art von Baustein einmal und am Ende von zwei Seiten. Mit `--alles` auf jeder Seite jede
// Fensterhöhe. Die Arten nennt niemand von Hand: Sie stehen als `data-auftritt` im ausgelieferten HTML.
import { BEOBACHTE, NACHZUEGLER } from '../tausch-beobachten.mjs';
import { mitBrowser, rufe, vorDerApp, warte } from '../startseite/dienst.mjs';

/** Links auf einen Abschnitt. Sein Ziel steht unter der Kopfzeile (App.tsx), auf manchen Seiten mit eigenem Abstand. */
const ANKER = ['/fahrzeugaufbereitung-leipzig#preise', '/kontakt#contact-termin', '/impressum#ki-verzeichnis'];
/** Zwei Seiten, an deren Ende der Tausch geprüft wird: mit Foto dahinter und eine kurze ohne. */
const ENDEN = ['/unfallinstandsetzung-leipzig', '/kontakt'];
/** Die Leiste am Handy gleitet am Ende der Seite hinaus, sobald die App da ist (hooks/useNaheSeitenende.ts). Das war immer so. */
const LEISTE = '[data-feste-leiste=unten] *';
/** Der Bereich unter den Reitern auf /kontakt bleibt verborgen und fensterhoch, bis die App den richtigen zeigt (scripts/lib/erst-der-inhalt.mjs). */
const REITER = '[data-reiter] *';
/** Die Fotos der Stimmen zeigt die App am Handy in einem größeren Rahmen, mit demselben Ausschnitt (Stimmen.tsx). */
const STIMMEN = '[data-auftritt=stimmen] img';

/** Alle Stellen für ein Gerät: Seite und wohin gerollt wird (`oben`, `ende`, `art:<Name>`, `fenster:<Nummer>`, `#abschnitt`). */
export const stellenFuer = (seiten, alles) => {
  if (alles) return seiten.flatMap((s) => [[s, 'oben'], [s, 'fenster:1']]);
  const arten = new Map();
  // Die Seite mit den wenigsten Stellen bekommt die nächste Art, so kommt jede möglichst einmal mehr dran.
  const zahl = new Map(seiten.map((s) => [s, 0]));
  for (const art of new Set(seiten.flatMap((s) => s.arten))) {
    const wo = seiten.filter((s) => s.arten.includes(art)).sort((a, b) => zahl.get(a) - zahl.get(b))[0];
    zahl.set(wo, zahl.get(wo) + 1);
    arten.set(art, wo);
  }
  const an = (pfad) => seiten.find((s) => s.pfad === pfad);
  return [
    ...seiten.map((s) => [s, 'oben']),
    ...[...arten].map(([art, s]) => [s, `art:${art}`]),
    ...ENDEN.map((p) => [an(p), 'ende']),
    ...ANKER.map((p) => [an(p.split('#')[0]), `#${p.split('#')[1]}`]),
  ].filter(([s]) => s);
};

/** Läuft in der Seite: rollt hin und nennt Stelle, Seitenende und ob die Leiste dort schon hinausgleitet. */
const ROLLE = (wohin) => {
  const ende = document.documentElement.scrollHeight - innerHeight;
  const [was, wert] = wohin.split(':');
  let y = scrollY;
  if (was === 'ende') y = ende;
  if (was === 'fenster') y = +wert * innerHeight;
  if (was === 'art') { const r = document.querySelector(`[data-auftritt^="${wert}"]`).getBoundingClientRect(); y = r.top + scrollY + Math.min(r.height / 2, innerHeight * 0.4) - innerHeight / 2; }
  y = Math.round(Math.max(0, Math.min(ende, y)));
  if (y !== Math.round(scrollY)) scrollTo({ top: y, behavior: 'instant' });
  return { y, ende: Math.round(ende), nahe: ende - y < innerHeight * 0.75 };
};
/** Läuft in der Seite: Jedes Foto, das im Fenster steht, ist geladen. Was sein Behälter abschneidet (hintere Karten im Karussell), holt der Browser erst, wenn es hineinrückt. */
const BILDER_DA = () => new Promise((fertig) => {
  const bilder = [...document.querySelectorAll('#root img')];
  const seher = new IntersectionObserver((liste) => { seher.disconnect(); fertig(liste.every((e) => !e.isIntersecting || !e.boundingClientRect.width || e.target.naturalWidth)); });
  bilder.forEach((b) => seher.observe(b));
  if (!bilder.length) fertig(true);
});

/** Läuft in der Seite: Wie weit das Foto hinter der Seite eingeblendet ist, Bild für Bild. Gesucht über die Datei, nicht über das Merkmal der ausgelieferten Fassung. */
const FOTO_SPUR = (datei) => {
  window.spur = [];
  const sieh = () => {
    const bild = [...document.querySelectorAll('#root .-z-10 img')].find((b) => b.getAttribute('src').includes(datei));
    let d = bild?.naturalWidth ? 1 : 0;
    for (let e = bild; e; e = e.parentElement) d *= +getComputedStyle(e).opacity;
    window.spur.push(d);
    if (!window.tausch?.fertig) requestAnimationFrame(sieh);
  };
  requestAnimationFrame(sieh);
};
/** Das größte Element ist gezeichnet, nicht nur geladen. Auf einem beschäftigten Rechner liegt dazwischen eine halbe Sekunde. */
const GEZEICHNET = (datei) => new Promise((fertig) => {
  new PerformanceObserver((l) => { if (l.getEntries().some((e) => !datei || e.url.includes(datei))) fertig(true); }).observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => fertig(false), 4000);
});

/** Nennt, wie viele Stellen und wie viele Texte und Bilder verglichen wurden. */
export const tausch = ({ buehne, geraet, stellen, alles, funde }) => mitBrowser(geraet, async (seite) => {
  await seite.setCacheEnabled(false);
  // Ein frischer Browser malt sein erstes Bild erst nach rund einer Sekunde. Dann wäre die App womöglich schneller als das Foto.
  await rufe(seite, `${buehne.basis}/impressum`);
  await seite.evaluate(GEZEICHNET, '');
  const offen = [...stellen];
  let verglichen = 0, gesehen = 0;
  for (let stelle = offen.shift(); stelle; stelle = offen.shift()) {
    const [{ pfad, foto }, wohin] = stelle;
    const anker = wohin.startsWith('#') ? wohin.slice(1) : '';
    const verborgen = pfad === '/kontakt' && anker;
    const wo = `${geraet.name}, ${pfad}${anker ? wohin : wohin === 'oben' ? '' : ` (${wohin})`}`;
    const melde = (x) => funde.push(`${wo}: ${x}`);
    const oben = () => seite.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), anker);
    let vor = null, vorher = 0;
    if (!await vorDerApp({ seite, buehne, melde }, pfad + (anker ? wohin : ''), async () => {
      if (wohin === 'oben') {
        await seite.evaluate(FOTO_SPUR, foto || '?');
        if (!await seite.evaluate(GEZEICHNET, foto)) melde(`${foto ? 'Das Foto hinter der Seite' : 'Der Text'} ist nicht gezeichnet, solange die App lädt`);
      }
      vor = await seite.evaluate(ROLLE, wohin);
      if (wohin !== 'oben') { await seite.waitForFunction(BILDER_DA, { timeout: 2500, polling: 50 }).catch(() => melde('Fotos im Fenster laden nicht, solange die App fehlt')); await warte(150); }
      if (anker) vorher = await oben();
      await seite.evaluate(BEOBACHTE, [vor.nahe && LEISTE, geraet.width < 1024 && STIMMEN, verborgen && REITER].filter(Boolean).join());
      await warte(60);
    })) continue;
    await seite.waitForFunction(() => window.tausch.fertig, { timeout: 8000, polling: 50 }).catch(() => { /* zu wenige Bilder, die nächste Zeile meldet es */ });
    const { stellen: anzahl, danach, fehler } = await seite.evaluate(() => window.tausch);
    verglichen += anzahl;
    gesehen += 1;
    if (danach < 15 || anzahl < 4) melde(`nicht geprüft (${anzahl} Texte und Bilder, ${danach} Bilder nach dem Tausch)`);
    for (const [was, liste] of Map.groupBy(Object.entries(fehler), ([, x]) => x)) melde(`Beim Tausch ${was}: ${liste[0][0]}${liste.length > 1 ? ` und ${liste.length - 1} weitere` : ''}`);
    const nach = await seite.evaluate(ROLLE, '');
    if (Math.abs(nach.y - vor.y) > 1) melde(`Die Seite rollt beim Tausch von ${vor.y} auf ${nach.y} px`);
    if (!verborgen && Math.abs(nach.ende - vor.ende) > 1) melde(`Die Seite ist mit der App ${nach.ende - vor.ende} px höher`);
    if (anker) {
      const nachher = await oben();
      if (Math.abs(nachher - vorher) > 3 || vorher < 80 || vorher > 230) melde(`Der Abschnitt steht vor der App bei ${vorher} px, danach bei ${nachher} px`);
    }
    if (wohin === 'oben') {
      const nachzuegler = await seite.evaluate(NACHZUEGLER);
      if (nachzuegler) melde(`Das größte Element ${nachzuegler}`);
      const spur = await seite.evaluate(() => window.spur);
      const rueckfall = spur.reduce((a, d, i) => (i && spur[i - 1] - d > a[0] - a[1] ? [spur[i - 1], d] : a), [0, 0]);
      if (foto && !spur.some((d) => d > 0.99)) melde('Das Foto hinter der Seite wird nie ganz sichtbar');
      if (rueckfall[0] - rueckfall[1] > 0.05) melde(`Das Foto hinter der Seite fällt beim Tausch von ${Math.round(rueckfall[0] * 100)} auf ${Math.round(rueckfall[1] * 100)} Prozent zurück`);
      // Weiter unten blendet noch ein, was ins Fenster kommt.
      const unten = await seite.evaluate(() => [...document.querySelectorAll('[data-auftritt^=karte-],[data-auftritt^=preis-],[data-auftritt^=faq-]')].filter((e) => e.getBoundingClientRect().top > innerHeight * 1.3).map((e) => +getComputedStyle(e).opacity));
      if (unten.length && !unten.some((d) => d < 0.1)) melde('Weiter unten blendet nichts mehr ein');
    }
    if (alles && wohin.startsWith('fenster:') && vor.y < vor.ende) offen.unshift([stelle[0], `fenster:${+wohin.split(':')[1] + 1}`]);
  }
  return [gesehen, verglichen];
}, { fehler: funde });
