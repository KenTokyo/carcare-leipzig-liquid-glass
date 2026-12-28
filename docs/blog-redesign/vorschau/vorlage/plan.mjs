// Ansichten rund um den Vorschlag: „Konzept“, „Themen“ und „Texte“ (alle heutigen Inhalte im Wortlaut).
import { LIVE, datum, masse, symbol, t } from './hilfen.mjs';
import { BEWEGUNG, ENTSCHEIDUNGEN, IDEEN, SCHRITTE, VERGLEICHSZEILEN, VORBILDER } from '../inhalt/konzept.mjs';
import { CLUSTER, THEMEN, WELLEN } from '../inhalt/themen.mjs';
import { ARTIKELRAHMEN, BESTAND, KONTAKTBLOCK } from '../inhalt/bestand.mjs';
import { OEFFNUNG_ANZEIGE } from '../../../../data/oeffnungszeiten.ts';
import { ZUSATZ } from '../inhalt/artikelzusatz.mjs';

const extern = ([name, url]) => `<a href="${t(url)}" target="_blank" rel="noopener">${t(name)}</a>`;

/* ---------------------------------------------------------------- KONZEPT */
const konzept = ({ artikel }) => `<main class="ansicht plan" data-ansicht="konzept" hidden>
  <section class="feld p-kopf">
    <div class="block block--verlauf p-titel">
      <h1 tabindex="-1">Aus Textkarten wird ein Nachschlagewerk in Blöcken.</h1>
      <p>${t('Farben, Schrift und Formen bleiben die der Website. Neu ist der Aufbau: Jeder Block beantwortet eine Frage, zeigt echte Arbeit aus der Werkstatt oder lässt sich ausprobieren.')}</p>
      <div class="knopfreihe"><a class="knopf" href="#blog">Vorschlag ansehen${symbol('arrow-right', 16)}</a><a class="knopf knopf--hell" href="#artikel-lackaufbereitung">Einen Artikel ansehen</a></div>
    </div>
    ${masse.heute ? `<figure class="block p-bild"><figcaption>Heute</figcaption><img src="${masse.heute.src}" width="${masse.heute.b}" height="${masse.heute.h}" alt="Heutige Wissensseite: helle Fläche mit Überschrift, Text und Textkarten, ohne Bilder"></figure>
    <figure class="block p-bild p-bild--neu"><figcaption>Vorschlag</figcaption><img src="${masse.neu.src}" width="${masse.neu.b}" height="${masse.neu.h}" alt="Vorschlag: Blockfeld mit Überschrift, Lackschnitt, Werkstattclips und Fotokarten"></figure>` : ''}
  </section>
  <section class="feld p-ideen rueckt" aria-label="Die vier Ideen">${IDEEN.map((i) => `<div class="block">${symbol(i.zeichen, 26)}<h2>${t(i.titel)}</h2><p>${t(i.text)}</p></div>`).join('')}</section>
  <section class="block p-vergleich" aria-labelledby="p-vergleich"><h2 id="p-vergleich">Was sich ändert</h2>
    <table><thead><tr><td></td><th scope="col">Heute</th><th scope="col">Vorschlag</th></tr></thead><tbody>${VERGLEICHSZEILEN.map(([was, heute, neu]) => `<tr><th scope="row">${t(was)}</th><td data-l="Heute">${t(heute)}</td><td data-l="Vorschlag">${t(neu)}</td></tr>`).join('')}</tbody></table>
  </section>
  ${VORBILDER.length ? `<section class="p-vorbilder" aria-labelledby="p-vorbilder"><div class="feld"><div class="block block--tief"><h2 id="p-vorbilder">Woran sich der Vorschlag orientiert</h2><p>${t('Angesehen am 25. Dezember 2026: vierzehn Blogs und Magazine, von Porsche bis Apple. Übernommen ist jeweils nur das Prinzip.')}</p></div></div>
    <div class="feld p-raster">${VORBILDER.map((v) => `<article class="block"><h3>${t(v.muster)}</h3><p>${t(v.umsetzung)}</p><p class="gesehen">Gesehen bei ${v.quellen.map(extern).join(', ')}</p></article>`).join('')}</div></section>` : ''}
  <section class="feld p-bewegung" aria-labelledby="p-bewegung"><div class="block block--blau p-probe"><h2 id="p-bewegung">Bewegung mit Zweck</h2><p>${t('Die Bewegungen übernimmt der Browser selbst. Zusätzliche Programme lädt die Seite dafür nicht.')}</p><div class="probe" data-lage="a" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><button type="button" class="knopf knopf--weiss" data-probe>Umsortieren${symbol('shuffle', 17)}</button></div><dl class="block">${BEWEGUNG.map(([wann, was]) => `<div><dt>${t(wann)}</dt><dd>${t(was)}</dd></div>`).join('')}</dl></section>
  <section class="p-entscheiden" aria-labelledby="p-entscheiden"><div class="feld"><div class="block"><h2 id="p-entscheiden">Entschieden und noch offen</h2></div></div>
    <div class="feld p-raster">${ENTSCHEIDUNGEN.map((e) => `<article class="block"><h3>${t(e.frage)}</h3><p class="heute">Heute: ${t(e.heute)}</p><p><strong>${e.entschieden ? t(`Entschieden am ${e.entschieden}:`) : 'Empfehlung:'}</strong> ${t(e.rat)}</p></article>`).join('')}<a class="block block--eis p-weiter" href="#themen"><strong>${t(`${THEMEN.length} neue Themen`)}</strong><span>Mit Quellen, Baustein und Reihenfolge ansehen</span>${symbol('arrow-right', 22)}</a></div></section>
  <section class="feld p-schritte" aria-label="Nächste Schritte"><ol class="feld">${SCHRITTE.map(([titel, text]) => `<li class="block"><h3>${t(titel)}</h3><p>${t(text)}</p></li>`).join('')}</ol></section>
  <p class="p-fuss">${t(`Grundlage: die heutige Website mit ${artikel.length} Artikeln. An der Website selbst ist noch nichts geändert.`)}</p>
</main>`;

