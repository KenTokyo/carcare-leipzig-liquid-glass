// Ein Inhalt, zwei Aufteilungen: Das HTML ist für beide Vorschläge dasselbe, `data-vorschlag` am <html> wählt die Gestaltung.
import { bild, datum, live, symbol, t, TELEFON } from '../vorschau/vorlage/hilfen.mjs';
import { baustein, BAUSTEIN_NAME } from '../vorschau/vorlage/bausteine.mjs';
import { ARTIKELRAHMEN, BESTAND } from '../vorschau/inhalt/bestand.mjs';
import { FACHWOERTER, FAKTEN, H1_VORSCHLAG, KARTEN, PUNKTE } from '../vorschau/inhalt/uebersicht.mjs';
import { OHNE_PREIS, PREISE, VERANTWORTLICH, ZUSATZ } from '../vorschau/inhalt/artikelzusatz.mjs';
import { BEREICHE, bereichVon, NACHSCHLAGEN } from './inhalt.mjs';

export const VORSCHLAEGE = [['1', 'Wegweiser'], ['2', 'Register']];
const GESAMT = BEREICHE.reduce((n, b) => n + b.artikel.length, 0);
const zeichen = (b, groesse = 20) => `<i class="zeichen">${symbol(b.symbol, groesse)}</i>`;
/** Titel, in denen zusammengesetzte Wörter („Spot-Repair“) nicht am Bindestrich umbrechen. */
const titel = (text) => t(text).replace(/\p{L}+-\p{L}+/gu, '<span class="ganz">$&</span>');
const zahl = (b) => t(`${b.artikel.length} Artikel`);
const stelle = (b, slug) => t(`Artikel ${b.artikel.indexOf(slug) + 1} von ${b.artikel.length}`);
const lesezeit = (a) => t(a.readTime.replace('Min.', 'Min. Lesezeit'));

/** Abschnitte eines Artikels: [Kennung, Name im Verzeichnis]. */
const abschnitte = (a) => [
  ['definition', 'Definition'], ['werkzeug', BAUSTEIN_NAME[ZUSATZ[a.slug].baustein]], ['lohnt', 'Wann lohnt sich das?'], ['ablauf', 'Ablauf'],
  ['kosten', 'Kostenfaktoren'], ['tipps', 'Profi-Tipps'], ['fehler', 'Häufige Fehler'], ['fragen', 'Fragen'],
];

const sprungliste = (a, klasse, merkmale = '') => `<ol class="${klasse}"${merkmale}>${abschnitte(a).map(([id, name]) => `<li><a href="#artikel-${a.slug}" data-sprung="${a.slug}-${id}">${t(name)}</a></li>`).join('')}</ol>`;

export const waehler = () => `<div class="waehler" role="group" aria-label="Vorschlag wählen">
  ${VORSCHLAEGE.map(([nr, name], i) => `<button type="button" data-waehle="${nr}" aria-pressed="${!i}"><span>Vorschlag </span>${nr}<b>${name}</b></button>`).join('')}
</div>`;

/** Schild: sagt an jeder Stelle, welcher Bereich und welcher Artikel offen ist. Im Vorschlag 1 öffnet es am Handy den Wegweiser, im Vorschlag 2 führt es zu den Reitern zurück. */
export const schild = () => `<div class="schild" id="schild">
  <button type="button" class="schild-taste" id="schild-taste" popovertarget="wegweiser">${BEREICHE.map((b) => `<i class="zeichen" data-nur="${b.id}">${symbol(b.symbol, 16)}</i>`).join('')}<span class="schild-text"><strong data-schild="bereich"></strong><span data-schild="artikel"></span></span>${symbol('chevron-down', 18)}</button>
</div>`;

