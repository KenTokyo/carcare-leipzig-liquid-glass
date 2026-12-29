// Alle Wege der Ansicht: Wissensseiten öffnen hier, alles andere meldet nur, dass es nicht zur Vorschau gehört.
import { useEffect } from 'react';
import { ort } from './ort';
import { ARTIKEL } from './inhalt';
import { gehe, lageJetzt } from './wege';

export interface Hinweis { text: string; href?: string }
export const hinweis = (h: Hinweis) => window.dispatchEvent(new CustomEvent('vorschau:hinweis', { detail: h }));

const wissen = (pfad: string) => {
  const treffer = /^\/wissen(?:\/([a-z0-9-]+))?\/?$/.exec(pfad);
  if (!treffer) return undefined;
  return treffer[1] ? ARTIKEL.find((a) => a.slug === treffer[1])?.slug : null;
};
const pfadJetzt = () => { const { slug } = lageJetzt(); return slug ? `/wissen/${slug}` : '/wissen'; };
const andereSeite = (href: string, name?: string) => hinweis({ text: name ? `„${name}“ gehört nicht zur Vorschau.` : 'Diese Seite gehört nicht zur Vorschau.', href });

// Sprungziele der heutigen Wissensseiten, die noch im Suchindex stehen.
const FRUEHER: Record<string, string> = { 'definition-heading': 'definition', 'artikel-faq': 'fragen', artikel: 'aufbereitung', kontakt: 'schluss' };

export const oeffneAdresse = (href: string, quelle?: HTMLElement | null) => {
  const ziel = new URL(href, ort.href);
  const slug = ziel.origin === ort.origin ? wissen(ziel.pathname) : undefined;
  if (slug === undefined) return false;
  // „Übersicht“ im Verzeichnis führt an die alte Stelle zurück, „Wissen“ im Kopf fängt oben an.
  const anker = decodeURIComponent(ziel.hash.slice(1));
  gehe({ slug, anker: FRUEHER[anker] ?? (anker || (slug || (quelle && !quelle.closest('header')) ? undefined : 'start')), foto: quelle?.querySelector<HTMLElement>('[data-foto]') });
  return true;
};

export const useKlicks = () => {
  useEffect(() => {
    const beiKlick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const frei = !e.defaultPrevented;
      e.preventDefault();
      if (!frei || e.button !== 0) return;
      const roh = link.getAttribute('href') ?? '';
      const name = (link.getAttribute('aria-label') ?? link.textContent ?? '').trim();
      if (roh.startsWith('tel:')) { hinweis({ text: 'Anrufen geht in der Vorschau nicht. Die Nummer ist 0341 - 261 77 90.' }); return; }
      if (roh.startsWith('mailto:')) { hinweis({ text: 'Eine Mail lässt sich aus der Vorschau nicht schreiben.' }); return; }
      if (oeffneAdresse(link.href, link)) return;
      andereSeite(link.href, name.length < 42 ? name : undefined);
    };
    // Kopf und Suche wechseln über den Verlauf der Website und melden sich mit diesem Ereignis.
    const beiWechsel = () => {
      const ziel = ort.href;
      if (oeffneAdresse(ziel)) return;
      window.__ccVerlauf.replaceState(null, '', pfadJetzt());
      andereSeite(ziel);
    };
    window.addEventListener('click', beiKlick);
    window.addEventListener('auxclick', beiKlick);
    window.addEventListener('carcare:navigate', beiWechsel);
    return () => { window.removeEventListener('click', beiKlick); window.removeEventListener('auxclick', beiKlick); window.removeEventListener('carcare:navigate', beiWechsel); };
  }, []);
};
