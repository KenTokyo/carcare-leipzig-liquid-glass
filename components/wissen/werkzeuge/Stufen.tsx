// Zwei bis drei Zustände zum Umschalten (`werkzeug: { art: 'stufen', … }`): Foto links, Wahl und Text rechts. Beim Wechsel legt
// sich das neue Foto über das alte.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import type { Stufendaten } from '../../../data/wissen/bausteine';
import { foto, handyfassung } from '../../../data/wissen/bilder';
import Auftritt from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Kulisse from '../grund/Kulisse';
import Stapel from '../grund/Stapel';
import { Haken, Kreuz } from '../grund/Zeichen';
import Rad from './Rad';
import { Helles, Titelzeile, Umschalter } from './Rahmen';

const Stufen = ({ schluessel, d }: { schluessel: string; d: Stufendaten }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const [wahl, setWahl] = useState(d.stufen[0].id);
  const nah = useInView(rahmen, { once: true });
  // Die übrigen Fotos liegen bereit, sobald man hier ist. Sonst schiene beim ersten Umschalten eine leere Fläche durch.
  useEffect(() => {
    if (!nah) return;
    const telefon = window.matchMedia('(max-width: 767px)').matches;
    d.stufen.slice(1).forEach((s) => { const f = foto(s.foto); new Image().src = telefon ? handyfassung(f) : f.src; });
  }, [nah, d]);
  const jetzt = foto(d.stufen.find((s) => s.id === wahl)!.foto);
  const texte = d.stufen.map((s) => ({
    id: s.id,
    inhalt: (
      <div className="lg:pt-8">
        <h3 className="text-[1.6rem] font-bold leading-[1.15] tracking-[-0.025em] text-gray-950">{s.titel}</h3>
        <p className="mt-3 text-[1.08rem] leading-[1.6] text-gray-900">{s.text}</p>
        <ul className="mt-3">
          {[...s.punkte, ...(s.verboten ?? [])].map((p, i) => {
            const Zeichen = i < s.punkte.length ? Haken : Kreuz;
            return <li key={p} className="flex gap-3 border-t border-gray-200 py-3.5 text-[1.08rem] leading-[1.5] text-gray-950 first:border-0"><Zeichen key={String(s.id === wahl)} className={`mt-0.5 h-5 w-5 ${i < s.punkte.length ? 'text-blue-600' : 'text-gray-950'}`} verzug={0.1 + i * 0.1} />{p}</li>;
          })}
        </ul>
      </div>
    ),
  }));
  return (
    <Helles>
      <Titelzeile titel={d.titel} text={d.text} schluessel={schluessel} />
      <div className="wi-bilder mt-7 lg:mt-12">
        <Kulisse foto={jetzt} />
        <Auftritt id={`${schluessel}-stufen`} className="grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
          {/* Die Wahl steht am Handy über dem Foto, damit beides zugleich im Bild ist. */}
          <div className="lg:col-start-2 lg:row-start-1 lg:pt-4" data-suche="aus">
            <Umschalter gleich name={d.wahl} werte={d.stufen.map((s) => ({ id: s.id, name: s.knopf }))} wert={wahl} setzen={setWahl} />
          </div>
          <div ref={rahmen} data-stufenbild={wahl} className="relative -mx-6 aspect-[3/2] overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[31rem]">
            {/* Das alte Foto bleibt darunter stehen, bis das neue ganz da ist, sonst schiene kurz der weiße Grund durch. */}
            {d.zeichnung === 'rad' ? <div className="absolute inset-0"><Rad stufe={wahl} /></div> : <AnimatePresence initial={false}>
              <motion.div key={jetzt.src} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.6 } }} exit={{ opacity: 0.99, transition: { duration: 0.6 } }} className="absolute inset-0"><Bild foto={jetzt} className="h-full w-full" /></motion.div>
            </AnimatePresence>}
          </div>
          <div className="lg:col-start-2 lg:row-start-2"><Stapel aktiv={wahl} lagen={texte} /></div>
        </Auftritt>
      </div>
      {d.hinweis && <p className="mt-6 max-w-[46rem] text-[0.95rem] leading-relaxed text-gray-700">{d.hinweis}</p>}
    </Helles>
  );
};

export default Stufen;
