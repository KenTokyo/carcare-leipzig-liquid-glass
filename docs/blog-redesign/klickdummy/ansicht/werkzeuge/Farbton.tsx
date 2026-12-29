// Farbton im Licht: das Blech drehen und sehen, ab wann eine nur nach Farbcode gemischte Reparatur auffällt.
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView } from 'framer-motion';
import { RUHIG } from '../grund/Auftritt';
import { FARBTON } from '../../../vorschau/inhalt/artikelzusatz.mjs';
import { effektlack, type Lackbild } from './effektlack';
import { Dunkles, Titelzeile, Umschalter } from './Rahmen';

type Weg = 'code' | 'gemessen';
const TEXTE = { code: FARBTON.code, gemessen: FARBTON.gemessen } as Record<Weg, [string, string]>;

const Farbton = ({ schluessel }: { schluessel: string }) => {
  const flaeche = useRef<HTMLCanvasElement>(null);
  const bild = useRef<Lackbild | null>(null);
  const stand = useRef({ winkel: 0, gemessen: 0 });
  const lauf = useRef<{ stop: () => void } | null>(null);
  const griff = useRef<{ x: number; winkel: number } | null>(null);
  const [winkel, setWinkel] = useState(0);
  const [weg, setWeg] = useState<Weg>('code');
  const imBild = useInView(flaeche, { once: true, amount: 0.6 });

  const male = useCallback(() => bild.current?.male(stand.current.winkel, stand.current.gemessen), []);
  const drehe = useCallback((w: number) => { stand.current.winkel = Math.min(1, Math.max(0, w)); setWinkel(stand.current.winkel); male(); }, [male]);
  useEffect(() => {
    bild.current = effektlack(flaeche.current!);
    const waechter = new ResizeObserver(male);
    waechter.observe(flaeche.current!);
    return () => { waechter.disconnect(); lauf.current?.stop(); bild.current?.frei(); };
  }, [male]);
  useEffect(() => { if (imBild) lauf.current = animate(0, [0, 0.94, 0.62], { duration: 3, delay: 0.3, times: [0, 0.62, 1], ease: 'easeInOut', onUpdate: drehe }); }, [imBild, drehe]);
  const waehle = (id: string) => {
    setWeg(id as Weg);
    animate(stand.current.gemessen, id === 'gemessen' ? 1 : 0, { duration: 0.8, ease: RUHIG, onUpdate: (g) => { stand.current.gemessen = g; male(); } });
  };
  return (
    <Dunkles>
      <Titelzeile hell titel={FARBTON.titel} text="Effektlack ändert seine Helligkeit mit dem Blickwinkel. Ein Ton, der von vorn stimmt, kann flach betrachtet auffallen. Drehen Sie das Blech." schluessel={schluessel} />
      <div className="relative mt-6 lg:mt-7">
        <canvas
          ref={flaeche} role="img" aria-label="Blaues Karosserieteil mit Fuge in der Mitte: links Originallack, rechts die Reparatur"
          className="wi-effektlack block aspect-[5/4] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:aspect-[2.55/1]"
          onPointerDown={(e) => { lauf.current?.stop(); e.currentTarget.setPointerCapture(e.pointerId); griff.current = { x: e.clientX, winkel: stand.current.winkel }; }}
          onPointerMove={(e) => { if (griff.current) drehe(griff.current.winkel + (e.clientX - griff.current.x) / (e.currentTarget.clientWidth * 0.6)); }}
          onPointerUp={() => { griff.current = null; }} onPointerCancel={() => { griff.current = null; }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[1.05rem] font-bold sm:px-6"><span>Originallack</span><span>Reparatur</span></div>
      <div className="mt-6 grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-14">
        <div>
          <label htmlFor="wi-winkel" className="font-bold">Blickwinkel</label>
          <input id="wi-winkel" type="range" min={0} max={100} value={Math.round(winkel * 100)} onChange={(e) => { lauf.current?.stop(); drehe(Number(e.target.value) / 100); }} aria-valuetext={winkel < 0.2 ? 'von vorn' : winkel > 0.75 ? 'flach von der Seite' : 'schräg'} className="wi-regler" style={{ '--stand': `${winkel * 100}%` } as React.CSSProperties} />
          <div className="flex justify-between text-[0.95rem] text-white/80"><span>von vorn</span><span>flach von der Seite</span></div>
        </div>
        <div className="min-h-[11.5rem] sm:min-h-[9.5rem]">
          <Umschalter hell name="So wurde der Ton ermittelt" werte={[{ id: 'code', name: TEXTE.code[0] }, { id: 'gemessen', name: TEXTE.gemessen[0] }]} wert={weg} setzen={waehle} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={weg} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.24, ease: RUHIG }} className="mt-4 text-[1.08rem] leading-[1.6] text-white/90">{TEXTE[weg][1]}</motion.p>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-4 text-[0.85rem] text-white/70">Vereinfachte Darstellung, kein echter Farbtonvergleich.</p>
    </Dunkles>
  );
};

export default Farbton;
