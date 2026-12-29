/**
 * Wechsel zwischen Übersicht und Artikeln ohne Neuladen. Beim Öffnen wächst das Foto der Zeile in den Artikelkopf, beim
 * Zurückgehen schrumpft es wieder hinein (View Transitions; Browser ohne sie wechseln ohne Übergang).
 *
 * WER WECHSELT: Die Adresse gehört weiter der App (`App.tsx`). Diese Datei meldet sich über `lib/seitenwechsel.ts` an und
 * übernimmt alle Wechsel, solange beide Seiten im Wissensbereich liegen: eigene Links, Kopfzeile, Suche, Zurück-Taste.
 *
 * GEMERKTE POSITION: Jeder Eintrag im Verlauf des Browsers trägt seine Scrollhöhe (`history.state.wissenY`). So führt
 * „Zurück“ an dieselbe Zeile, auch nach einem Ausflug auf eine andere Seite. Bewusst weder Cookie noch Web Storage: Beides
 * legte etwas auf dem Gerät ab.
 */
import { useEffect, useLayoutEffect } from 'react';
import { flushSync } from 'react-dom';
import { schonGescrollt } from '../../../lib/erstaufbau';
import { ankerAusAdresse as anker, beanspruchePosition, uebernimmWechsel } from '../../../lib/seitenwechsel';
import { betrete, gleite, springe, stelleVon } from './stellen';

const WISSEN = /^\/wissen(?:\/([a-z0-9-]+))?\/?$/;
/** Kurzname des Artikels, `null` = Übersicht, `undefined` = nicht im Wissensbereich. */
const slugAus = (pfad: string): string | null | undefined => { const m = WISSEN.exec(pfad); return m ? m[1] ?? null : undefined; };

const gemerkt = (): number | undefined => (window.history.state as { wissenY?: number } | null)?.wissenY;
const merke = () => {
  // Safari lässt nur 100 Änderungen in 30 Sekunden zu und wirft danach. Dann fehlt höchstens die letzte Scrollhöhe.
  try { window.history.replaceState({ ...window.history.state, wissenY: Math.round(window.scrollY) }, ''); } catch { /* siehe oben */ }
};
const zielAusAdresse = () => gemerkt() ?? (anker() ? stelleVon(anker()) : 0);

/** Zuletzt gesehene Stelle der Übersicht: Von „Übersicht“ im Artikel geht es dorthin zurück, nicht an den Anfang. */
let stelleUebersicht = 0;
/** Kam die letzte Eingabe von der Tastatur? */
let tastatur = false;
/** Der Klick, der zuletzt die Seite gewechselt hat. */
let wechselklick = { zeit: -Infinity, x: 0, y: 0 };
/** Der Wechsel kommt von einem Link auf der Seite selbst, mit dem Foto, das wachsen soll. */
let eigener: { foto: HTMLElement | null } | null = null;

const FOTO = 'artikelfoto';
const imBild = (el: Element) => { const r = el.getBoundingClientRect(); return r.bottom > 40 && r.top < window.innerHeight - 20; };
/** Den Fotonamen trägt immer nur ein Element, auch wenn ein schneller zweiter Klick den ersten Wechsel ablöst. */
let traeger: HTMLElement | null = null;
const benenne = (el: HTMLElement | null) => {
  if (traeger) traeger.style.viewTransitionName = 'none';
  traeger = el && imBild(el) ? el : null;
  if (traeger) traeger.style.viewTransitionName = FOTO;
};
const kopffoto = () => document.querySelector<HTMLElement>('[data-kopffoto]');
const zeilenfoto = (slug: string | null) => (slug ? document.querySelector<HTMLElement>(`[data-foto="${slug}"]`) : null);
/** Das Foto der neuen Seite muss gezeichnet sein, bevor der Browser es aufnimmt, sonst wüchse eine leere Fläche. */
const bereit = async (el: HTMLElement | null) => {
  const img = el && imBild(el) ? el.querySelector('img') : null;
  if (!img) return;
  img.loading = 'eager';
  await Promise.race([img.decode().catch(() => { /* wird trotzdem gewechselt */ }), new Promise((f) => { window.setTimeout(f, 200); })]);
};

interface Uebergang { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void }
let laufend: Uebergang | null = null;

