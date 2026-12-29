// BAUSTEINE: bedient die Werkzeuge, die ein Artikel aus fertigen Bausteinen zusammensetzt (`data/wissen/bausteine.ts`), so wie
// es dort beschrieben ist. Neue Artikel sind damit ohne eigenen Test geprüft. Verglichen wird immer mit den Angaben im Artikel,
// und zu sehen sein darf stets nur eine Lage. In jeder Lage muss die Schrift lesbar sein: Der Rundgang sieht nur den Anfang,
// deshalb stand in der Frontscheibe erst Weiß auf Hellblau (2026-12-29).
//
// Was hier besteht, ohne in Ordnung zu sein: ein Artikel, dessen Angaben selbst falsch sind (falsches Ergebnis zur Frage,
// falscher Betrag im Text). Am Handy steht das Bild beim Antworten oft außerhalb des Fensters, seine Schrift misst dann nur der breite Lauf. Gerechnet wird hier zwar nach, ob die Regel stimmt, sagt aber nur die Quelle.
import { ARTIKEL } from '../../../data/wissen/bereiche.ts';
import { lauf, regler, zeigen } from './bedienung.mjs';
import { oeffne, warte } from './dienst.mjs';
import { zuSchwach } from './rundgang.mjs';

export const MIT_BAUSTEINEN = ARTIKEL.filter((a) => typeof a.werkzeug === 'object');

/** Die Überschriften der Texte, die im Werkzeug wirklich zu sehen sind. */
const zuSehen = (titel) => {
  const h = [...document.querySelectorAll('#werkzeug [data-an] h3')].filter((e) => !e.closest('[inert]') && e.checkVisibility({ visibilityProperty: true, opacityProperty: true })).map((e) => e.textContent);
  return h.length === 1 && h[0] === titel;
};
/** Das Bild daneben: ein geladenes Foto oder die Zeichnung mit genau einer hervorgehobenen Zone samt Beschriftung. */
const fotoDa = () => [...document.querySelectorAll('[data-stufenbild] img')].some((i) => i.complete && i.naturalWidth > 200);
const zoneDa = (stufe) => document.querySelector('[data-stufenbild]').dataset.stufenbild === stufe && document.querySelectorAll('[data-stufenbild] .wi-zone[data-an]').length === 2;

const PRUEFUNG = {
  stufen: async ({ erwarte, tippe, lesbar }, d, wo) => {
    for (const s of [...d.stufen.slice(1), d.stufen[0]]) {
      await tippe('#werkzeug [role=radio]', s.knopf.replace(/\s+/g, ' '));
      await erwarte(`${wo}: „${s.knopf}“ zeigt nicht „${s.titel}“`, zuSehen, s.titel);
      await erwarte(`${wo}: „${s.knopf}“ ohne Bild`, d.zeichnung ? zoneDa : fotoDa, s.id);
      await lesbar(`${wo}, ${s.knopf}`);
    }
  },
  kurzcheck: async ({ erwarte, tippe, lesbar }, d, wo) => {
    // Jede Frage einmal als erste verneint, dann alle bejaht. Vorher steht immer die Frage selbst da.
    for (const nein of [...d.fragen.map((f) => f.id), 'gut']) {
      for (const f of d.fragen) {
        await erwarte(`${wo}: Frage „${f.frage}“ kommt nicht`, zuSehen, f.frage);
        if (nein === 'gut') await lesbar(`${wo}, Frage ${f.id}`);
        await tippe('#werkzeug button', f.id === nein ? 'Nein' : 'Ja');
      }
      const soll = d.ergebnis.find((e) => e.id === nein).titel;
      await erwarte(`${wo}: Nein bei „${nein}“ führt nicht zu „${soll}“`, zuSehen, soll);
      await lesbar(`${wo}, Ergebnis ${nein}`); await tippe('#werkzeug button', 'Noch einmal');
    }
  },
  checkliste: async ({ seite, erwarte }, d, wo) => {
    const alle = d.gruppen.flatMap(([, punkte]) => punkte).length;
    await seite.evaluate(() => document.querySelectorAll('.wi-abhaken').forEach((l) => l.click()));
    await erwarte(`${wo}: Checkliste zählt nicht bis ${alle}`, (n) => document.querySelectorAll('.wi-abhaken').length === n && document.querySelector('#werkzeug b').textContent === String(n), alle);
  },
  rechnung: async ({ seite, erwarte, tippe }, _, wo) => {
    // 5.000 € Schaden, 300 € Selbstbeteiligung: 5.950 € mit Steuer, davon zahlt die Versicherung 5.650 €, ausgezahlt werden 4.700 €.
    await regler(seite, '#wi-schaden', 5000);
    await tippe('#werkzeug [role=radio]', '300');
    await erwarte(`${wo}: rechnet falsch`, () => {
      const text = document.querySelector('#werkzeug').innerText.replace(/\s+/g, ' ');
      return /Sie zahlen 300 €/.test(text) && /Versicherung 5\.650 €/.test(text) && /Sie erhalten 4\.700 €/.test(text) && /nicht ausgezahlt 950 €/.test(text);
    });
  },
};

/** `haelfte` 0 oder 1: Zwei Browser teilen sich die Artikel, sonst dauert es doppelt so lang wie jeder andere Lauf. */
export const bausteine = (haelfte) => lauf(async (grund) => {
  // Bis das neue Bild ganz da ist, dauert es bis zu zwei Sekunden (Vergrößern in der Frontscheibe).
  const lesbar = async (wo) => { await warte(1900); (await zuSchwach(grund.seite, grund.breit)).forEach((x) => grund.melde(`${wo}: Kontrast ${x}`)); };
  const h = { ...grund, lesbar };
  for (const a of MIT_BAUSTEINEN.filter((_, i) => i % 2 === haelfte)) {
    await oeffne(h.seite, `${a.path}#werkzeug`);
    await zeigen(h.seite, '#werkzeug'); await warte(700);
    await PRUEFUNG[a.werkzeug.art](h, a.werkzeug, a.slug);
  }
});
