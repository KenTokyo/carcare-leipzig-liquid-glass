// BESTAND: Steht jeder Text der heutigen Wissensseiten auch im Vorschlag, in der Ansicht „Texte“ und in der Notizseite?
//   npx tsx docs/blog-redesign/vorschau/werkzeug/bestand.mjs     (vorher bauen.mjs und notizseite.mjs; braucht Internet, etwa 10 s)
// Liest die acht Seiten von der echten Website, nicht aus dem Quelltext. So fällt auch auf, wenn dort inzwischen etwas geändert wurde.
//
// ⚠️ WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST:
//  1. Sie prüft nur, ob ein Text vorkommt, nicht ob er an der richtigen Stelle steht.
//  2. Texte, die im Vorschlag dazugekommen sind, bemerkt sie nicht.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { knowledgeArticles } from '../../../../data/knowledgeArticles.ts';
import { mitBrowser, oeffne, WURZEL } from './dienst.mjs';

const LIVE = 'https://www.carcare-center.de';
const NOTIZ = path.join(WURZEL, 'docs/blog-redesign/hub-notizseite.md');
// Beschriftungen der heutigen Bedienung, keine Inhalte
const BEDIENUNG = /^(Artikel lesen|Start|FAQ|Im Artikel|Weiterlesen|Adresse|Öffnungszeiten|Autoaufbereitung Wissen|\(öffnet in einem neuen Tab\)|\d+ Min\. Lesezeit|An den Tierkliniken 42 04103 Leipzig|Mo–Fr: .*|04103 Leipzig)$/;
// Im Vorschlag bewusst anders: kleine Zeilen über den Überschriften entfallen, die Hauptüberschrift ist als Frage gestellt
// (Ansicht „Konzept“, „Das ist zu entscheiden“), der zweite Knopf im Artikel führt zur passenden Leistung.
const BEWUSST = new Set(['Artikel ansehen', 'Themenbereiche', 'Erste Ratgeber', 'Kontaktabschluss', 'CarCare Center Leipzig', 'Fahrzeugaufbereitung Leipzig', 'Autoaufbereitung, Fahrzeugpflege und Werterhalt verständlich erklärt.']);
const glatt = (s) => s.replace(/[\u00ad\u200b]/g, '').replace(/[\s\u00a0\u202f]+/g, ' ').trim();

/* läuft im Browser */
const sammle = () => {
  const haupt = document.querySelector('main') ?? document.body;
  haupt.querySelectorAll('br').forEach((b) => b.replaceWith(' '));
  const texte = [];
  haupt.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,a,button,summary,span').forEach((e) => {
    if (e.closest('nav[aria-label="Breadcrumb"], footer, header.navbar, [aria-hidden="true"]')) return;
    if (e.querySelector('h1,h2,h3,h4,p,li,dt,dd,a,button,summary,span')) {
      // Mischfall: eigener Text neben Kindelementen zählt trotzdem
      const eigen = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).map((n) => n.data);
      if (eigen.length) texte.push(...eigen);
      return;
    }
    if (e.closest('h1,h2,h3,h4') && e.tagName === 'SPAN') return;
    texte.push(e.textContent);
  });
  haupt.querySelectorAll('h1,h2,h3,h4').forEach((e) => texte.push(e.textContent));
  return { texte, titel: document.title, beschreibung: document.querySelector('meta[name="description"]')?.content ?? '' };
};

const ohneMarkdown = (md) => md.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|~~|<\/?(?:details|summary)>/g, '').replace(/^\s*(?:#{1,3}|>|-(?: \[[ x]\])?|\d+\.)\s+/gm, '').replace(/^\|.*\|$/gm, (zeile) => zeile.replaceAll('|', ' '));

const fehlend = await mitBrowser(async ({ browser, basis }) => {
  const vorschau = await oeffne(browser, basis, { breite: 1440, hoehe: 900 });
  const teile = await vorschau.evaluate(() => {
    const text = (s) => [...document.querySelectorAll(s)].map((e) => [...e.querySelectorAll('*')].filter((x) => !x.children.length || [...x.childNodes].some((n) => n.nodeType === 3 && n.data.trim())).map((x) => x.textContent).join(' \n ') + ' \n ' + e.textContent).join(' \n ');
    const rahmen = text('.abschluss');
    return {
      vorschlag: Object.fromEntries([...document.querySelectorAll('[data-ansicht]')].map((v) => [v.dataset.ansicht, `${text(`[data-ansicht="${v.dataset.ansicht}"]`)} ${rahmen}`])),
      texte: text('[data-ansicht="texte"]'),
    };
  });
  const notiz = existsSync(NOTIZ) ? glatt(ohneMarkdown(readFileSync(NOTIZ, 'utf8'))) : null;
  const seiten = [['/autoaufbereitung-wissen', 'blog'], ...knowledgeArticles.map((a) => [a.path, `artikel-${a.slug}`])];
  return Promise.all(seiten.map(async ([pfad, ansicht]) => {
    const s = await browser.newPage();
    await s.setJavaScriptEnabled(false);
    const antwort = await s.goto(LIVE + pfad, { waitUntil: 'domcontentloaded', timeout: 25000 });
    if (!antwort.ok()) throw new Error(`${pfad}: ${antwort.status()}`);
    const { texte, titel, beschreibung } = await s.evaluate(sammle);
    await s.close();
    const alle = [...new Set(texte.map(glatt))].filter((x) => x.length > 2 && !BEDIENUNG.test(x));
    const ziele = [
      ['Vorschlag', glatt(teile.vorschlag[ansicht]), alle.filter((x) => !BEWUSST.has(x))],
      ['Ansicht „Texte“', glatt(teile.texte), [...alle, glatt(titel), glatt(beschreibung)]],
      ...(notiz === null ? [] : [['Notizseite', notiz, [...alle, glatt(titel), glatt(beschreibung)]]]),
    ];
    return { pfad, zahl: alle.length, ergebnis: ziele.map(([name, ganz, liste]) => [name, liste.filter((x) => !ganz.includes(x))]) };
  }));
});

let summe = 0;
for (const { pfad, zahl, ergebnis } of fehlend) {
  console.log(`${pfad}: ${zahl} Textstellen`);
  for (const [name, liste] of ergebnis) {
    summe += liste.length;
    if (liste.length) console.log(`  ✗ fehlt in ${name}:\n${liste.map((x) => `      ${x.slice(0, 150)}`).join('\n')}`);
  }
}
console.log(existsSync(NOTIZ) ? '' : 'Notizseite noch nicht erzeugt, nicht verglichen.');
console.log(summe ? `✗ ${summe} fehlende Stellen` : '✓ Alles vorhanden');
process.exitCode = summe ? 1 : 0;
