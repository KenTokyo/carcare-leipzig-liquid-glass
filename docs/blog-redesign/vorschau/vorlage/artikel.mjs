// Artikelvorlage: alle Texte aus data/knowledgeArticles.ts, unverändert und vollständig.
import { bild, datum, live, plakette, symbol, t, TELEFON } from './hilfen.mjs';
import { artikelkarte, faqBlock } from './uebersicht.mjs';
import { baustein, BAUSTEIN_NAME } from './bausteine.mjs';
import { ARTIKELRAHMEN } from '../inhalt/bestand.mjs';
import { KARTEN } from '../inhalt/uebersicht.mjs';
import { OHNE_PREIS, PREISE, VERANTWORTLICH, ZUSATZ } from '../inhalt/artikelzusatz.mjs';

const liste = (punkte, zeichen) => `<ul class="haken">${punkte.map((p) => `<li>${symbol(zeichen, 18)}<span>${t(p)}</span></li>`).join('')}</ul>`;

export const artikelansicht = (a, alle) => {
  const z = ZUSATZ[a.slug];
  const id = (s) => `${a.slug}-${s}`;
  const ohnePreis = OHNE_PREIS[z.ohnePreis ?? 'voranschlag'];
  const abschnitte = [
    ['definition', 'Definition'], ['baustein', BAUSTEIN_NAME[z.baustein], true], ['lohnt', 'Wann lohnt sich das?'], ['ablauf', 'Ablauf'],
    ['kosten', 'Kostenfaktoren'], ['tipps', 'Profi-Tipps'], ['fehler', 'Häufige Fehler'], ['faq', 'Fragen'],
  ];
  const weitere = a.relatedSlugs.map((s) => alle.find((x) => x.slug === s)).filter(Boolean);
  return `<article class="ansicht artikel" data-ansicht="artikel-${a.slug}" hidden>
  <div class="feld art-kopf">
    <header class="block block--verlauf art-titel">
      <nav class="pfad" aria-label="Pfad"><a href="#blog">Wissen</a>${symbol('chevron-right', 14)}<span>${t(a.cardTitle)}</span></nav>
      <p class="karte-zeile">${plakette(KARTEN[a.slug].plakette)}<span>${t(a.category)}</span></p>
      <h1 tabindex="-1">${t(a.title)}</h1>
      <p class="antwort">${t(a.introAnswer)}</p>
      <div class="knopfreihe">${live('/kontakt#contact-termin', `Termin in Leipzig anfragen${symbol('arrow-right', 16)}`, 'knopf')}${live(z.leistung[1], t(z.leistung[0]), 'knopf knopf--hell').replace('<a ', '<a data-neu ')}</div>
    </header>
    <figure class="block block--foto art-bild" style="view-transition-name:karte-${a.slug}">${bild(KARTEN[a.slug].bild, { groessen: '(min-width: 1100px) 42vw, 100vw' })}</figure>
    <dl class="eckdaten">
      <div class="block"><dt>Lesezeit</dt><dd>${t(a.readTime)}</dd></div>
      <div class="block"><dt>Thema</dt><dd>${t(a.category)}</dd></div>
      <div class="block" data-neu><dt>Zuletzt geändert</dt><dd><time datetime="${z.stand}">${datum(z.stand)}</time></dd></div>
      <div class="block" data-neu><dt>Verantwortlich</dt><dd>${VERANTWORTLICH}</dd></div>
    </dl>
  </div>
  <div class="art-raster">
    <aside class="art-seite">
      <nav class="block inhalt" aria-label="Im Artikel"><h2>Im Artikel</h2><ol>${abschnitte.map(([s, name]) => `<li><a href="#artikel-${a.slug}" data-sprung="${id(s)}">${t(name)}</a></li>`).join('')}</ol></nav>
    </aside>
    <div class="art-koerper">
      <section class="block art-definition" id="${id('definition')}"><h2>Definition</h2>${a.definition.map((p) => `<p>${t(p)}</p>`).join('')}</section>
      <div id="${id('baustein')}">${baustein(z.baustein)}</div>
      <section class="art-lohnt rueckt" id="${id('lohnt')}"><div class="block block--blau"><h2>Wann lohnt sich das?</h2></div>${a.whenItPays.map((p) => `<div class="block">${symbol('check', 20)}<p>${t(p)}</p></div>`).join('')}</section>
      <section class="art-ablauf rueckt" id="${id('ablauf')}">
        <figure class="block block--foto tiefenbild">${bild(z.ablaufBild, { groessen: '(min-width: 1100px) 30vw, 100vw' })}</figure>
        <div class="block"><h2>Ablauf</h2><ol class="schritte">${a.process.map((p) => `<li><p>${t(p)}</p></li>`).join('')}</ol></div>
      </section>
      <section class="art-kosten rueckt" id="${id('kosten')}">
        <div class="block"><h2>Kostenfaktoren</h2><ul class="faktoren">${a.costFactors.map((p) => `<li>${t(p)}</li>`).join('')}</ul></div>
        ${z.preis ? `<div class="block block--eis preise" data-neu><h3>${t(PREISE.titel)}</h3><dl>${PREISE.zeilen.map(([n, p]) => `<div><dt>${t(n)}</dt><dd>${t(p)}</dd></div>`).join('')}</dl><p class="quelle">${t(PREISE.hinweis)}</p></div>` : `<div class="block block--eis preise" data-neu><h3>${t(ohnePreis[0])}</h3><p>${t(ohnePreis[1])}</p>${live(z.leistung[1], `<span>${t(z.leistung[0])}</span>${symbol('arrow-up-right', 18)}`)}</div>`}
      </section>
      <section class="art-tipps rueckt" id="${id('tipps')}">
        <div class="block block--eis"><h2>Profi-Tipps vom CarCare Center</h2>${liste(a.tips, 'lightbulb')}</div>
        <figure class="block block--foto tiefenbild">${bild(z.tippBild, { groessen: '(min-width: 1100px) 25vw, 100vw' })}</figure>
      </section>
      <section class="block art-fehler" id="${id('fehler')}"><h2>Häufige Fehler</h2>${liste(a.mistakes, 'x')}</section>
      <div id="${id('faq')}">${faqBlock(ARTIKELRAHMEN.faqTitel, a.faqs, id('faq-titel'), ARTIKELRAHMEN.faqText)}</div>
      <section class="block block--tief art-ruf"><h2>${t(ARTIKELRAHMEN.rufTitel)}</h2><p>${t(ARTIKELRAHMEN.rufText)}</p><div class="knopfreihe">${live('/kontakt#contact-termin', `Anfrage senden${symbol('arrow-right', 16)}`, 'knopf knopf--weiss')}<a class="knopf knopf--rand" href="tel:+493412617790">${symbol('phone', 16)}${TELEFON.replaceAll(' ', '\u00a0')}</a></div></section>
    </div>
  </div>
  <section class="feld weiter rueckt" aria-label="Weiterlesen"><div class="block weiter-kopf"><h2>Weiterlesen</h2><a class="link" href="#blog"><span>Alle Artikel</span>${symbol('arrow-right', 18)}</a></div>${weitere.map((w) => artikelkarte(w, { groessen: '(min-width: 1100px) 25vw, 100vw' }).replace(/ style="view-transition-name:[^"]+"/, '')).join('')}</section>
</article>`;
};
