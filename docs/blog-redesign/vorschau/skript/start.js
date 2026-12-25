// START: Ansichten der Vorschau wechseln, Bausteine in Betrieb nehmen.
// Ohne JavaScript steht die Übersicht vollständig da; alles hier ist Bedienung.

import { starteLackschnitt } from './lackschnitt.js';
import { starteUebersicht } from './uebersicht.js';
import { starteArtikel } from './artikel.js';
import { startePlan } from './plan.js';

const wurzel = document.documentElement;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ansichten = new Map([...document.querySelectorAll('[data-ansicht]')].map((el) => [el.dataset.ansicht, el]));
const lesestellen = new Map();
let aktuell = 'blog';
let perKlick = false;
let laeufe = 0;

/** Führt eine Änderung als View Transition aus, wo der Browser das kann. */
const uebergang = (aendere) => {
  if (ruhig || !document.startViewTransition || document.hidden) { aendere(); return Promise.resolve(); }
  // Die Leiste am Handy bekommt ihren Namen nur für die Dauer des Übergangs: Ein dauerhafter Name schaltet den Weichzeichner ihrer Glasknöpfe ab.
  laeufe += 1;
  wurzel.toggleAttribute('data-wechsel', true);
  const lauf = document.startViewTransition(aendere);
  lauf.ready.catch(() => {});
  return lauf.finished.catch(() => {}).then(() => { laeufe -= 1; if (!laeufe) wurzel.removeAttribute('data-wechsel'); });
};

starteUebersicht({ ruhig, uebergang });
const { miss } = starteArtikel({ ruhig });
startePlan(uebergang);
document.querySelectorAll('[data-schnitt]').forEach((el) => starteLackschnitt(el, { ruhig }));

/* ANSICHTEN: jede Ansicht hat eine eigene Adresse (#blog, #artikel-…, #konzept, #themen, #texte) */
const zeige = (name) => {
  ansichten.forEach((el, n) => { el.hidden = n !== name; });
  const ort = name.startsWith('artikel-') ? 'artikel' : name;
  wurzel.dataset.ort = ort;
  document.querySelectorAll('[data-reiter]').forEach((a) => {
    if (a.dataset.reiter === ort || (ort === 'artikel' && a.dataset.reiter === 'blog')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
};

const wechsle = (wunsch) => {
  const name = ansichten.has(wunsch) ? wunsch : 'blog';
  const klick = perKlick;
  perKlick = false;
  if (name === aktuell) { if (klick) scrollTo({ top: 0, behavior: ruhig ? 'instant' : 'smooth' }); return Promise.resolve(); }
  lesestellen.set(aktuell, scrollY);
  aktuell = name;
  return uebergang(() => {
    zeige(name);
    scrollTo({ top: klick ? 0 : lesestellen.get(name) ?? 0, behavior: 'instant' });
    ansichten.get(name).querySelector('h1')?.focus({ preventScroll: true });
    miss();
  });
};

history.scrollRestoration = 'manual';
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.dataset.sprung) return;
  perKlick = true;
  if (a.hash === location.hash || (a.hash === '#blog' && !location.hash)) { e.preventDefault(); wechsle(a.hash.slice(1)); }
});
addEventListener('hashchange', () => wechsle(location.hash.slice(1)));

const anfang = location.hash.slice(1);
if (ansichten.has(anfang)) aktuell = anfang;
zeige(aktuell);
miss();

/* Suche aus der Navigation */
const menue = document.getElementById('menue');
menue.addEventListener('click', (e) => { if (e.target.closest('a')) menue.hidePopover?.(); });
document.querySelectorAll('[data-suche-oeffnen]').forEach((k) => k.addEventListener('click', async () => {
  if (aktuell !== 'blog') { perKlick = true; location.hash = 'blog'; await wechsle('blog'); }
  scrollTo({ top: 0, behavior: 'instant' });
  document.getElementById('suche').focus({ preventScroll: true });
}));

/* „Neues markieren“ */
const neu = document.getElementById('neu-markieren');
neu.addEventListener('change', () => wurzel.classList.toggle('zeigt-neu', neu.checked));
wurzel.classList.toggle('zeigt-neu', neu.checked);