export const wegweiser = (artikel) => `<nav class="wegweiser" id="wegweiser" popover aria-label="Wegweiser, alle Bereiche und Artikel">
  <a class="w-alle" href="#uebersicht" data-ziel="uebersicht">Alle Artikel<small>${GESAMT}</small></a>
  ${BEREICHE.map((b) => `<div class="w-bereich" data-w="${b.id}">
    <a class="w-kopf" href="#${b.id}" data-ziel="${b.id}">${zeichen(b, 18)}<span>${b.titel}</span><small>${b.artikel.length}</small></a>
    <ul>${b.artikel.map((s) => {
    const a = artikel.find((x) => x.slug === s);
    return `<li><a href="#artikel-${s}" data-ziel="artikel-${s}"><span>${titel(a.cardTitle)}</span></a>${sprungliste(a, 'w-abschnitte')}</li>`;
  }).join('')}</ul>
  </div>`).join('')}
  <div class="w-bereich" data-w="nachschlagen"><a class="w-kopf" href="#nachschlagen" data-ziel="nachschlagen"><i class="zeichen">${symbol('book-open', 18)}</i><span>${NACHSCHLAGEN.titel}</span></a></div>
</nav>`;

const register = () => `<nav class="register" aria-label="Bereiche">
  ${BEREICHE.map((b) => `<a class="reiterkarte" href="#${b.id}" data-r="${b.id}">${zeichen(b, 24)}<span class="r-name">${b.titel}</span><span class="r-worum">${t(b.worum)}</span><span class="r-zahl">${zahl(b)}</span></a>`).join('')}
</nav>`;

const eintrag = (a, ebene = 'h3') => `<a class="eintrag" href="#artikel-${a.slug}">
  <span class="e-foto">${bild(KARTEN[a.slug].bild)}</span>
  <span class="e-text"><${ebene}>${titel(a.cardTitle)}</${ebene}><span class="e-kurz">${t(a.cardDescription)}</span></span>
  <span class="e-zeit">${lesezeit(a)}</span><i class="e-pfeil">${symbol('arrow-right', 20)}</i>
</a>`;

const bereich = (b, artikel) => `<section class="bereich nur-uebersicht" id="bereich-${b.id}" data-bereich="${b.id}" aria-labelledby="titel-${b.id}">
  <header class="bereich-kopf">${zeichen(b, 24)}<h2 id="titel-${b.id}">${b.titel}</h2><p>${t(b.worum)}</p><span class="bereich-zahl">${zahl(b)}</span></header>
  <div class="eintraege">${b.artikel.map((s) => eintrag(artikel.find((x) => x.slug === s))).join('')}</div>
  ${live(b.leistung[1], `<span>${t(b.leistung[0])}</span>${symbol('arrow-up-right', 18)}`, 'link leistung')}
</section>`;

const nachschlagen = (artikel) => {
  const klappe = (id, titel, text, inhalt) => `<details class="klappe" id="${id}"><summary><span><strong>${t(titel)}</strong>${text ? `<span>${t(text)}</span>` : ''}</span>${symbol('plus', 22)}</summary><div class="klappe-inhalt">${inhalt}</div></details>`;
  const titelVon = (slug) => t(artikel.find((x) => x.slug === slug).cardTitle);
  return `<section class="nachschlagen nur-uebersicht" id="bereich-nachschlagen" data-bereich="nachschlagen" aria-labelledby="titel-nachschlagen">
  <header class="bereich-kopf"><i class="zeichen">${symbol('book-open', 24)}</i><h2 id="titel-nachschlagen">${NACHSCHLAGEN.titel}</h2></header>
  <div class="klappen">
    ${klappe('klappe-auto', ...NACHSCHLAGEN.auto, `<div class="auto"><div class="auto-foto">${bild('rundum')}${PUNKTE.map((p) => `<a class="punkt" href="#artikel-${p.slug}" style="left:${p.x}%;top:${p.y}%" aria-label="${t(p.teil)}: ${titelVon(p.slug)}"><i></i></a>`).join('')}</div><ul>${PUNKTE.map((p) => `<li><a href="#artikel-${p.slug}"><strong>${t(p.teil)}</strong><span>${titelVon(p.slug)}</span></a></li>`).join('')}</ul></div>`)}
    ${klappe('klappe-fach', ...NACHSCHLAGEN.fach, `<dl class="fachliste">${[...FACHWOERTER].sort((a, b) => a.wort.localeCompare(b.wort, 'de')).map((f) => `<div><dt>${t(f.wort)}</dt><dd>${t(f.text)}</dd></div>`).join('')}</dl>`)}
  </div>
</section>`;
};

