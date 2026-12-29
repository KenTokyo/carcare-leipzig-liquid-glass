// „Wo sitzt das Problem?“: Das Foto fährt zur gewählten Stelle, daneben steht die Antwort und der Weg zum Artikel.
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { artikelVon } from '../../../data/wissen/bereiche';
import { AUTO, STELLEN, type Punkt } from '../../../data/wissen/uebersicht';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import { Aufnahme } from '../grund/Bild';
import Kulisse from '../grund/Kulisse';
import Stapel from '../grund/Stapel';

const VERHAELTNIS = AUTO.hoehe / AUTO.breite;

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

const Antwort = ({ s }: { s: Punkt }) => {
  const artikel = artikelVon(s.slug);
  return (
    <>
      <p className="font-bold text-blue-600">{s.teil}</p>
      <h3 className="mt-2 text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-gray-950">{s.frage}</h3>
      <p className="mt-3 text-[1.05rem] leading-relaxed text-gray-900">{s.antwort}</p>
      {artikel && <a href={artikel.path} className="wi-verweis mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-blue-600">{artikel.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>}
    </>
  );
};
/** Rechts vom Punkt ist kein Platz: Dort endet das Foto, oder in schmalen Fenstern steht gleich daneben das nächste Schild. */
const linksDavon = ({ x, y }: Punkt) => (x > 85 ? 'rand' : STELLEN.some((n) => n.x > x && n.x - x < 18 && Math.abs(n.y - y) < 7) ? 'eng' : undefined);
const ANTWORTEN = STELLEN.map((s) => ({ id: s.teil, inhalt: <Antwort s={s} /> }));

const AmAuto = () => {
  const [nr, setNr] = useState<number | null>(null);
  // Was auf der Antwortkarte steht und ob sie da ist. Wechselt sie die Seite, geht sie erst weg und kommt drüben wieder.
  const [karte, setKarte] = useState({ nr: 0, da: false });
  // Die Ringe um die Punkte atmen erst, wenn das Auto zu sehen ist, und jedes Mal wieder (styles/wissen/teile.css).
  const flaeche = useRef<HTMLDivElement>(null);
  const zuSehen = useInView(flaeche, { amount: 0.35 });
  const breit = useMediaQuery('(min-width: 1024px)');
  useEffect(() => {
    if (nr === null) { setKarte((k) => ({ ...k, da: false })); return; }
    const zeigen = () => setKarte({ nr, da: true });
    if (!karte.da || !breit || seiteFuer(STELLEN[karte.nr].x) === seiteFuer(STELLEN[nr].x)) { zeigen(); return; }
    setKarte((k) => ({ ...k, da: false }));
    const uhr = window.setTimeout(zeigen, 180);
    return () => window.clearTimeout(uhr);
    // Nur die Wahl löst aus, nicht die Karte selbst.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nr]);

  const punkt = nr === null ? null : STELLEN[nr];
  /** Mit der Tastatur geht es am Punkt weiter, denn die Karte mit dem Knopf verschwindet. */
  const ganzesAuto = (e: MouseEvent) => {
    if (!e.detail) flaeche.current?.querySelector<HTMLElement>('.wi-stelle[data-an=true]')?.focus({ preventScroll: true });
    setNr(null);
  };
  const weiter = (n: number) => setNr((alt) => ((alt ?? 0) + n + STELLEN.length) % STELLEN.length);
  const knopf = 'grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-gray-950 transition-colors hover:border-blue-600 hover:text-blue-600';

  return (
    <section id="am-auto" data-stelle="am-auto" aria-labelledby="am-auto-titel" className="wi-ziel wi-buehne pb-14 pt-[var(--oben)] [--oben:3rem] lg:pb-[4.8rem] lg:[--oben:4.8rem]">
      <Auftritt id="auto-kopf" className="pb-8 lg:pb-10">
        <h2 id="am-auto-titel" className="text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 lg:text-[3.1rem]">Wo sitzt das Problem?</h2>
        <p className="mt-3 text-lg text-gray-900">Tippen Sie auf die Stelle. Sie bekommen eine kurze Antwort und den passenden Artikel.</p>
      </Auftritt>
      <div className="wi-bilder">
        <Kulisse foto={AUTO} art="breit" />
        <Auftritt id="auto-bild" className="relative">
          <div ref={flaeche} className="wi-auto relative -mx-6 aspect-[1400/1045] overflow-hidden overflow-clip sm:mx-0 sm:rounded-[1.75rem] lg:aspect-[16/9]" data-gewaehlt={nr !== null} data-atmet={zuSehen && nr === null}>
            <motion.div
              className="absolute inset-x-0 top-1/2"
              style={{ aspectRatio: `${AUTO.breite} / ${AUTO.hoehe}`, marginTop: `${-VERHAELTNIS * 50}%`, transformOrigin: '0 0' }}
              initial={false}
              animate={punkt ? fahrt(punkt.x, punkt.y, breit) : { scale: 1, x: '0%', y: '0%' }}
              transition={{ duration: 1.05, ease: RUHIG }}
            >
              <Aufnahme foto={AUTO} className="h-full w-full object-cover" />
              {STELLEN.map((s, i) => (
                <motion.button
                  key={s.teil} type="button" onClick={() => setNr(i)} aria-pressed={nr === i} aria-label={`${s.teil}: ${s.frage}`}
                  className="wi-stelle" data-an={nr === i} data-links={linksDavon(s)} inert={nr !== null && nr !== i}
                  style={{ '--stelle': s.x, top: `${s.y}%`, '--nr': i } as React.CSSProperties}
                  animate={{ scale: punkt ? 1 / ZOOM : 1 }} transition={{ duration: 1.05, ease: RUHIG }}
                >
                  <i /><span>{s.teil}</span>
                </motion.button>
              ))}
            </motion.div>
          </div>
          <div className="flex flex-wrap gap-2 pt-5 lg:hidden" role="group" aria-label="Stelle am Auto wählen" data-suche="aus">
            {STELLEN.map((s, i) => (
              <button key={s.teil} type="button" onClick={() => setNr(nr === i ? null : i)} aria-pressed={nr === i} className="min-h-11 rounded-full border border-gray-200 bg-white px-4 text-[0.95rem] font-bold text-gray-950 transition-colors aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:text-white">{s.teil}</button>
            ))}
          </div>
          <div className="wi-antwort" data-da={karte.da} data-seite={seiteFuer(STELLEN[karte.nr].x)} inert={!karte.da}>
            <Stapel aktiv={STELLEN[karte.nr].teil} lagen={ANTWORTEN} />
            <div className="mt-auto hidden items-center gap-2 pt-6 lg:flex">
              <button type="button" className={knopf} onClick={() => weiter(-1)} aria-label="Vorige Stelle"><ChevronLeft size={20} /></button>
              <button type="button" className={knopf} onClick={() => weiter(1)} aria-label="Nächste Stelle"><ChevronRight size={20} /></button>
              <button type="button" onClick={ganzesAuto} className="ml-auto inline-flex h-11 items-center gap-2 rounded-full px-3 font-bold text-gray-950 hover:text-blue-600"><X size={18} aria-hidden="true" />Ganzes Auto</button>
            </div>
          </div>
        </Auftritt>
      </div>
    </section>
  );
};

export default AmAuto;
