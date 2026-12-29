// Fachwörter als Schriftbild: alle Begriffe in einem Block, die Erklärung steht daneben, am Handy im Blatt von unten.
import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Blatt from '../grund/Blatt';
import { WOERTER, artikelVon, type Wort } from '../grund/inhalt';
import { useMediaQuery } from '../../../../../hooks/useMediaQuery';

const Erklaerung = ({ w, beiWeg }: { w: Wort; beiWeg?: () => void }) => {
  const artikel = artikelVon(w.slug ?? null);
  return (
    <>
      <h3 className="text-[1.7rem] font-bold leading-[1.1] tracking-[-0.025em] text-gray-950 lg:text-[2rem]">{w.wort}</h3>
      <p className="mt-4 text-[1.1rem] leading-relaxed text-gray-700">{w.text}</p>
      {artikel && <a href={artikel.path} onClick={beiWeg} className="wi-verweis mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-blue-600">{artikel.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>}
    </>
  );
};

const Fachwoerter = () => {
  const [nr, setNr] = useState(0);
  const [blatt, setBlatt] = useState(false);
  const breit = useMediaQuery('(min-width: 1024px)');
  const zu = useCallback(() => setBlatt(false), []);
  const w = WOERTER[nr];
  return (
    <section id="fachwoerter" data-stelle="fachwoerter" aria-labelledby="fachwoerter-titel" className="pt-12 lg:pt-[4.2rem]">
      <Auftritt id="wort-kopf" className="pb-8 lg:pb-12">
        <h2 id="fachwoerter-titel" className="text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 lg:text-[3.1rem]">Fachwörter von&nbsp;A&nbsp;bis&nbsp;Z</h2>
        <p className="mt-3 text-lg text-gray-700">Begriffe aus Karosserie, Lack und Aufbereitung, in ein bis zwei Sätzen erklärt.</p>
      </Auftritt>
      <Auftritt id="wort-feld" className="lg:grid lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] lg:gap-10">
        <ul className="flex flex-wrap gap-x-5 lg:gap-x-7 lg:gap-y-1.5" aria-label="Fachwörter">
          {WOERTER.map((x, i) => (
            <li key={x.wort}>
              <button type="button" onClick={() => { setNr(i); if (!breit) setBlatt(true); }} aria-pressed={breit ? nr === i : undefined} className="wi-wort">{x.wort}</button>
            </li>
          ))}
        </ul>
        {breit && (
          <div className="relative border-l border-gray-200 pl-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={w.wort} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.26, ease: RUHIG }}><Erklaerung w={w} /></motion.div>
            </AnimatePresence>
          </div>
        )}
      </Auftritt>
      {!breit && <Blatt offen={blatt} schliessen={zu} name="Fachwort"><div className="pt-3"><Erklaerung w={w} beiWeg={zu} /></div></Blatt>}
    </section>
  );
};

export default Fachwoerter;