/** Tastatur und Vorlesehilfen stehen nach dem Wechsel am neuen Inhalt: am Artikelkopf, zurück an der Zeile des Artikels. */
const setzeFokus = (von: string | null, nach: string | null) => {
  if (nach) { betrete('kopf'); return; }
  const zeile = von ? document.querySelector<HTMLElement>(`[data-artikel="${von}"]`) : null;
  if (!zeile) return;
  // Der Rahmen um die Zeile hilft nur, wer mit der Tastatur unterwegs ist. Safari zöge ihn auch nach einem Tipp.
  if (!tastatur) { zeile.dataset.sprungziel = ''; zeile.addEventListener('blur', () => { delete zeile.dataset.sprungziel; }, { once: true }); }
  zeile.focus({ preventScroll: true });
};

interface Wechsel { von: string | null; nach: string | null; setzen: () => void; ziel: () => number; foto: HTMLElement | null; ohneUebergang: boolean }

const oeffne = ({ von, nach, setzen, ziel, foto, ohneUebergang }: Wechsel) => {
  if (!von) stelleUebersicht = window.scrollY;
  const aendern = () => {
    beanspruchePosition();
    flushSync(setzen);
    beanspruchePosition(false);
    springe(ziel());
    setzeFokus(von, nach);
  };
  const dok = document as unknown as { startViewTransition?: (f: () => Promise<void>) => Uebergang };
  if (ohneUebergang || !dok.startViewTransition) { aendern(); return; }

  const wurzel = document.documentElement;
  const zurueck = !nach;
  wurzel.dataset.wechsel = zurueck ? 'zurueck' : 'vor';
  benenne(zurueck ? kopffoto() : foto);
  const uebergang = dok.startViewTransition(async () => {
    benenne(null);
    aendern();
    const neues = zurueck ? zeilenfoto(von) : kopffoto();
    await bereit(neues);
    benenne(neues);
  });
  laufend = uebergang;
  uebergang.ready.catch(() => { /* abgelöst oder vorgezogen: Die Seite steht trotzdem richtig */ });
  // Solange die Bilder laufen, landet jeder Klick beim Browser statt auf dem Knopf darunter. Dann steht die Seite sofort und der Klick zählt.
  const vorziehen = (e: MouseEvent) => {
    if (e.target !== wurzel) return;
    uebergang.skipTransition();
    void uebergang.finished.then(() => document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('a, button, label')?.click());
  };
  window.addEventListener('click', vorziehen);
  void uebergang.finished.catch(() => { /* wie oben */ }).finally(() => {
    window.removeEventListener('click', vorziehen);
    if (laufend !== uebergang) return; // der nächste Wechsel läuft schon und räumt selbst auf
    benenne(null);
    delete wurzel.dataset.wechsel;
  });
};