/* ----------------------------------------------------------------- THEMEN */
const themenkarte = (x) => `<article class="block thema" data-welle="${x.welle}">
  <h3>${t(x.titel)}</h3>
  <ul>${x.fakten.map((f) => `<li>${t(f)}</li>`).join('')}</ul>
  <dl><div><dt>Eigener Baustein</dt><dd>${t(x.baustein)}</dd></div><div><dt>Aus der Werkstatt gebraucht</dt><dd>${t(x.braucht)}</dd></div></dl>
  <p class="gesehen">${WELLEN[x.welle].titel}. Quellen: ${x.quellen.map(extern).join(', ')}</p>
</article>`;

const themenansicht = ({ artikel, kategorien }) => {
  const anzahl = (w) => THEMEN.filter((x) => x.welle === w).length;
  return `<main class="ansicht plan" data-ansicht="themen" hidden>
  <section class="feld p-kopf p-kopf--themen">
    <div class="block block--verlauf p-titel">
      <h1 tabindex="-1">${t(`${THEMEN.length} Themen für neue Artikel.`)}</h1>
      <p>${t('Zu jedem Thema gibt es belegte Fakten, eine Idee für den eigenen Baustein und eine Liste, was dafür aus der Werkstatt gebraucht wird. Mit den heutigen sieben Artikeln wären es dreißig.')}</p>
    </div>
    <div class="wellen" role="group" aria-label="Themen nach Reihenfolge filtern">
      <button type="button" class="block" data-welle-filter="alle" aria-pressed="true"><strong>Alle</strong><b>${THEMEN.length}</b><span>${t('In sechs Themenblöcken, drei davon sind neu.')}</span></button>
      ${Object.entries(WELLEN).map(([nr, w]) => `<button type="button" class="block" data-welle-filter="${nr}" aria-pressed="false"><strong>${w.titel}</strong><b>${anzahl(+nr)}</b><span>${t(w.text)}</span></button>`).join('')}
    </div>
  </section>
  ${CLUSTER.map((c) => {
    const heute = kategorien.find((k) => k.id === c.id);
    const text = c.text ?? heute.description;
    return `<section class="p-gruppe" data-themengruppe aria-labelledby="gruppe-${c.id}">
    <div class="feld"><div class="block block--tief p-gruppenkopf"><h2 id="gruppe-${c.id}">${t(c.titel)}</h2><p>${t(text)}</p><p class="bestand">${heute ? `Schon da: ${heute.articleSlugs.map((s) => { const a = artikel.find((x) => x.slug === s); return `<a href="#artikel-${s}">${t(a.cardTitle)}</a>`; }).join(', ')}` : 'Neuer Themenblock'}</p></div></div>
    <div class="feld p-themen rueckt">${THEMEN.filter((x) => x.cluster === c.id).map(themenkarte).join('')}</div>
  </section>`;
  }).join('')}
  <section class="feld"><div class="block p-hinweis"><h2>Gut zu wissen</h2><ul class="haken">
    <li>${symbol('info', 18)}<span>${t('Keine der Quellen nennt, wie oft gesucht wird. Das zeigt später die Google Search Console, danach richtet sich die Reihenfolge der zweiten und dritten Welle.')}</span></li>
    <li>${symbol('info', 18)}<span>${t('Die Fakten geben den Stand vom 25. Dezember 2026 wieder. Rechtliches ist nur wiedergegeben und ersetzt keine Prüfung.')}</span></li>
    <li>${symbol('info', 18)}<span>${t('„Scheinwerfer selbst polieren“ fehlt mit Absicht. Laut ADAC ist das nicht zulässig.')}</span></li>
  </ul></div></section>
</main>`;
};

