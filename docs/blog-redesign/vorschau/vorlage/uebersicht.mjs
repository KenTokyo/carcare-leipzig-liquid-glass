// Ansicht „Blog“: die neue Übersicht als Blockfeld.
import { bild, kerbe, live, plakette, symbol, t } from './hilfen.mjs';
import { lackschnitt } from './lackschnitt.mjs';
import { BESTAND } from '../inhalt/bestand.mjs';
import { BEREICHE, FACHWOERTER, FAKTEN, H1_VORSCHLAG, KARTEN, KURZ, PUNKTE, REIHENFOLGE } from '../inhalt/uebersicht.mjs';
import { VERANTWORTLICH } from '../inhalt/artikelzusatz.mjs';

const lesezeit = (a) => t(a.readTime.replace('Min.', 'Min. Lesezeit'));

/** Fotokarte eines Artikels. `data-bild` trägt das Bild für den Übergang in den Artikel. */
export const artikelkarte = (a, { klasse = '', ebene = 'h3', groessen = '(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw', thema = '' } = {}) => {
  const k = KARTEN[a.slug];
  return `<a class="block karte ${klasse}" href="#artikel-${a.slug}" data-thema="${thema}" data-bereich="${k.bereich.join(' ')}" style="view-transition-name:karte-${a.slug}">
  ${bild(k.bild, { groessen })}
  <span class="karte-text"><span class="karte-zeile">${plakette(k.plakette)}<span>${t(a.category)}</span><span>${lesezeit(a)}</span></span><${ebene}>${t(a.cardTitle)}</${ebene}><span class="karte-kurz">${t(a.cardDescription)}</span></span>
  ${kerbe()}
</a>`;
};

const einstieg = (themen) => `<section class="feld einstieg">
  <div class="block block--verlauf e-kopf">
    <span class="kicker">${BESTAND.kicker}</span>
    <h1 data-neu>${t(H1_VORSCHLAG)}</h1>
    <p>${t(BESTAND.text)}</p>
    <div class="suche" role="search" data-neu>
      <label class="nur-vorlesen" for="suche">Frage oder Fachwort suchen</label>
      ${symbol('search', 20)}
      <input type="search" id="suche" placeholder="Frage oder Fachwort suchen" autocomplete="off" enterkeyhint="search" aria-controls="suchtreffer" aria-expanded="false">
      <div class="suchtreffer" id="suchtreffer" hidden></div>
    </div>
    <div class="stichworte">${BESTAND.stichworte.map((s) => `<button type="button" data-suchwort="${t(s)}">${t(s)}</button>`).join('')}</div>
  </div>
  ${lackschnitt('schnitt-start', { klasse: 'e-schnitt' })}
  <div class="e-bereiche" data-neu>${BEREICHE.map((b) => {
    const n = REIHENFOLGE.filter((s) => KARTEN[s].bereich.includes(b.filter)).length;
    const geplant = themen.filter((x) => x.bereich === b.filter).length;
    return `<button type="button" class="block clip" data-filter="${b.filter}">
      <video muted loop playsinline preload="none" poster="bild/standbild-${b.id}.webp" data-film="film/${b.id}.mp4" aria-hidden="true" tabindex="-1"></video>
      <span class="karte-text">${plakette(b.plakette)}<strong>${b.titel}</strong><span class="karte-kurz">${t(b.text)}</span><span class="clip-zahl"><b data-heute>${t(`${n} Artikel`)}</b><b data-ausbau>${t(`${n + geplant} Artikel`)}</b></span></span>
      ${kerbe('arrow-down')}
    </button>`;
  }).join('')}<button type="button" class="clip-halt" data-clip-halt aria-pressed="false" aria-label="Clips anhalten" hidden>${symbol('pause', 18)}${symbol('play', 18)}</button></div>
</section>`;

