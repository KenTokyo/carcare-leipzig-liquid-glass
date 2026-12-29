// Umschalten zwischen den Vorschlägen, Wechsel zwischen Übersicht und Artikel, Standort beim Scrollen.
import { starteArtikel } from '../vorschau/skript/artikel.js';
import { starteLackschnitt } from '../vorschau/skript/lackschnitt.js';

const { bereiche, artikel, gesamt } = window.VERZEICHNIS;
const wurzel = document.documentElement;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const frage = new URLSearchParams(location.search);
const stand = { vorschlag: frage.get('vorschlag') === '2' ? '2' : '1', ansicht: 'uebersicht', artikel: null, bereich: 'aufbereitung' };
const schild = $('#schild');
const taste = $('#schild-taste');
const wegweiser = $('#wegweiser');
const register = $('.register');
const kopfzeile = $('.reiter');
wurzel.toggleAttribute('data-rein', frage.has('rein'));

const uebergang = (aendere) => {
  if (ruhig || !document.startViewTransition || document.hidden) { aendere(); return; }
  document.startViewTransition(aendere).ready.catch(() => {});
};
/** Zusammengesetzte Wörter wie „Spot-Repair“ brechen im schmalen Schild nicht am Bindestrich um. */
const schreibe = (el, text) => el.replaceChildren(...text.split(/(\p{L}+-\p{L}+)/u).map((wort, i) => (i % 2 ? Object.assign(document.createElement('span'), { className: 'ganz', textContent: wort }) : wort)));
const setze = (el, merkmal, wert) => { if (wert) el.setAttribute(merkmal, wert); else el.removeAttribute(merkmal); };

/** Der eine Ort für alle Standortanzeigen: Verzeichnis, Reiter und Schild erfahren hier, was offen ist. */
let letzter = '';
const zeigeOrt = (ort) => {
  const offen = stand.artikel;
  const schluessel = [stand.vorschlag, ort, offen].join();
  if (schluessel === letzter) return;
  letzter = schluessel;
  $$('[data-w]').forEach((w) => w.toggleAttribute('data-hier', w.dataset.w === ort));
  $$('.wegweiser [data-ziel]').forEach((a) => {
    const z = a.dataset.ziel;
    setze(a, 'aria-current', offen ? z === offen && 'page' : z === (ort ?? 'uebersicht') && 'true');
  });
  // In sehr niedrigen Fenstern rollt das Verzeichnis: Die blaue Marke bleibt darin sichtbar.
  const hier = wegweiser.querySelector('[aria-current]');
  if (hier && wegweiser.scrollHeight > wegweiser.clientHeight) wegweiser.scrollTop = Math.max(0, hier.offsetTop - wegweiser.clientHeight / 3);
  $$('[data-r]').forEach((a) => setze(a, 'aria-current', a.dataset.r === stand.bereich && 'true'));
  const b = bereiche[ort];
  setze(schild, 'data-bereich', b && ort);
  const oben = b?.titel ?? (ort === 'nachschlagen' ? 'Nachschlagen' : 'Wegweiser');
  const unten = offen ? artikel[offen].titel : b?.zahl ?? (ort === 'nachschlagen' ? 'Fachwörter von A bis Z' : gesamt);
  $('[data-schild="bereich"]').textContent = oben;
  schreibe($('[data-schild="artikel"]'), unten);
  taste.setAttribute('aria-label', `Sie sind hier: ${oben}, ${unten}. ${stand.vorschlag === '1' ? 'Wegweiser öffnen' : 'Zu den Reitern'}`);
};

/** Läuft beim Scrollen: Bereich der Übersicht, Abschnitt des Artikels, Schild im Vorschlag 2. */
const teile = $$('.bereich, .nachschlagen, .hubfragen');
let abschnitt = null;
const messe = () => {
  const kopf = kopfzeile.getBoundingClientRect().bottom;
  if (stand.ansicht === 'uebersicht') {
    let ort = null;
    // Es gilt der oberste Bereich, von dem unter der Kopfzeile noch etwas zu sehen ist: Die Marke wechselt erst, wenn der vorige ganz aus dem Bild ist.
    if (stand.vorschlag === '1' && scrollY > 60) ort = teile.find((x) => x.getBoundingClientRect().bottom > Math.max(kopf, taste.getBoundingClientRect().bottom) + 20)?.dataset.bereich ?? null;
    if (stand.vorschlag === '2') ort = stand.bereich;
    zeigeOrt(ort);
  } else {
    zeigeOrt(stand.bereich);
    abschnitt = null;
    const halt = parseFloat(getComputedStyle(wurzel).scrollPaddingTop); // hier hält ein Sprung zu einem Abschnitt
    $$(`[data-beitrag="${stand.artikel}"] .be-abschnitte a`).forEach((a) => { if (document.getElementById(a.dataset.sprung).getBoundingClientRect().top <= halt + 40) abschnitt = a.dataset.sprung; });
    $$('[data-sprung]').forEach((a) => a.toggleAttribute('data-an', a.dataset.sprung === abschnitt));
  }
  if (stand.vorschlag === '2') {
    const inhalt = stand.artikel ? $(`[data-beitrag="${stand.artikel}"]`) : $(`#bereich-${stand.bereich}`);
    // Das Schild übernimmt, sobald die Kopfzeile die Reiter anschneidet: Dazwischen gibt es keine Stelle ohne Standort.
    wurzel.toggleAttribute('data-schild', register.getBoundingClientRect().top < kopf && inhalt.getBoundingClientRect().bottom > kopf + 60);
  }
};
let geplant = 0;
addEventListener('scroll', () => { geplant ||= requestAnimationFrame(() => { geplant = 0; messe(); }); }, { passive: true });
addEventListener('resize', messe);

