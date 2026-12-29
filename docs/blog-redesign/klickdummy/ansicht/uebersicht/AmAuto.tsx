// „Wo sitzt das Problem?“: Das Foto fährt zur gewählten Stelle, daneben steht die Antwort und der Weg zum Artikel.
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Kulisse from '../grund/Kulisse';
import { AUTO, STELLEN, artikelVon } from '../grund/inhalt';
import { useMediaQuery } from '../../../../../hooks/useMediaQuery';

const VERHAELTNIS = 1045 / 1400;

const ZOOM = 1.7;
/** Die Antwort steht immer auf der Seite, auf der die gewählte Stelle nicht liegt. */
const seiteFuer = (x: number) => (x > 50 ? 'links' : 'rechts');
/** Verschiebung, mit der die Stelle neben der Antwort steht, ohne dass ein Rand des Fotos ins Bild kommt. */
const fahrt = (x: number, y: number, breit: boolean) => {
  const mass = breit ? ZOOM : 1.9;
  const zielX = !breit ? 0.5 : seiteFuer(x) === 'links' ? 0.68 : 0.32;
  const zielY = 0.5;
  const klemmen = (v: number) => Math.min(0, Math.max(1 - mass, v));
  return { scale: mass, x: `${klemmen(zielX - (x / 100) * mass) * 100}%`, y: `${klemmen(zielY - (y / 100) * mass) * 100}%` };
};

const AmAuto = () => {
  const [nr, setNr] = useState<number | null>(null);
  const breit = useMediaQuery('(min-width: 1024px)');
  const eng = useMediaQuery('(max-width: 1199px)');
  const punkt = nr === null ? null : STELLEN[nr];
  const artikel = punkt && artikelVon(punkt.slug);
  /** Rechts vom Punkt ist kein Platz: Dort endet das Foto, oder in schmalen Fenstern steht gleich daneben das nächste Schild. */
  const nachLinks = ({ x, y }: { x: number; y: number }) => breit && (x > 85 || (eng && STELLEN.some((n) => n.x > x && n.x - x < 18 && Math.abs(n.y - y) < 7)));
  const weiter = (n: number) => setNr((alt) => ((alt ?? 0) + n + STELLEN.length) % STELLEN.length);

  const antwort = punkt && artikel && (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={punkt.teil} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: RUHIG }}>
        <p className="font-bold text-blue-600">{punkt.teil}</p>
        <h3 className="mt-2 text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-gray-950">{punkt.frage}</h3>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-gray-900">{punkt.antwort}</p>
        <a href={artikel.path} className="wi-verweis mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-blue-600">{artikel.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>
      </motion.div>
    </AnimatePresence>
  );
  const knopf = 'grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-950 transition-colors hover:border-blue-600 hover:text-blue-600';

  return (
    <section id="am-auto" data-stelle="am-auto" aria-labelledby="am-auto-titel" className="wi-buehne pb-14 pt-12 lg:py-[4.8rem]">
      <Auftritt id="auto-kopf" className="pb-8 lg:pb-10">
        <h2 id="am-auto-titel" className="text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 lg:text-[3.1rem]">Wo sitzt das Problem?</h2>
        <p className="mt-3 text-lg text-gray-900">Tippen Sie auf die Stelle. Sie bekommen eine kurze Antwort und den passenden Artikel.</p>
      </Auftritt>
      <div className="wi-bilder">
        <Kulisse src={AUTO.src} art="breit" />
        <Auftritt id="auto-bild">
          <div className="wi-auto relative -mx-6 aspect-[1400/1045] overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:aspect-[16/9]" data-gewaehlt={nr !== null}>
            <motion.div
              className="absolute inset-x-0 top-1/2"
              style={{ aspectRatio: '1400 / 1045', marginTop: `${-VERHAELTNIS * 50}%`, transformOrigin: '0 0' }}
              initial={false}
              animate={punkt ? fahrt(punkt.x, punkt.y, breit) : { scale: 1, x: '0%', y: '0%' }}
              transition={{ duration: 1.05, ease: RUHIG }}
            >
              <img src={AUTO.src} alt={AUTO.alt} className="h-full w-full object-cover" decoding="async" />
              {STELLEN.map((s, i) => (
                <motion.button
                  key={s.teil} type="button" onClick={() => setNr(i)} aria-pressed={nr === i} aria-label={`${s.teil}: ${s.frage}`}
                  className="wi-stelle" data-an={nr === i} data-seite={nachLinks(s) ? 'links' : undefined}
                  style={{ [nachLinks(s) ? 'right' : 'left']: `${nachLinks(s) ? 100 - s.x : s.x}%`, top: `${s.y}%`, '--nr': i } as React.CSSProperties}
                  animate={{ scale: punkt ? 1 / ZOOM : 1 }} transition={{ duration: 1.05, ease: RUHIG }}
                >
                  <i /><span>{s.teil}</span>
                </motion.button>
              ))}
            </motion.div>
            <AnimatePresence initial={false}>
              {breit && punkt && (
                <motion.div key={seiteFuer(punkt.x)} initial={{ opacity: 0, x: seiteFuer(punkt.x) === 'links' ? -44 : 44 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: seiteFuer(punkt.x) === 'links' ? 44 : -44, transition: { duration: 0.22 } }} transition={{ duration: 0.6, delay: 0.12, ease: RUHIG }}
                  className={`absolute bottom-6 flex min-h-[20.5rem] w-[22.5rem] flex-col rounded-[1.4rem] bg-white p-7 ${seiteFuer(punkt.x) === 'links' ? 'left-6' : 'right-6'}`}>
                  {antwort}
                  <div className="mt-auto flex items-center gap-2 pt-6">
                    <button type="button" className={knopf} onClick={() => weiter(-1)} aria-label="Vorige Stelle"><ChevronLeft size={20} /></button>
                    <button type="button" className={knopf} onClick={() => weiter(1)} aria-label="Nächste Stelle"><ChevronRight size={20} /></button>
                    <button type="button" onClick={() => setNr(null)} className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-3 font-bold text-gray-950 hover:text-blue-600"><X size={18} aria-hidden="true" />Ganzes Auto</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {!breit && (
            <>
              <div className="flex flex-wrap gap-2 pt-5" role="group" aria-label="Stelle am Auto wählen">
                {STELLEN.map((s, i) => (
                  <button key={s.teil} type="button" onClick={() => setNr(nr === i ? null : i)} aria-pressed={nr === i} className="min-h-11 rounded-full border border-gray-200 bg-white px-4 text-[0.95rem] font-bold text-gray-950 transition-colors aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white">{s.teil}</button>
                ))}
              </div>
              {punkt && <div className="min-h-[17rem] pt-7">{antwort}</div>}
            </>
          )}
        </Auftritt>
      </div>
    </section>
  );
};

export default AmAuto;