const artikelteil = (artikel, kategorien, themen, cluster) => {
  const themaVon = (slug) => kategorien.find((k) => k.articleSlugs.includes(slug))?.id ?? '';
  const nach = REIHENFOLGE.map((s) => artikel.find((a) => a.slug === s));
  const filter = (id, titel, text, zahl, extra = '') => `<button type="button" class="block filter" data-filter="${id}" aria-pressed="${id === 'alle'}"${extra}><span class="filter-kopf"><strong>${t(titel)}</strong><span class="filter-zahl">${zahl}</span></span><span class="filter-text">${t(text)}</span></button>`;
  const zahlen = (heute, dazu) => `<b data-heute>${heute}</b><b data-ausbau>${heute + dazu}</b>`;
  return `<section class="feld artikelteil" id="artikelteil" aria-labelledby="artikel-titel">
  <div class="a-seite">
    <div class="block a-titel">
      <h2 id="artikel-titel">${t(BESTAND.artikelTitel)}</h2>
      <p>${t(BESTAND.artikelText)}</p>
    </div>
    <div class="filterreihe" role="group" aria-label="Artikel nach Thema filtern">
      ${filter('alle', 'Alle Themen', `${BESTAND.themenTitel} ${BESTAND.themenText}`, zahlen(artikel.length, themen.length))}
      ${kategorien.map((k) => filter(k.id, k.title, k.description, zahlen(k.articleSlugs.length, themen.filter((x) => x.cluster === k.id).length))).join('')}
      ${cluster.filter((c) => c.neu).map((c) => filter(c.id, c.titel, c.text, themen.filter((x) => x.cluster === c.id).length, ' data-ausbau data-neu')).join('')}
    </div>
    <div class="ausbau-schalter" role="group" aria-label="Umfang der Vorschau">
      <span>Nur in der Vorschau</span>
      <button type="button" data-umfang="heute" aria-pressed="true">${t(`Heute: ${artikel.length} Artikel`)}</button>
      <button type="button" data-umfang="ausbau" aria-pressed="false">Nach dem Ausbau</button>
    </div>
  </div>
  <div class="mosaik rueckt" id="mosaik" aria-live="polite">
    ${nach.map((a) => artikelkarte(a, { thema: themaVon(a.slug), groessen: '(min-width: 1100px) 60vw, (min-width: 700px) 50vw, 100vw' })).join('')}
    ${themen.map((x) => `<a class="block vorschlag" href="#themen" data-ausbau data-thema="${x.cluster}" data-bereich="${x.bereich}" hidden><span class="vorschlag-zeile"><span>Vorschlag</span><span>${t(cluster.find((c) => c.id === x.cluster).titel)}</span></span><h3>${t(x.titel)}</h3></a>`).join('')}
  </div>
</section>`;
};

const amAuto = () => `<section class="feld amauto" aria-labelledby="amauto-titel" data-neu>
  <div class="block block--foto amauto-foto" id="amauto-foto">
    <div class="amauto-lage">
      ${bild('rundum', { groessen: '(min-width: 1100px) 66vw, 100vw' })}
      ${PUNKTE.map((p, i) => `<button type="button" class="ort" data-punkt="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="${t(p.teil)}" aria-pressed="${i === 0}"><i></i></button>`).join('')}
    </div>
  </div>
  <div class="amauto-seite">
    <div class="block">
      <h2 id="amauto-titel">Wo sitzt das Problem?</h2>
      <p>${t('Tippen Sie auf eine Stelle am Auto. Zu jeder gibt es eine kurze Antwort und den passenden Artikel.')}</p>
      <div class="ortsliste" role="group" aria-label="Stelle am Fahrzeug">${PUNKTE.map((p, i) => `<button type="button" data-punkt="${i}" aria-pressed="${i === 0}">${t(p.teil)}</button>`).join('')}</div>
    </div>
    <div class="ortskarten" aria-live="polite">${PUNKTE.map((p, i) => `<div class="block block--eis ortskarte" data-ortskarte="${i}"${i ? ' hidden' : ''}><h3>${t(p.frage)}</h3><p>${t(p.antwort)}</p><a class="link" href="#artikel-${p.slug}"><span>Ganzen Artikel lesen</span>${symbol('arrow-right', 18)}</a></div>`).join('')}</div>
  </div>
</section>`;

const kurz = (artikel) => `<section class="feld kurz" aria-labelledby="kurz-titel" data-neu>
  <div class="block block--foto kurz-kopf tiefenbild">
    ${bild('maschine', { groessen: '(min-width: 1100px) 25vw, 100vw' })}
    <span class="karte-text"><h2 id="kurz-titel">Kurz beantwortet.</h2><span class="karte-kurz">${t('Die Antwort steht gleich da. Wer mehr wissen will, liest im Artikel weiter.')}</span><span class="blaettern"><button type="button" data-blaettern="-1" aria-label="Vorige Frage">${symbol('arrow-left', 20)}</button><button type="button" data-blaettern="1" aria-label="Nächste Frage">${symbol('arrow-right', 20)}</button></span></span>
  </div>
  <div class="kurz-reihe" id="kurz-reihe">${KURZ.map(({ slug, nr, mass }) => {
    const a = artikel.find((x) => x.slug === slug);
    const f = a.faqs[nr];
    return `<article class="block kurz-frage${mass ? ` kurz-frage--${mass}` : ''}"><h3>${t(f.question)}</h3><p>${t(f.answer)}</p><a class="link" href="#artikel-${slug}"><span>${t(a.cardTitle)}</span>${symbol('arrow-right', 18)}</a></article>`;
  }).join('')}</div>
