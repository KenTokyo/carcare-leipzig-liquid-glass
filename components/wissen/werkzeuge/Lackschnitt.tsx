// Wie tief ist der Kratzer: maßstäblicher Schnitt durch den Lack. Der Regler IST der Lackaufbau, jede Schicht hat dort ihre
// Farbe und ihre echte Dicke.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { artikelVon } from '../../../data/wissen/bereiche';
import { LACKFARBEN, LACKSCHNITT, SCHICHTEN, STUFEN, stufeZu } from '../../../data/wissen/werkzeuge';
import { STANDBILD, standSchon } from '../../../lib/erstaufbau';
import { RUHIG } from '../grund/Auftritt';
import Stapel from '../grund/Stapel';
import { Dunkles, Titelzeile } from './Rahmen';
import { zeichne } from './schnittbild';

const GRENZE = 125;
const START = 27;
/** So breit steht das Bild im ausgelieferten HTML, wie auf einem Telefon: Dort dauert es am längsten, bis die App da ist. */
const STANDBREITE = 313;
const anteil = (t: number) => (t / GRENZE) * 100;

const Lackschnitt = ({ schluessel }: { schluessel: string }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const lauf = useRef<{ stop: () => void } | null>(null);
  const id = `${schluessel}-schnitt`;
  const [stand] = useState(() => standSchon(id));
  const [b, setB] = useState(STANDBILD ? STANDBREITE : 0);
  const [tiefe, setTiefe] = useState(stand ? START : 0);
  const [farbe, setFarbe] = useState<string>(LACKFARBEN[0].wert);
  const [haar, setHaar] = useState(false);
  const imBild = useInView(rahmen, { once: true, amount: 0.5 });
  const fahre = useCallback((ziel: number, von: number, dauer = 0.8) => {
    lauf.current?.stop();
    lauf.current = animate(von, ziel, { duration: dauer, ease: RUHIG, onUpdate: (v) => setTiefe(Math.round(v)) });
  }, []);
  // Vor dem ersten Bild gemessen, sonst stünde dort ein leerer Rahmen.
  useLayoutEffect(() => {
    if (STANDBILD) return;
    const messen = () => setB(rahmen.current!.clientWidth);
    messen();
    const waechter = new ResizeObserver(messen);
    waechter.observe(rahmen.current!);
    return () => { waechter.disconnect(); lauf.current?.stop(); };
  }, []);
  useEffect(() => { if (imBild && !stand) fahre(START, 0, 1.6); }, [imBild, stand, fahre]);

  // Dieselbe Höhe steht in styles/wissen/werkzeuge.css, damit der Platz schon vor der App stimmt.
  const h = b < 430 ? 268 : Math.min(400, Math.max(300, Math.round(b * 0.62)));
  // Das ganze Objekt gemerkt, nicht nur der Text: React setzt sonst bei jedem Zeichnen alle Formen neu ein.
  const bild = useMemo(() => ({ __html: b ? zeichne({ b, h, tiefe, farbe, haar, marke: 'wissen' }) : '' }), [b, h, tiefe, farbe, haar]);
  const stufe = stufeZu(tiefe);

  let von = 0;
  const schichten = SCHICHTEN.map((s) => {
    const bis = s.id === 'blech' ? GRENZE : von + s.dicke;
    const lage = { id: s.id, name: s.name, von, bis, farbe: s.id === 'basislack' ? farbe : s.farbe ?? '#dbe8fb' };
    von = bis;
    return lage;
  });
  const texte = useMemo(() => STUFEN.map((s) => {
    const ziel = s.slug === schluessel ? null : artikelVon(s.slug);
    return {
      id: s.id,
      inhalt: (
        <>
          <h3 className="mt-5 text-[1.6rem] font-bold leading-[1.15] tracking-[-0.025em]">{s.titel}</h3>
          <p className="mt-3 text-[1.08rem] leading-[1.6] text-white/85">{s.text}</p>
          {ziel && <a href={ziel.path} className="wi-verweis mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-white">{ziel.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>}
        </>
      ),
    };
  }), [schluessel]);

  return (
    <Dunkles>
      <Titelzeile hell titel={LACKSCHNITT.titel} text={LACKSCHNITT.text} schluessel={schluessel} />
      <div data-auftritt={id} className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div ref={rahmen} className="wi-schnittrahmen"><svg viewBox={`0 0 ${b || 500} ${h}`} className="wi-schnitt block w-full" role="img" aria-label={`Schnitt durch den Lack, Kratzer ${tiefe} Mikrometer tief: ${stufe.titel}`} dangerouslySetInnerHTML={bild} /></div>
        <div className="flex flex-col lg:justify-center">
          <p data-suche="aus" className="text-[3.6rem] font-bold leading-none tracking-[-0.045em] tabular-nums lg:text-[4.6rem]">{tiefe >= 113 ? <span className="text-[0.55em] tracking-[-0.03em]">über </span> : null}{Math.min(113, tiefe)}<span className="ml-2 text-[0.42em] font-medium tracking-normal text-white/75">µm</span></p>
          <Stapel aktiv={stufe.id} lagen={texte} />
        </div>
      </div>
      <div className="wi-lackregler mt-8 lg:mt-10" style={{ '--stand': `${anteil(tiefe)}%` } as React.CSSProperties}>
        <div className="wi-lackspur" aria-hidden="true">{schichten.map((s) => <span key={s.id} style={{ width: `${anteil(s.bis - s.von)}%`, background: s.farbe }} data-an={tiefe >= s.von} />)}</div>
        <input type="range" min={0} max={GRENZE} value={tiefe} onChange={(e) => { lauf.current?.stop(); setTiefe(Number(e.target.value)); }} aria-label="Tiefe des Kratzers" aria-valuetext={`${tiefe} Mikrometer, ${stufe.titel}`} />
        <div className="wi-lacknamen" data-suche="aus">{schichten.map((s) => <button key={s.id} type="button" style={{ width: `${anteil(s.bis - s.von)}%` }} data-an={stufe.id === s.id} onClick={() => fahre(s.id === 'blech' ? 120 : Math.round((s.von + s.bis) / 2), tiefe)}>{s.name}</button>)}</div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
        <div className="-ml-2 flex" role="radiogroup" aria-label="Farbton">{LACKFARBEN.map((f) => <button key={f.id} type="button" role="radio" aria-checked={farbe === f.wert} aria-label={f.name} onClick={() => setFarbe(f.wert)} className="wi-tupfer" style={{ '--f': f.wert } as React.CSSProperties} />)}</div>
        <button type="button" aria-pressed={haar} onClick={() => setHaar(!haar)} data-suche="aus" className="min-h-11 rounded-full border border-white/35 px-5 text-[0.95rem] font-bold transition-colors hover:border-white aria-pressed:bg-white aria-pressed:text-gray-950">Mit einem Haar vergleichen</button>
        <p className="text-[0.85rem] leading-snug text-white/70 lg:ml-auto lg:max-w-[23rem] lg:text-right">{LACKSCHNITT.quelle}</p>
      </div>
    </Dunkles>
  );
};

export default Lackschnitt;
