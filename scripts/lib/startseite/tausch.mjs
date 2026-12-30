// TAUSCH OHNE VORHANG (zweiter Besuch im selben Tab, Neuladen, Link auf einen Abschnitt): Der ausgelieferte Inhalt steht schon da,
// bevor die App geladen ist (lib/erstaufbau.ts). Geprüft wird, dass man den Tausch nicht sieht. Verglichen wird
// alles, was vor der App im Fenster steht.
import { BEOBACHTE, NACHZUEGLER } from '../tausch-beobachten.mjs';
import { mitBrowser, vorDerApp, warte } from './dienst.mjs';

/** Unter der Kopfzeile, wohin die App einen Abschnitt aus der Adresse stellt (App.tsx). */
const ANKER_PX = 88;
const STELLEN = ['', 'leistungen', 'unfall-schaden', 'zielgruppen', 'autoaufbereitung', 'bewertungen', 'faq', 'kontakt-daten'];
/** Über diesen Abschnitten steht noch ein Streifen des Ablaufs davor. Welcher seiner Schritte zu sehen ist, weiß erst die App: Karte und Foto dahinter blenden dann um. */
const AUSSER = { zielgruppen: '#unfall-schaden :is(article *,img)', bewertungen: '#autoaufbereitung-ablauf :is(article *,img)' };

const oben = (id) => Math.round(document.getElementById(id).getBoundingClientRect().top);
/** Das Kopffoto ist gezeichnet, nicht nur geladen. Auf einem beschäftigten Rechner liegt dazwischen eine halbe Sekunde. */
const GEZEICHNET = () => new Promise((fertig) => {
  new PerformanceObserver((l) => { if (l.getEntries().some((e) => /hero-leipzig/.test(e.url))) fertig(true); }).observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => fertig(false), 4000);
});

export const tausch = ({ buehne, geraet, funde, zeilen, stellen = STELLEN }) => mitBrowser(geraet, async (seite) => {
  await seite.setCacheEnabled(false);
  let verglichen = 0;
  for (const id of stellen) {
    const wo = `${geraet.name}, /${id ? `#${id}` : ''}`;
    const melde = (x) => funde.push(`${wo}: ${x}`);
    let vorher = ANKER_PX;
    if (!await vorDerApp({ seite, buehne, melde }, `/?preloader=0${id ? `#${id}` : ''}`, async () => {
      if (id) vorher = await seite.evaluate(oben, id);
      else if (!await seite.evaluate(GEZEICHNET)) melde('Das Kopffoto ist nicht das größte Element, solange die App lädt');
      await seite.evaluate(BEOBACHTE, AUSSER[id]);
      await warte(100);
    })) continue;
    await seite.waitForFunction(() => window.tausch.fertig, { timeout: 8000, polling: 50 }).catch(() => { /* zu wenige Bilder, die nächste Zeile meldet es */ });
    const { stellen: anzahl, danach, fehler } = await seite.evaluate(() => window.tausch);
    verglichen += anzahl;
    if (danach < 15 || anzahl < 8) melde(`nicht geprüft (${anzahl} Stellen, ${danach} Bilder nach dem Tausch)`);
    for (const [was, liste] of Map.groupBy(Object.entries(fehler), ([, x]) => x)) melde(`Beim Tausch ${was}: ${liste[0][0]}${liste.length > 1 ? ` und ${liste.length - 1} weitere` : ''}`);
    if (id) {
      const nachher = await seite.evaluate(oben, id);
      if (Math.abs(vorher - ANKER_PX) > 3 || Math.abs(nachher - ANKER_PX) > 4) melde(`Der Abschnitt steht vor der App bei ${vorher} px, danach bei ${nachher} px, richtig sind ${ANKER_PX}`);
    } else {
      const nachzuegler = await seite.evaluate(NACHZUEGLER);
      if (nachzuegler) melde(`Das größte Element ${nachzuegler}`);
      if (!await seite.evaluate(() => [...document.querySelectorAll('[data-auftritt]')].some((e) => +getComputedStyle(e).opacity < 0.1))) melde('Weiter unten blendet nichts mehr ein');
    }
  }
  zeilen.push(`${geraet.name}: Tausch an ${stellen.length} ${stellen.length === 1 ? 'Stelle' : 'Stellen'} Bild für Bild verglichen, ${verglichen} Texte und Bilder`);
}, { fehler: funde });
