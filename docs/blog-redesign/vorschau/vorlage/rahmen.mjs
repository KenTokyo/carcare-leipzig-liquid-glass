// Seitengerüst: Vorschauleiste, nachgestellte Navigation, mobile Leiste, Kontaktblock, Fußzeile.
import { LIVE, TELEFON, symbol, t, live, masse } from './hilfen.mjs';
import { OEFFNUNG_ANZEIGE } from '../../../../data/oeffnungszeiten.ts';
import { KONTAKTBLOCK } from '../inhalt/bestand.mjs';

const ANSICHTEN = [['blog', 'Blog'], ['konzept', 'Konzept'], ['themen', 'Themen'], ['texte', 'Texte']];

export const vorschauleiste = () => `<div class="vleiste" id="oben">
  <nav aria-label="Ansichten der Vorschau">${ANSICHTEN.map(([id, name]) => `<a href="#${id}" data-reiter="${id}"${id === 'blog' ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
  <label class="vleiste-neu"><input type="checkbox" id="neu-markieren"><span>Neues<b> markieren</b></span></label>
</div>`;

const MENUE = [
  ['/leistungen', 'Leistungen', true], ['#blog', 'Wissen'], ['/ueber-uns', 'Über uns'],
  ['/karriere', 'Karriere'], ['/kontakt', 'Kontakt', true],
];
// Auf der Website öffnet der Knopf ein Fenster; die Vorschau führt auf die Gutscheinseite.
const GUTSCHEIN = '/gutschein-fahrzeugaufbereitung-leipzig';
const punkt = ([ziel, name, mehr]) => ziel.startsWith('#')
  ? `<a href="${ziel}" aria-current="page">${name}</a>`
  : live(ziel, `${name}${mehr ? symbol('chevron-down', 14) : ''}`, '');

export const navigation = () => `<header class="seitenkopf">
  <div class="reiter">
    <button type="button" class="rund rund--mobil" data-suche-oeffnen aria-label="Zur Suche">${symbol('search', 20)}</button>
    <nav class="reiter-links" aria-label="Hauptnavigation, linker Teil">${MENUE.slice(0, 3).map(punkt).join('')}</nav>
    <a class="logo" href="${LIVE}/" target="_blank" rel="noopener" aria-label="CarCare Center, Startseite der Website"><img src="bild/marke.webp" width="44" height="44" alt=""><img src="bild/wortmarke-dunkel.webp" width="${masse.wortmarke.b}" height="${masse.wortmarke.h}" alt="CarCare Center"></a>
    <nav class="reiter-links" aria-label="Hauptnavigation, rechter Teil">${MENUE.slice(3).map(punkt).join('')}<button type="button" class="rund" data-suche-oeffnen aria-label="Zur Suche">${symbol('search', 18)}</button></nav>
    <button type="button" class="rund rund--mobil" popovertarget="menue" aria-label="Menü öffnen">${symbol('menu', 22)}</button>
  </div>
  <div class="aussparung">
    ${live('/kontakt#contact-termin', `<i>${symbol('calendar-clock', 15)}</i>Aufbereitung anfragen`, 'pille')}
    <a class="pille" href="https://reparatur.info/bs-carcare-gmbh" target="_blank" rel="noopener"><i>${symbol('triangle-alert', 15)}</i>Schaden melden${symbol('arrow-up-right', 14)}</a>
    ${live(GUTSCHEIN, `<i>${symbol('gift', 15)}</i><span>Gutschein anfragen</span>`, 'pille pille--gutschein')}
  </div>
</header>
<nav class="menue" id="menue" popover aria-label="Menü">${live(GUTSCHEIN, `<i>${symbol('gift', 16)}</i>Gutschein anfragen`, 'menue-gutschein')}${MENUE.map(([ziel, name]) => (ziel.startsWith('#') ? `<a href="${ziel}">${name}</a>` : live(ziel, name, ''))).join('')}</nav>`;

export const mobilleiste = () => `<nav class="mobilleiste" aria-label="Schnellzugriff">
  <a href="tel:+493412617790" aria-label="Anrufen, ${TELEFON}">${symbol('phone', 18)}<span>Anrufen</span></a>
  <a href="https://reparatur.info/bs-carcare-gmbh" target="_blank" rel="noopener">${symbol('triangle-alert', 18)}<span>Schaden</span></a>
  ${live('/kontakt#contact-termin', `${symbol('calendar-clock', 18)}<span>Termin</span>`, '')}
  <a href="https://www.google.com/maps/dir/?api=1&amp;destination=An%20den%20Tierkliniken%2042%2C%2004103%20Leipzig&amp;travelmode=driving" target="_blank" rel="noopener">${symbol('navigation', 18)}<span>Route</span></a>
</nav>`;

export const kontakt = () => `<section class="feld kontakt" aria-labelledby="kontakt-titel">
  <div class="block block--verlauf k-text">
    <h2 id="kontakt-titel">${t(KONTAKTBLOCK.titel)}</h2>
    <p>${t(KONTAKTBLOCK.text)}</p>
    <div class="knopfreihe">
      <a class="knopf" href="https://reparatur.info/bs-carcare-gmbh" target="_blank" rel="noopener">${symbol('triangle-alert', 17)}Schaden melden</a>
      ${live('/kontakt#contact-termin', `${symbol('calendar-clock', 17)}Termin anfragen`, 'knopf')}
      ${live('/kontakt#contact-business', `${symbol('building-2', 17)}Geschäftskunden`, 'knopf')}
    </div>
  </div>
  <a class="block block--tief k-ruf" href="tel:+493412617790"><span>${t(KONTAKTBLOCK.rufTitel)}</span><strong>${TELEFON.replaceAll(' ', '\u00a0')}</strong><small>${t(KONTAKTBLOCK.rufText)}</small></a>
  <div class="block k-ort">${symbol('map-pin', 20)}<h3>Adresse</h3><p>An den Tierkliniken 42<br>04103 Leipzig</p></div>
  <div class="block k-zeit">${symbol('clock', 20)}<h3>Öffnungszeiten</h3><p>${t(`${OEFFNUNG_ANZEIGE.werktage}: ${OEFFNUNG_ANZEIGE.zeit} Uhr`)}<br>Sa: ${t(OEFFNUNG_ANZEIGE.samstag)}</p></div>
</section>`;

export const fusszeile = () => `<footer class="block fuss">
  <div><img src="bild/wortmarke-weiss.png" width="123" height="40" alt="CarCare Center" loading="lazy"><p>BS CarCare GmbH<br>${t('Ihr Premium-Partner für Fahrzeugaufbereitung und Unfallinstandsetzung in Leipzig.')}</p></div>
  <div><h3>Kontakt</h3><p>An den Tierkliniken 42<br>04103 Leipzig<br>${TELEFON.replaceAll(' ', '\u00a0')}</p></div>
  <div><h3>Bereiche</h3><p>${[['/unfallinstandsetzung-leipzig', 'Unfall &amp; Schaden'], ['/fahrzeugaufbereitung-leipzig', 'Autoaufbereitung'], ['/leasingrueckgabe-leipzig', 'Leasingrückgabe'], [GUTSCHEIN, 'Gutschein']].map(([z, n]) => live(z, n, '')).join('')}</p></div>
  <div><h3>Rechtliches</h3><p>${live('/impressum', 'Impressum', '')}${live('/datenschutz', 'Datenschutz', '')}</p></div>
</footer>`;