/** Einmal je Seite: Links, Kopfzeile, Suche und Zurück-Taste innerhalb des Wissensbereichs. */
export const useWissenswege = (slug: string | null) => {
  // Erster Aufbau: Die App spränge sonst an den Anfang oder an eine Stelle, die unter den Leisten verschwindet.
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual';
    beanspruchePosition();
    let da = true;
    // Wer im Inhalt, der schon vor der App dastand, gescrollt hat, bleibt dort.
    if (schonGescrollt()) merke();
    else {
      const ort = gemerkt();
      const ziel = () => ort ?? (anker() ? stelleVon(anker()) : 0);
      const y = ziel();
      springe(y);
      // Mit der fertig geladenen Schrift brechen Zeilen anders um. Wer noch nicht gescrollt hat, steht danach wieder richtig.
      if (y) void document.fonts?.ready.then(() => { if (da && Math.abs(window.scrollY - y) < 3) springe(ziel()); });
    }
    // Zurück von einer anderen Website oder einer Leistungsseite holt der Browser diese Seite meist fertig aus dem Speicher. Bestimmt
    // sie ihre Stelle selbst, zeigt Safari sie dann am Anfang. Deshalb überlässt sie ihm das, solange sie verlassen ist, und sieht
    // danach nach. Gilt der Eintrag im Verlauf einer anderen Adresse (zwei Schritte auf einmal zurück), zählt dessen Stelle.
    let zuletzt = { adresse: '', y: 0 };
    const gehen = () => { zuletzt = { adresse: window.location.href, y: window.scrollY }; window.history.scrollRestoration = 'auto'; };
    const kommen = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      const ort = window.location.href === zuletzt.adresse ? zuletzt.y : gemerkt();
      window.history.scrollRestoration = 'manual';
      const richten = () => { if (ort !== undefined && Math.abs(window.scrollY - ort) > 3) springe(ort); };
      richten();
      requestAnimationFrame(richten);
    };
    window.addEventListener('pagehide', gehen);
    window.addEventListener('pageshow', kommen);
    return () => {
      da = false;
      gehen();
      window.removeEventListener('pagehide', gehen);
      window.removeEventListener('pageshow', kommen);
    };
  }, []);

  useEffect(() => {
    let spaeter = 0;
    const abmelden = uebernimmWechsel((pfad, setzen, ereignis) => {
      const nach = slugAus(pfad);
      if (nach === undefined) return false;
      const zurueckTaste = ereignis.type === 'popstate';
      const von = eigener;
      eigener = null;
      if (nach === slug) {
        setzen();
        if (zurueckTaste) { springe(zielAusAdresse()); return true; }
        const los = () => { gleite(anker() ? stelleVon(anker()) : 0); if (anker()) betrete(anker()); };
        // Kommt der Wunsch aus Menü oder Suche, schließen die gerade und geben das Scrollen erst danach wieder frei.
        window.clearTimeout(spaeter);
        if (von) los(); else spaeter = window.setTimeout(los, 80);
        return true;
      }
      oeffne({
        von: slug, nach, setzen, foto: von?.foto ?? zeilenfoto(nach),
        ziel: () => (zurueckTaste ? gemerkt() : undefined) ?? (anker() ? stelleVon(anker()) : !nach && von ? stelleUebersicht : 0),
        // Beim Wischen zurück zeigen manche Browser schon ihren eigenen Übergang, zwei übereinander flackern.
        ohneUebergang: zurueckTaste
          ? Boolean((ereignis as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition)
          : Boolean((ereignis as CustomEvent<{ ohneUebergang?: boolean } | null>).detail?.ohneUebergang),
      });
      return true;
    });

    const beiKlick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || slugAus(url.pathname) === undefined) return;
      e.preventDefault();
      if (slugAus(url.pathname) !== slug) wechselklick = { zeit: e.timeStamp, x: e.clientX, y: e.clientY };
      eigener = { foto: link.querySelector<HTMLElement>('[data-foto]') };
      if (url.href !== window.location.href) window.history.pushState(null, '', url.pathname + url.search + url.hash);
      window.dispatchEvent(new Event('carcare:navigate'));
    };
    document.addEventListener('click', beiKlick);
    // Der zweite Klick eines Doppelklicks träfe, was auf der neuen Seite an derselben Stelle liegt, etwa „Termin anfragen“.
    const beiZweitem = (e: MouseEvent) => {
      const nah = Math.hypot(e.clientX - wechselklick.x, e.clientY - wechselklick.y) < 24;
      if (e.detail && nah && e.timeStamp - wechselklick.zeit < 500) { e.preventDefault(); e.stopPropagation(); }
    };
    window.addEventListener('click', beiZweitem, true);
    const beiTaste = () => { tastatur = true; };
    const beiZeiger = () => { tastatur = false; };
    window.addEventListener('keydown', beiTaste, true);
    window.addEventListener('pointerdown', beiZeiger, true);
    // Vor jedem Klick sofort merken, auch bei Kopfzeile und Links nach draußen: Wer gleich nach dem Scrollen tippt, ginge
    // sonst mit der alten Stelle, denn die Uhr unten schreibt sie erst, wenn das Scrollen zur Ruhe gekommen ist.
    window.addEventListener('click', merke, true);

    let uhr = 0;
    const beimScrollen = () => { window.clearTimeout(uhr); uhr = window.setTimeout(merke, 200); };
    // Der Eintrag im Verlauf ist beim Wechsel schon der neue: Eine noch laufende Uhr schriebe ihm die alte Höhe hinein.
    const anhalten = () => window.clearTimeout(uhr);
    window.addEventListener('scroll', beimScrollen, { passive: true });
    window.addEventListener('popstate', anhalten);
    window.addEventListener('pagehide', anhalten);
    window.addEventListener('carcare:navigate', anhalten);
    return () => {
      abmelden();
      anhalten();
      window.clearTimeout(spaeter);
      document.removeEventListener('click', beiKlick);
      window.removeEventListener('click', beiZweitem, true);
      window.removeEventListener('keydown', beiTaste, true);
      window.removeEventListener('pointerdown', beiZeiger, true);
      window.removeEventListener('click', merke, true);
      window.removeEventListener('scroll', beimScrollen);
      window.removeEventListener('popstate', anhalten);
      window.removeEventListener('pagehide', anhalten);
      window.removeEventListener('carcare:navigate', anhalten);
    };
  }, [slug]);
};
