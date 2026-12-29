// Vorher und nachher: eine Aufnahme aus dem Betrieb, zwei Hälften übereinander. Beim ersten Sehen fährt die Linie einmal.
import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { ChevronsLeftRight } from 'lucide-react';
import Auftritt from '../grund/Auftritt';
import Kulisse from '../grund/Kulisse';
import { VORHER } from '../../../vorschau/inhalt/artikelzusatz.mjs';
import { VORHER_NACHHER } from '../../../vorschau/inhalt/bilder.mjs';
import { Helles, Titelzeile } from './Rahmen';

const PFAD = VORHER_NACHHER.quelle.replace(/^public/, '');
const DAHINTER = PFAD.replace('vorher-nachher', 'vorher');
// Beide Hälften liegen in derselben Datei: 996 px, 8 px Trennung, 996 px.
const Haelfte = ({ rechts = false }: { rechts?: boolean }) => (
  <img src={PFAD} alt={rechts ? VORHER_NACHHER.nachher.alt : VORHER_NACHHER.vorher.alt} draggable={false} className="absolute top-1/2 h-auto max-w-none -translate-y-1/2 select-none" style={{ width: `${(2000 / 996) * 100}%`, left: rechts ? `${-(1004 / 996) * 100}%` : 0 }} />
);

const Vorher = ({ schluessel }: { schluessel: string }) => {
  const flaeche = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);
  const [angefasst, setAngefasst] = useState(false);
  const imBild = useInView(flaeche, { once: true, amount: 0.55 });
  useEffect(() => {
    if (!imBild || angefasst) return;
    const lauf = animate(50, [50, 78, 24, 50], { duration: 2.6, delay: 0.35, times: [0, 0.34, 0.74, 1], ease: 'easeInOut', onUpdate: setX });
    return () => lauf.stop();
  }, [imBild, angefasst]);

  const lege = (clientX: number) => {
    const r = flaeche.current!.getBoundingClientRect();
    setX(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <Helles>
      <Titelzeile titel={VORHER.titel} text={VORHER.text} schluessel={schluessel} />
      <div className="wi-bilder mt-9 lg:mt-12">
        <Kulisse src={DAHINTER} art="breit" />
        <Auftritt id={`${schluessel}-vorher`}>
          <div
            ref={flaeche} className="wi-regelbild relative -mx-6 aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden sm:mx-0 sm:aspect-[16/10] sm:rounded-[1.75rem]"
            onPointerDown={(e) => { setAngefasst(true); e.currentTarget.setPointerCapture(e.pointerId); lege(e.clientX); }}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) lege(e.clientX); }}
          >
            <Haelfte rechts />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}><Haelfte /></div>
            <span className="wi-etikett left-5" style={{ opacity: x < 16 ? 0 : 1 }}>Vorher</span>
            <span className="wi-etikett right-5" style={{ opacity: x > 84 ? 0 : 1 }}>Nachher</span>
            <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${x}%` }}>
              <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-blue-600 shadow-[0_8px_30px_rgb(8_11_16/0.35)]"><ChevronsLeftRight size={24} aria-hidden="true" /></span>
            </div>
            <input type="range" min={0} max={100} value={Math.round(x)} onChange={(e) => { setAngefasst(true); setX(Number(e.target.value)); }} aria-label="Trennlinie zwischen vorher und nachher" className="pointer-events-none absolute inset-x-0 bottom-0 h-11 w-full opacity-0" />
          </div>
        </Auftritt>
      </div>
    </Helles>
  );
};

export default Vorher;