const frage = (f, i) => `<details class="faqfrage"${i ? '' : ' open'}><summary>${t(f.question)}${symbol('plus', 20)}</summary><p>${t(f.answer)}</p></details>`;
const hubfragen = () => `<section class="hubfragen nur-uebersicht" aria-labelledby="titel-fragen"><h2 id="titel-fragen">${t(BESTAND.faqTitel)}</h2><div>${BESTAND.faq.map(frage).join('')}</div></section>`;

const betrieb = () => `<section class="betrieb nur-uebersicht" aria-labelledby="titel-betrieb">
  <figure>${bild('endkontrolle')}</figure>
  <div><h2 id="titel-betrieb">Wissen aus einem Meisterbetrieb.</h2>
  <p>${t('Wir sind Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk. Was Sie hier lesen, betrifft Arbeiten, die wir in Leipzig selbst ausführen.')}</p>
  <dl>${FAKTEN.map((f) => `<div><dt>${t(f.zahl)}</dt><dd>${t(f.text)}</dd></div>`).join('')}</dl></div>
</section>`;

const beitrag = (a, artikel) => {
  const b = bereichVon(a.slug);
  const z = ZUSATZ[a.slug];
  const id = (s) => `${a.slug}-${s}`;
  const ohnePreis = OHNE_PREIS[z.ohnePreis ?? 'voranschlag'];
  const zurLeistung = live(z.leistung[1], `<span>${t(z.leistung[0])}</span>${symbol('arrow-up-right', 18)}`, 'link');
  const teil = (s, titel, inhalt) => `<section class="teil" id="${id(s)}"><h2>${t(titel)}</h2><div>${inhalt}</div></section>`;
  const punkte = (liste, z2 = '') => `<ul class="punkte ${z2}">${liste.map((p) => `<li>${t(p)}</li>`).join('')}</ul>`;
  const andere = b.artikel.filter((s) => s !== a.slug).map((s) => artikel.find((x) => x.slug === s));
  return `<article class="beitrag" data-beitrag="artikel-${a.slug}" data-bereich="${b.id}" hidden>
  <header class="be-kopf">
    <nav class="be-geschwister" aria-label="Artikel in ${b.titel}">${b.artikel.map((s) => `<a href="#artikel-${s}"${s === a.slug ? ' aria-current="page"' : ''}><span>${titel(artikel.find((x) => x.slug === s).cardTitle)}</span></a>`).join('')}</nav>
    <div class="be-worte">
      <p class="be-ort"><a href="#${b.id}">${zeichen(b, 18)}${b.titel}</a><span>${stelle(b, a.slug)}</span></p>
      <h1 tabindex="-1">${titel(a.title)}</h1>
      <p class="be-antwort">${t(a.introAnswer)}</p>
      <div class="knopfreihe">${live('/kontakt#contact-termin', `${t(ARTIKELRAHMEN.knoepfe[0])}${symbol('arrow-right', 16)}`, 'knopf')}${zurLeistung}</div>
    </div>
    <figure class="be-foto">${bild(KARTEN[a.slug].bild)}</figure>
  </header>
  <p class="be-fakten"><span>${lesezeit(a)}</span><span>Zuletzt geändert am <time datetime="${z.stand}">${datum(z.stand)}</time></span><span>Redaktionell verantwortlich: ${VERANTWORTLICH}</span></p>
  <div class="be-text">
    <nav class="be-inhalt" aria-label="Im Artikel"><p>Im Artikel</p>${sprungliste(a, 'be-abschnitte')}</nav>
    ${teil('definition', 'Definition', a.definition.map((p) => `<p>${t(p)}</p>`).join(''))}
    <div class="be-werkzeug" id="${id('werkzeug')}" data-ansicht="artikel-${a.slug}">${baustein(z.baustein)}</div>
    ${teil('lohnt', 'Wann lohnt sich das?', punkte(a.whenItPays, 'punkte--ja'))}
    ${teil('ablauf', 'Ablauf', `<ol class="schrittfolge">${a.process.map((p) => `<li>${t(p)}</li>`).join('')}</ol>`)}
    ${teil('kosten', 'Kostenfaktoren', `${punkte(a.costFactors)}<div class="preisfeld">${z.preis ? `<h3>${t(PREISE.titel)}</h3><dl>${PREISE.zeilen.map(([n, p]) => `<div><dt>${t(n)}</dt><dd>${t(p)}</dd></div>`).join('')}</dl><p>${t(PREISE.hinweis)}</p>` : `<h3>${t(ohnePreis[0])}</h3><p>${t(ohnePreis[1])}</p>${zurLeistung}`}</div>`)}
    ${teil('tipps', 'Profi-Tipps vom CarCare Center', punkte(a.tips))}
    ${teil('fehler', 'Häufige Fehler', punkte(a.mistakes, 'punkte--nein'))}
    ${teil('fragen', ARTIKELRAHMEN.faqTitel, a.faqs.map(frage).join(''))}
  </div>
  <section class="be-ruf"><div><h2>${t(ARTIKELRAHMEN.rufTitel)}</h2><p>${t(ARTIKELRAHMEN.rufText)}</p></div><div class="knopfreihe">${live('/kontakt#contact-termin', `Anfrage senden${symbol('arrow-right', 16)}`, 'knopf')}<a class="knopf knopf--hell" href="tel:+493412617790">${symbol('phone', 16)}${TELEFON.replaceAll(' ', '\u00a0')}</a></div></section>
  <nav class="be-weiter" aria-label="Weiterlesen"><h2>${andere.length ? `Weiter in ${b.titel}` : 'Weiterlesen'}</h2><div class="eintraege">${(andere.length ? andere : a.relatedSlugs.slice(0, 2).map((s) => artikel.find((x) => x.slug === s))).map((x) => eintrag(x)).join('')}</div><a class="link" href="#${b.id}"><span>Alle Artikel in ${b.titel}</span>${symbol('arrow-right', 18)}</a></nav>
</article>`;
};

export const hauptteil = (artikel) => `<main id="inhalt">
  <header class="kopf nur-uebersicht"><h1 tabindex="-1">${t(H1_VORSCHLAG)}</h1><p>${t(BESTAND.text)}</p></header>
  ${register()}
  <div class="faecher">${BEREICHE.map((b) => bereich(b, artikel)).join('\n')}</div>
  ${nachschlagen(artikel)}
  ${hubfragen()}
  ${betrieb()}
  ${artikel.map((a) => beitrag(a, artikel)).join('\n')}
</main>`;

/** Für das Skript: Bereich und Name je Ziel, damit das Schild nicht im HTML nachlesen muss. */
export const verzeichnis = (artikel) => ({
  bereiche: Object.fromEntries(BEREICHE.map((b) => [b.id, { titel: b.titel, zahl: `${b.artikel.length} Artikel` }])),
  artikel: Object.fromEntries(artikel.map((a) => [`artikel-${a.slug}`, { titel: a.cardTitle, bereich: bereichVon(a.slug).id }])),
  gesamt: `${BEREICHE.length} Bereiche, ${GESAMT} Artikel`,
});