const male = () => {
  Object.assign(wurzel.dataset, { vorschlag: stand.vorschlag, ansicht: stand.ansicht, bereich: stand.bereich });
  $$('[data-beitrag]').forEach((x) => { x.hidden = x.dataset.beitrag !== stand.artikel; });
  $$('[data-waehle]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.waehle === stand.vorschlag)));
  setze(taste, 'popovertarget', stand.vorschlag === '1' && 'wegweiser');
  // Am Handy ist die Reihe der Artikel breiter als das Fenster: Der offene steht vorn.
  const reihe = stand.artikel && $(`[data-beitrag="${stand.artikel}"] .be-geschwister`);
  if (reihe) reihe.scrollLeft = Math.max(0, reihe.querySelector('[aria-current]').offsetLeft - reihe.offsetLeft - 48);
  letzter = '';
  messe();
};

const gehe = (ziel, { sofort = false } = {}) => {
  const a = artikel[ziel];
  const neu = a ? { ansicht: 'artikel', artikel: ziel, bereich: a.bereich } : { ansicht: 'uebersicht', artikel: null, bereich: bereiche[ziel] ? ziel : stand.bereich };
  const wechsel = neu.ansicht !== stand.ansicht || neu.artikel !== stand.artikel;
  const scrolle = (weich) => {
    const stelle = !a && stand.vorschlag === '1' && (bereiche[ziel] || ziel === 'nachschlagen') ? $(`#bereich-${ziel}`) : null;
    if (stelle) stelle.scrollIntoView({ block: 'start', behavior: weich && !ruhig ? 'smooth' : 'instant' });
    else if (wechsel || !bereiche[ziel]) scrollTo({ top: 0, behavior: 'instant' });
    else if (register.getBoundingClientRect().top < 0) register.scrollIntoView({ block: 'start', behavior: ruhig ? 'instant' : 'smooth' });
  };
  const tue = () => { Object.assign(stand, neu); male(); scrolle(!wechsel); if (wechsel && !sofort) $(a ? `[data-beitrag="${ziel}"] h1` : '.kopf h1').focus({ preventScroll: true }); messe(); };
  if (sofort || (!wechsel && stand.vorschlag === '1')) tue(); else uebergang(tue);
};

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || link.dataset.sprung) return;
  e.preventDefault();
  if (wegweiser.matches(':popover-open')) wegweiser.hidePopover();
  const ziel = link.hash.slice(1);
  try { history.pushState(null, '', `#${ziel}`); } catch { /* als Datei in einem Rahmen geöffnet: ohne Verlauf weiter */ }
  gehe(ziel);
});
addEventListener('popstate', () => gehe(location.hash.slice(1)));
// Im Vorschlag 2 führt das Schild nach oben zu den Reitern; der Artikel bleibt dabei offen.
taste.addEventListener('click', () => { if (stand.vorschlag === '2') register.scrollIntoView({ block: 'start', behavior: ruhig ? 'instant' : 'smooth' }); });
$('#menue').addEventListener('click', (e) => { if (e.target.closest('a')) $('#menue').hidePopover(); });

$$('[data-waehle]').forEach((k) => k.addEventListener('click', () => {
  const stelle = stand.ansicht === 'artikel' && scrollY > 300 && abschnitt ? document.getElementById(abschnitt) : null;
  uebergang(() => { stand.vorschlag = k.dataset.waehle; male(); if (stelle) stelle.scrollIntoView({ block: 'start', behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' }); messe(); });
}));

history.scrollRestoration = 'manual';
starteArtikel({ ruhig });
$$('[data-schnitt]').forEach((el) => starteLackschnitt(el, { ruhig }));
male();
gehe(location.hash.slice(1) || 'uebersicht', { sofort: true });
