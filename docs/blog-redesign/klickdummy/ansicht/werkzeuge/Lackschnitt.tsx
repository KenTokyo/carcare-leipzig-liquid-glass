// Wie tief ist der Kratzer: maßstäblicher Schnitt durch den Lack. Der Regler IST der Lackaufbau, jede Schicht hat dort ihre
// Farbe und ihre echte Dicke. Gezeichnet wird mit der Funktion aus dem Entwurf (vorschau/skript/lackschnitt.js).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FARBEN, SCHICHTEN, stufeZu, zeichne } from '../../../vorschau/skript/lackschnitt.js';
import { RUHIG } from '../grund/Auftritt';
import { artikelVon } from '../grund/inhalt';
import { Dunkles, Titelzeile } from './Rahmen';

const GRENZE = 125;
const START = 27;
const anteil = (t: number) => (t / GRENZE) * 100;

const Lackschnitt = ({ schluessel }: { schluessel: string }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const lauf = useRef<{ stop: () => void } | null>(null);
  const [b, setB] = useState(0);
  const [tiefe, setTiefe] = useState(0);
  const [farbe, setFarbe] = useState<string>(FARBEN[0].wert);
  const [haar, setHaar] = useState(false);
  const imBild = useInView(rahmen, { once: true, amount: 0.5 });
  const fahre = useCallback((ziel: number, von: number, dauer = 0.8) => {
    lauf.current?.stop();
    lauf.current = animate(von, ziel, { duration: dauer, ease: RUHIG, onUpdate: (v) => setTiefe(Math.round(v)) });
  }, []);
  useEffect(() => {
    const waechter = new ResizeObserver(([e]) => setB(Math.round(e.contentRect.width)));
    waechter.observe(rahmen.current!);
    return () => { waechter.disconnect(); lauf.current?.stop(); };
  }, []);
  useEffect(() => { if (imBild) fahre(START, 0, 1.6); }, [imBild, fahre]);

  const h = b < 430 ? 268 : Math.min(400, Math.max(300, Math.round(b * 0.62)));
  const bild = useMemo(() => (b ? zeichne({ b, h, tiefe, farbe, haar, marke: 'wissen' }) : ''), [b, h, tiefe, farbe, haar]);
  const stufe = stufeZu(tiefe);
  const ziel = artikelVon(stufe.ziel.replace('artikel-', ''));

  let von = 0;
  const schichten = SCHICHTEN.map((s) => {
    const bis = s.id === 'blech' ? GRENZE : von + s.dicke;
    const lage = { id: s.id, name: s.name, von, bis, farbe: s.id === 'basislack' ? farbe : s.farbe ?? '#dbe8fb' };
    von = bis;
    return lage;
  });

  return (
    <Dunkles>
      <Titelzeile hell titel="Wie tief ist der Kratzer?" text="Ziehen Sie den Regler durch den Lack. Der Schnitt zeigt im Maßstab, welche Schicht getroffen ist und was dann hilft." schluessel={schluessel} />
      <div className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div ref={rahmen}><svg viewBox={`0 0 ${b || 500} ${h}`} style={{ height: h }} className="wi-schnitt block w-full" role="img" aria-label={`Schnitt durch den Lack, Kratzer ${tiefe} Mikrometer tief: ${stufe.titel}`} dangerouslySetInnerHTML={{ __html: bild }} /></div>
        <div className="flex min-h-[15.5rem] flex-col lg:min-h-0 lg:justify-center">
          <p className="text-[3.6rem] font-bold leading-none tracking-[-0.045em] tabular-nums lg:text-[4.6rem]">{tiefe >= 113 ? <span className="text-[0.55em] tracking-[-0.03em]">über </span> : null}{Math.min(113, tiefe)}<span className="ml-2 text-[0.42em] font-medium tracking-normal text-white/75">µm</span></p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={stufe.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24, ease: RUHIG }}>
              <h3 className="mt-5 text-[1.6rem] font-bold leading-[1.15] tracking-[-0.025em]">{stufe.titel}</h3>
              <p className="mt-3 text-[1.08rem] leading-[1.6] text-white/85">{stufe.text}</p>
              {ziel && ziel.slug !== schluessel && <a href={ziel.path} className="wi-verweis mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-white">{ziel.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="wi-lackregler mt-8 lg:mt-10" style={{ '--stand': `${anteil(tiefe)}%` } as React.CSSProperties}>
        <div className="wi-lackspur" aria-hidden="true">{schichten.map((s) => <span key={s.id} style={{ width: `${anteil(s.bis - s.von)}%`, background: s.farbe }} data-an={tiefe >= s.von} />)}</div>
        <input type="range" min={0} max={GRENZE} value={tiefe} onChange={(e) => { lauf.current?.stop(); setTiefe(Number(e.target.value)); }} aria-label="Tiefe des Kratzers" aria-valuetext={`${tiefe} Mikrometer, ${stufe.titel}`} />
        <div className="wi-lacknamen">{schichten.map((s) => <button key={s.id} type="button" style={{ width: `${anteil(s.bis - s.von)}%` }} data-an={stufe.id === s.id} onClick={() => fahre(s.id === 'blech' ? 120 : Math.round((s.von + s.bis) / 2), tiefe)}>{s.name}</button>)}</div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
        <div className="-ml-2 flex" role="radiogroup" aria-label="Farbton">{FARBEN.map((f) => <button key={f.id} type="button" role="radio" aria-checked={farbe === f.wert} aria-label={f.name} onClick={() => setFarbe(f.wert)} className="wi-tupfer" style={{ '--f': f.wert } as React.CSSProperties} />)}</div>
        <button type="button" aria-pressed={haar} onClick={() => setHaar(!haar)} className="min-h-11 rounded-full border border-white/35 px-5 text-[0.95rem] font-bold transition-colors hover:border-white aria-pressed:bg-white aria-pressed:text-gray-950">Mit einem Haar vergleichen</button>
        <p className="text-[0.85rem] leading-snug text-white/70 lg:ml-auto lg:max-w-[23rem] lg:text-right">Schichtdicken nach dem Merkblatt der Deutschen Kommission für Lack und Karosserieinstandsetzung, 2025. Blech gekürzt.</p>
      </div>
    </Dunkles>
  );
};

export default Lackschnitt;
