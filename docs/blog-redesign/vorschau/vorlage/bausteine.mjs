// Die eigenen Blöcke der Artikel: je Artikel genau einer. Alle Aussagen stützen sich auf den jeweiligen Artikeltext.
import { masse, symbol, t } from './hilfen.mjs';
import { lackschnitt } from './lackschnitt.mjs';
import { CHECKLISTE, DELLENCHECK, FARBTON, FLAECHE, VERGLEICH, VORHER } from '../inhalt/artikelzusatz.mjs';

const kopf = (id, d) => `<div class="b-kopf"><h2 id="${id}">${t(d.titel)}</h2><p>${t(d.text)}</p></div>`;

const vergleich = () => `<section class="block baustein b-vergleich" aria-labelledby="b-vergleich" data-neu>
  ${kopf('b-vergleich', VERGLEICH)}
  <table><thead><tr><th scope="col">Was gemacht wird</th><th scope="col">Autowäsche</th><th scope="col">Aufbereitung</th></tr></thead>
  <tbody>${VERGLEICH.zeilen.map(([was, a, b]) => `<tr><th scope="row">${t(was)}</th>${[a, b].map((x) => `<td class="${x.startsWith('ja') || x.startsWith('auf') ? 'gut' : ''}">${x === 'ja' ? `${symbol('check', 20)}<span class="nur-vorlesen">ja</span>` : x === 'nein' ? `${symbol('minus', 20)}<span class="nur-vorlesen">nein</span>` : t(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>
</section>`;

const vorher = () => `<section class="block baustein b-vorher" aria-labelledby="b-vorher" data-neu>
  ${kopf('b-vorher', VORHER)}
  <div class="geteilt" id="geteilt" style="--teil:50%">
    <figure><img src="${masse.vorher.src}" width="${masse.vorher.b}" height="${masse.vorher.h}" alt="${t(masse.vorher.alt)}" loading="lazy" decoding="async"><figcaption>Vorher</figcaption></figure>
    <figure><img src="${masse.nachher.src}" width="${masse.nachher.b}" height="${masse.nachher.h}" alt="${t(masse.nachher.alt)}" loading="lazy" decoding="async"><figcaption>Nachher</figcaption></figure>
    <input type="range" id="geteilt-regler" min="12" max="88" value="50" aria-label="Trennlinie zwischen Vorher und Nachher verschieben">
    <span class="griff" aria-hidden="true">${symbol('move-horizontal', 20)}</span>
  </div>
</section>`;

const checkliste = () => {
  const alle = CHECKLISTE.gruppen.reduce((n, [, p]) => n + p.length, 0);
  return `<section class="block baustein b-liste" aria-labelledby="b-liste" data-neu>
  <div class="b-liste-kopf">${kopf('b-liste', CHECKLISTE)}
    <p class="ring" id="liste-stand" style="--fertig:0" aria-live="polite"><strong>0</strong><span>von ${alle}</span></p></div>
  <div class="gruppen">${CHECKLISTE.gruppen.map(([name, liste], g) => `<fieldset><legend>${t(name)}</legend>${liste.map((p, i) => `<label><input type="checkbox" id="liste-${g}-${i}"><i>${symbol('check', 16)}</i><span>${t(p)}</span></label>`).join('')}</fieldset>`).join('')}</div>
</section>`;
};

const dellencheck = () => `<section class="block baustein b-check" aria-labelledby="b-check" data-neu>
  ${kopf('b-check', DELLENCHECK)}
  <div class="fragen">${DELLENCHECK.fragen.map((f) => `<div class="frage" role="group" data-frage="${f.id}" aria-labelledby="check-titel-${f.id}"><p id="check-titel-${f.id}">${t(f.frage)}</p><div class="antworten">${['ja', 'nein'].map((a) => `<label><input type="radio" id="check-${f.id}-${a}" name="check-${f.id}" value="${a}"><span>${a === 'ja' ? 'Ja' : 'Nein'}</span></label>`).join('')}</div></div>`).join('')}</div>
  <div class="check-ergebnis" data-stand="offen" aria-live="polite">${Object.entries(DELLENCHECK.ergebnis).map(([id, [titel, text]]) => `<div data-ergebnis="${id}"${id === 'offen' ? '' : ' hidden'}><h3>${t(titel)}</h3><p>${t(text)}</p></div>`).join('')}</div>
</section>`;

// Seitenansicht einer Tür, gezeichnet; der Schaden sitzt in beiden Zuständen an derselben Stelle.
const TUER = 'M96 176 L128 56 Q134 34 158 32 L356 26 Q378 26 384 48 L412 176 Q424 238 414 296 Q408 326 378 328 L132 332 Q104 332 100 304 Q86 238 96 176 Z';
const FENSTER = 'M126 166 L150 70 Q154 56 170 55 L346 50 Q360 50 364 64 L386 164 Z';
const flaeche = () => `<section class="block baustein b-flaeche" aria-labelledby="b-flaeche" data-neu data-flaeche="spot">
  ${kopf('b-flaeche', FLAECHE)}
  <div class="umschalter" role="group" aria-label="Reparaturweg wählen">${['spot', 'ganz'].map((k) => `<button type="button" data-weg="${k}" aria-pressed="${k === 'spot'}">${t(FLAECHE[k].knopf)}</button>`).join('')}</div>
  <div class="flaeche-bild"><svg viewBox="60 10 400 340" role="img" aria-label="Fahrzeugtür mit einem Kratzer. Hervorgehoben ist die Fläche, die neu lackiert wird.">
    <defs><linearGradient id="tuer-lack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b7394"/><stop offset=".46" stop-color="#8fa6c4"/><stop offset=".56" stop-color="#3f5674"/><stop offset="1" stop-color="#2a3d57"/></linearGradient>
    <linearGradient id="tuer-glas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2531"/><stop offset=".5" stop-color="#40536a"/><stop offset="1" stop-color="#151a21"/></linearGradient>
    <radialGradient id="auslauf"><stop offset="0" stop-color="#2f80ed" stop-opacity=".95"/><stop offset=".55" stop-color="#2f80ed" stop-opacity=".7"/><stop offset="1" stop-color="#2f80ed" stop-opacity="0"/></radialGradient>
    <clipPath id="tuer-form"><path d="${TUER}"/></clipPath></defs>
    <path d="${TUER}" fill="url(#tuer-lack)"/>
    <g clip-path="url(#tuer-form)"><circle class="neulack" cx="300" cy="258" r="46" fill="url(#auslauf)"/><rect class="neulack-ganz" x="60" y="170" width="400" height="180" fill="#2f80ed"/></g>
    <path d="${FENSTER}" fill="url(#tuer-glas)"/><path d="M96 206 Q250 190 416 204" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/><path d="M98 212 Q250 196 416 210" stroke="#0b1420" stroke-opacity=".45" stroke-width="2" fill="none"/>
    <rect x="334" y="184" width="54" height="12" rx="6" fill="#dfe8f3"/><path d="${TUER}" fill="none" stroke="#0f1823" stroke-width="3"/>
    <path d="M276 266 L292 254 L300 259 L326 244" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </svg></div>
  <div class="flaeche-text">${['spot', 'ganz'].map((k) => `<div data-wegtext="${k}"${k === 'ganz' ? ' hidden' : ''}><h3>${t(FLAECHE[k].titel)}</h3><ul class="haken">${FLAECHE[k].punkte.map((p) => `<li>${symbol('check', 18)}<span>${t(p)}</span></li>`).join('')}</ul></div>`).join('')}</div>
</section>`;

const farbton = () => `<section class="block block--tief baustein b-farbton" id="b-farbton-block" aria-labelledby="b-farbton" data-neu data-weg="code" style="--w:.6">
  ${kopf('b-farbton', FARBTON)}
  <div class="blech-buehne"><div class="blech" aria-hidden="true"><span class="blech-alt"></span><span class="blech-neu"></span><span class="blech-uebergang"></span></div><p class="blech-namen"><span>Originallack</span><span>Reparatur</span></p></div>
  <div class="farbton-regler"><label for="winkel">Blickwinkel</label><input type="range" id="winkel" min="0" max="100" value="60" aria-valuetext="schräg"><p class="winkel-namen" aria-hidden="true"><span>von vorn</span><span>flach von der Seite</span></p></div>
  <div class="umschalter" role="group" aria-label="Art der Farbtonbestimmung">${['code', 'gemessen'].map((k) => `<button type="button" data-ton="${k}" aria-pressed="${k === 'code'}">${t(FARBTON[k][0])}</button>`).join('')}</div>
  <div class="farbton-text" aria-live="polite">${['code', 'gemessen'].map((k) => `<p data-tontext="${k}"${k === 'code' ? '' : ' hidden'}>${t(FARBTON[k][1])}</p>`).join('')}<p class="quelle">Vereinfachte Darstellung, kein echter Farbtonvergleich.</p></div>
</section>`;

const LISTE = { vergleich, vorher, checkliste, dellencheck, flaeche, farbton, lackschnitt: () => lackschnitt('schnitt-artikel', { klasse: 'baustein', ort: 'artikel-lackaufbereitung' }) };
export const baustein = (art) => LISTE[art]();
export const BAUSTEIN_NAME = { vergleich: 'Wäsche oder Aufbereitung', vorher: 'Vorher und nachher', checkliste: 'Checkliste', dellencheck: 'Kurzprüfung', flaeche: 'Fläche im Vergleich', farbton: 'Blickwinkel testen', lackschnitt: 'Lackschnitt' };
