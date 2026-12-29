// Verbindung zum Rahmen: Liste aller Ansichten, Sprung dorthin und Rückmeldung, wo man gerade ist.
import { useEffect, useRef, useState } from 'react';
import { ARTIKEL, BEREICHE, NACHSCHLAGEN, WERKZEUGNAME } from './inhalt';
import { gehe, useLage } from './wege';
import { useStelle } from './stelle';

interface Station { id: string; gruppe: string; name: string; geraet?: 'handy'; oeffnen: (sofort: boolean) => void }

const klick = (auswahl: string) => () => { const el = document.querySelector<HTMLElement>(auswahl); el?.focus({ preventScroll: true }); el?.click(); };
/** Erst die Ansicht, dann die Bedienung: Der Weg dorthin gleitet oder springt, danach folgt der Tipp. */
const danach = (ziel: Parameters<typeof gehe>[0], tat: () => void) => (sofort: boolean) => { gehe({ ...ziel, sofort }); window.setTimeout(tat, sofort ? 120 : 900); };

const uebersicht = (id: string, name: string): Station => ({ id, gruppe: 'Übersicht', name, oeffnen: (sofort) => gehe({ slug: null, anker: id, sofort }) });

export const STATIONEN: Station[] = [
  uebersicht('start', 'Einstieg'),
  ...BEREICHE.map((b) => uebersicht(b.id, b.titel)),
  ...NACHSCHLAGEN.map((n) => uebersicht(n.id, n.titel)),
  uebersicht('schluss', 'Anfrage'),
  uebersicht('fuss', 'Fußzeile'),
  ...ARTIKEL.map((a) => ({ id: a.slug, gruppe: 'Artikel', name: a.cardTitle, oeffnen: (sofort: boolean) => gehe({ slug: a.slug, sofort }) })),
  ...ARTIKEL.map((a) => ({ id: `probe/${a.slug}`, gruppe: 'Zum Ausprobieren', name: WERKZEUGNAME[a.werkzeug], oeffnen: (sofort: boolean) => gehe({ slug: a.slug, anker: 'werkzeug', sofort }) })),
  { id: 'bedienung/suche', gruppe: 'Bedienung', name: 'Suche', oeffnen: danach({ slug: null, anker: 'start' }, klick('header button[aria-label*="uche"]')) },
  { id: 'bedienung/anfrage', gruppe: 'Bedienung', name: 'Termin anfragen', oeffnen: danach({ slug: 'lackaufbereitung' }, klick('[data-kopfknopf]')) },
  { id: 'bedienung/inhalt', gruppe: 'Bedienung', name: 'Inhalt am Handy', geraet: 'handy', oeffnen: danach({ slug: 'lackaufbereitung' }, klick('[data-ortszeile] button')) },
  { id: 'bedienung/weiter', gruppe: 'Bedienung', name: 'Weiterlesen', oeffnen: (sofort) => gehe({ slug: 'innenaufbereitung', anker: 'weiter', sofort }) },
];

const melde = (was: object) => { if (window.parent !== window) window.parent.postMessage({ cc: 1, ...was }, '*'); };
/** Offene Fenster, Menüs und Blätter hören alle auf Escape. */
const schliesseOffenes = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

export const useRahmen = () => {
  const { slug } = useLage();
  const [unten, setUnten] = useState(false);
  const stelle = useStelle(slug ?? 'uebersicht', (s) => setUnten(s.id === 'schluss' && s.anteil >= 1));
  // Eine Ansicht aus „Bedienung“ gilt, bis jemand selbst etwas tut. Sonst zeigte die Leiste statt „Suche“ die Seite dahinter.
  const fest = useRef(false);
  const hier = useRef('start');
  useEffect(() => {
    const beiNachricht = (e: MessageEvent) => {
      const station = e.data?.cc === 1 && STATIONEN.find((s) => s.id === e.data.gehe);
      if (!station) return;
      schliesseOffenes();
      fest.current = station.gruppe === 'Bedienung';
      if (fest.current) melde({ bei: station.id });
      window.setTimeout(() => station.oeffnen(Boolean(e.data.sofort)), 40);
    };
    const selbst = (e: Event) => {
      if (!e.isTrusted) return;
      if (e.type === 'pointerdown') melde({ beruehrt: true });
      if (fest.current) { fest.current = false; melde({ bei: hier.current }); }
    };
    const arten = ['pointerdown', 'wheel', 'keydown'];
    window.addEventListener('message', beiNachricht);
    arten.forEach((a) => window.addEventListener(a, selbst, { passive: true }));
    melde({ liste: STATIONEN.map(({ id, gruppe, name, geraet }) => ({ id, gruppe, name, geraet })) });
    return () => { window.removeEventListener('message', beiNachricht); arten.forEach((a) => window.removeEventListener(a, selbst)); };
  }, []);
  useEffect(() => {
    if (!stelle) return;
    hier.current = slug ? (stelle === 'werkzeug' ? `probe/${slug}` : slug) : unten && stelle === 'schluss' ? 'fuss' : stelle;
    if (!fest.current) melde({ bei: hier.current });
  }, [slug, stelle, unten]);
};