/* ------------------------------------------------------------------ TEXTE */
const abschnitt = (titel, punkte, art = 'ul') => `<h3>${titel}</h3><${art}>${punkte.map((p) => `<li>${t(p)}</li>`).join('')}</${art}>`;
const kopierknopf = (id) => `<button type="button" class="kopieren" data-kopiere="${id}" data-kopierhilfe>${symbol('copy', 17)}<span>Text kopieren</span></button>`;
const paare = (zeilen) => `<dl>${zeilen.map(([was, text]) => `<dt>${t(was)}</dt><dd>${t(text)}</dd>`).join('')}</dl>`;
const fragen = (faqs, titel) => `<h3>${t(titel)}</h3><dl>${faqs.map((f) => `<dt>${t(f.question)}</dt><dd>${t(f.answer)}</dd>`).join('')}</dl>`;

const texteansicht = ({ artikel, kategorien }) => `<main class="ansicht plan texte" data-ansicht="texte" hidden>
  <section class="feld p-kopf--texte">
    <div class="block block--verlauf p-titel"><h1 tabindex="-1">Alle Texte, die heute online stehen.</h1><p>${t('Im Wortlaut und nach Seiten sortiert, damit nichts verloren geht. Jeder Text lässt sich einzeln kopieren.')}</p></div>
  </section>
  <section class="feld">
    <details class="block textseite" open><summary><strong>Übersicht „Wissen“</strong><span>/autoaufbereitung-wissen</span>${symbol('plus', 22)}</summary>
      <div class="textwerk"><p class="textleiste" data-kopierhilfe>${kopierknopf('text-uebersicht')}<a class="link" href="${LIVE}/autoaufbereitung-wissen" target="_blank" rel="noopener"><span>Heutige Seite</span>${symbol('arrow-up-right', 17)}</a></p>
      <div id="text-uebersicht"><h2>${t(BESTAND.h1)}</h2><p>${t(BESTAND.text)}</p>
        ${abschnitt('Stichworte', BESTAND.stichworte)}
        <h3>${t(BESTAND.themenKicker)}</h3><p>${t(BESTAND.themenTitel)}</p><p>${t(BESTAND.themenText)}</p>
        <dl>${kategorien.map((k) => `<dt>${t(k.title)}</dt><dd>${t(k.description)}</dd>`).join('')}</dl>
        <h3>${t(BESTAND.artikelKicker)}</h3><p>${t(BESTAND.artikelTitel)}</p><p>${t(BESTAND.artikelText)}</p>
        <h3>Verweise</h3><dl>${BESTAND.verweise.map((v) => `<dt>${t(v.titel)}</dt><dd>${t(v.text)} (${t(v.link)})</dd>`).join('')}</dl>
        ${fragen(BESTAND.faq, BESTAND.faqTitel)}
        <h3>Angaben zur Seite</h3>${paare([['Zeile über der Überschrift', BESTAND.kicker], ['Knöpfe', BESTAND.knoepfe.join(', ')], ['Titel für Google', BESTAND.metaTitel], ['Beschreibung für Google', BESTAND.metaText]])}</div></div>
    </details>
    ${artikel.map((a) => `<details class="block textseite"><summary><strong>${t(a.cardTitle)}</strong><span>${a.path}</span>${symbol('plus', 22)}</summary>
      <div class="textwerk"><p class="textleiste" data-kopierhilfe>${kopierknopf(`text-${a.slug}`)}<a class="link" href="#artikel-${a.slug}"><span>In der neuen Gestaltung</span>${symbol('arrow-right', 17)}</a><a class="link" href="${LIVE}${a.path}" target="_blank" rel="noopener"><span>Heutige Seite</span>${symbol('arrow-up-right', 17)}</a></p>
      <div id="text-${a.slug}"><h2>${t(a.title)}</h2><p>${t(a.introAnswer)}</p>
        <h3>Definition</h3>${a.definition.map((p) => `<p>${t(p)}</p>`).join('')}
        ${abschnitt('Wann lohnt sich das?', a.whenItPays)}
        ${abschnitt('Ablauf', a.process, 'ol')}
        ${abschnitt('Kostenfaktoren', a.costFactors)}
        ${abschnitt('Profi-Tipps vom CarCare Center', a.tips)}
        ${abschnitt('Häufige Fehler', a.mistakes)}
        ${fragen(a.faqs, ARTIKELRAHMEN.faqTitel)}
        <h3>Angaben zur Seite</h3>${paare([['Thema und Lesezeit', `${a.category}, ${a.readTime}`], ['Kurztext auf der Karte', a.cardDescription], ['Titel für Google', a.metaTitle], ['Beschreibung für Google', a.metaDescription], ['Zuletzt geändert', datum(ZUSATZ[a.slug].stand)]])}</div></div>
    </details>`).join('')}
    <details class="block textseite"><summary><strong>Auf mehreren Seiten gleich</strong><span>am Ende jedes Artikels und im Kontaktblock</span>${symbol('plus', 22)}</summary>
      <div class="textwerk"><p class="textleiste" data-kopierhilfe>${kopierknopf('text-gleich')}</p>
      <div id="text-gleich"><h2>In jedem Artikel</h2>
        <h3>${t(ARTIKELRAHMEN.rufTitel)}</h3><p>${t(ARTIKELRAHMEN.rufText)}</p>
        <h3>${t(ARTIKELRAHMEN.faqTitel)}</h3><p>${t(ARTIKELRAHMEN.faqText)}</p>
        ${paare([['Knöpfe am Anfang', ARTIKELRAHMEN.knoepfe.join(', ')], ['Knöpfe am Ende', ARTIKELRAHMEN.rufKnoepfe.join(', ')], ['Zeile über der Überschrift', ARTIKELRAHMEN.rufKicker]])}
        <h2>Kontaktblock</h2>
        <h3>${t(KONTAKTBLOCK.titel)}</h3><p>${t(KONTAKTBLOCK.text)}</p>
        ${paare([['Knöpfe', KONTAKTBLOCK.knoepfe.join(', ')], [KONTAKTBLOCK.rufTitel, `${KONTAKTBLOCK.ruf}. ${KONTAKTBLOCK.rufText}`], ['Adresse', 'An den Tierkliniken 42, 04103 Leipzig'], ['Öffnungszeiten', `${OEFFNUNG_ANZEIGE.werktage}: ${OEFFNUNG_ANZEIGE.zeit} Uhr, Sa: ${OEFFNUNG_ANZEIGE.samstag}`], ['Zeile über der Überschrift', KONTAKTBLOCK.kicker]])}</div></div>
    </details>
  </section>
</main>`;

export const planansichten = (daten) => [konzept(daten), themenansicht(daten), texteansicht(daten)].join('\n');