</section>`;

const fachwoerter = (artikel) => `<section class="fach" aria-labelledby="fach-titel" data-neu>
  <div class="feld fach-kopf">
    <div class="block"><h2 id="fach-titel">Was heißt eigentlich Beilackierung?</h2></div>
    <div class="block"><p>${t('Fachwörter aus Karosserie, Lack und Aufbereitung, in ein bis zwei Sätzen erklärt. Tippen Sie einen Begriff an.')}</p></div>
  </div>
  <div class="wand" id="wand">${[...FACHWOERTER].sort((a, b) => a.wort.localeCompare(b.wort, 'de')).map((f) => {
    const a = f.slug && artikel.find((x) => x.slug === f.slug);
    return `<details class="stein stein--${f.bereich}" name="fachwort" id="wort-${f.wort.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-')}"${f.spalt ? ' data-spalt' : ''}><summary>${t(f.wort)}</summary><div><p>${t(f.text)}</p>${a ? `<a class="link" href="#artikel-${a.slug}"><span>${t(a.cardTitle)}</span>${symbol('arrow-right', 18)}</a>` : '<span class="folgt">Eigener Artikel vorgeschlagen</span>'}</div></details>`;
  }).join('')}${live('/kontakt#contact-termin', `Fehlt ein Fachwort? Fragen Sie uns.${symbol('arrow-up-right', 18)}`, 'stein stein--frage')}</div>
</section>`;

const betrieb = () => `<section class="feld betrieb rueckt" aria-labelledby="betrieb-titel" data-neu>
  <div class="block block--foto betrieb-foto tiefenbild">${bild('endkontrolle', { groessen: '(min-width: 1100px) 33vw, 100vw' })}</div>
  <div class="block betrieb-text">
    <h2 id="betrieb-titel">Wissen aus einem Meisterbetrieb.</h2>
    <p>${t('Wir sind Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk. Was Sie hier lesen, betrifft Arbeiten, die wir in Leipzig selbst ausführen.')}</p>
    <p class="person">${symbol('user-round-check', 20)}<span>Redaktionell verantwortlich<br><strong>${VERANTWORTLICH}</strong></span></p>
  </div>
  <dl class="fakten">${FAKTEN.map((f) => `<div class="block"><dt>${t(f.zahl)}</dt><dd>${t(f.text)}</dd></div>`).join('')}</dl>
</section>`;

const verweise = () => `<section class="feld verweise rueckt" aria-label="Nächste Schritte">${BESTAND.verweise.map((v) => live(v.ziel, `${v.bild ? bild(v.bild, { groessen: '(min-width: 1100px) 40vw, 100vw' }) : ''}<span class="karte-text"><h2>${t(v.titel)}</h2><span class="karte-kurz">${t(v.text)}</span><span class="verweis-link">${t(v.link)}</span></span>${kerbe('arrow-up-right')}`, `block karte ${v.bild ? '' : 'karte--tief'}`)).join('')}</section>`;

export const faqBlock = (titel, faqs, id, text = '') => `<section class="block faq" aria-labelledby="${id}">
  <div class="faq-kopf"><h2 id="${id}">${t(titel)}</h2>${text ? `<p>${t(text)}</p>` : ''}</div>
  <div>${faqs.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${t(f.question)}${symbol('plus', 20)}</summary><div class="faq-antwort"><p>${t(f.answer)}</p></div></details>`).join('')}</div>
</section>`;

export const uebersicht = ({ artikel, kategorien, themen, cluster }) => `<main class="ansicht" data-ansicht="blog" id="blog-ansicht">
${einstieg(themen)}
${artikelteil(artikel, kategorien, themen, cluster)}
${amAuto()}
${kurz(artikel)}
${fachwoerter(artikel)}
${betrieb()}
${verweise()}
${faqBlock(BESTAND.faqTitel, BESTAND.faq, 'hub-faq')}
</main>`;
