import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import BereichsPlakette from '../../../../../components/BereichsPlakette';
import GanzwortTitel from '../../../../../components/GanzwortTitel';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Kulisse from '../grund/Kulisse';
import { useBlick } from '../grund/blick';
import { BEREICHE, EINLEITUNG, TITEL, foto, type Artikel, type Bereich } from '../grund/inhalt';
import Nachschlagen from './Nachschlagen';

let ersterAufbau = true;

const Einstieg = () => {
  const neu = ersterAufbau;
  ersterAufbau = false;
  const rein = (verzug: number) => ({
    initial: neu ? { opacity: 0, y: 30 } : (false as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: verzug, ease: RUHIG },
  });
  return (
    <section id="start" data-stelle="start" className="wi-buehne grid gap-9 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:gap-12 lg:pb-[5.4rem] lg:pt-[9.5rem] xl:gap-16 2xl:grid-cols-[minmax(0,1fr)_minmax(0,46%)] 2xl:gap-20">
      <Kulisse src={foto('lackglanz').src} art="start" />
      <div className="order-2 lg:order-none lg:self-center">
        <motion.div {...rein(0.05)}>
          <GanzwortTitel als="h1" text={TITEL} laufweite={-0.03} className="text-balance font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 [--titel-max:2.4rem] md:[--titel-max:3.4rem] xl:[--titel-max:3.6rem]" />
        </motion.div>
        <motion.p {...rein(0.18)} className="mt-6 max-w-[34rem] text-lg lg:mt-7 leading-relaxed text-gray-900 xl:text-[1.2rem]">{EINLEITUNG}</motion.p>
      </div>
      <motion.div
        className="relative -mx-6 aspect-[5/4] max-h-[25rem] w-[calc(100%+3rem)] overflow-hidden rounded-b-[2rem] sm:aspect-[2/1] lg:mx-0 lg:aspect-[4/5] lg:max-h-none lg:w-auto lg:rounded-[2rem] 2xl:aspect-[10/11]"
        initial={neu ? { clipPath: 'inset(100% 0% 0% 0%)' } : false}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.15, delay: 0.1, ease: RUHIG }}
      >
        <motion.span className="block h-full w-full" initial={neu ? { scale: 1.18 } : false} animate={{ scale: 1 }} transition={{ duration: 1.7, delay: 0.1, ease: RUHIG }}>
          <Bild foto={foto('lackglanz')} className="h-full w-full" />
        </motion.span>
      </motion.div>
    </section>
  );
};

const Lesezeit = ({ a }: { a: Artikel }) => <span className="whitespace-nowrap text-[0.95rem] text-gray-800">{a.readTime} Lesezeit</span>;

const Pfeil = ({ klein = false }: { klein?: boolean }) => (
  <span aria-hidden="true" className={`wi-pfeil grid shrink-0 place-items-center overflow-hidden rounded-full border border-gray-200 bg-white text-blue-600 ${klein ? 'h-11 w-11' : 'h-12 w-12'}`}>
    <ArrowRight size={20} strokeWidth={1.9} />
  </span>
);

const Leitartikel = ({ a }: { a: Artikel }) => (
  <Auftritt id={`leit-${a.slug}`}>
    <a href={a.path} data-artikel={a.slug} className="wi-link group grid gap-6 lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)] lg:gap-10">
      <Bild foto={a.foto} zoom daten={{ 'data-foto': a.slug }} className="aspect-[3/2] rounded-[1.75rem]" />
      <span className="flex flex-col lg:py-2">
        <GanzwortTitel als="h3" text={a.cardTitle} laufweite={-0.02} huelle="lg:mt-auto" className="wi-titel font-bold leading-[1.12] tracking-[-0.02em] text-gray-950 [--titel-max:1.7rem] xl:[--titel-max:2.1rem]" />
        <span className="mt-4 block text-[1.05rem] leading-relaxed text-gray-900">{a.cardDescription}</span>
        <span className="mt-7 flex items-center gap-4"><Pfeil /><Lesezeit a={a} /></span>
      </span>
    </a>
  </Auftritt>
);

const Zeile = ({ a }: { a: Artikel }) => (
  <Auftritt id={`zeile-${a.slug}`}>
    <a href={a.path} data-artikel={a.slug} className="wi-link wi-zeile group grid grid-cols-[minmax(0,1fr)_6.75rem] items-center gap-5 py-6 sm:grid-cols-[13.5rem_minmax(0,1fr)_auto] sm:gap-8 sm:py-7">
      <Bild foto={a.foto} zoom daten={{ 'data-foto': a.slug }} className="order-2 aspect-square rounded-2xl sm:order-none sm:aspect-[3/2] sm:rounded-[1.25rem]" />
      <span className="block">
        <GanzwortTitel als="h3" text={a.cardTitle} laufweite={-0.015} className="wi-titel font-bold leading-[1.18] tracking-[-0.015em] text-gray-950 [--titel-max:1.25rem] sm:[--titel-max:1.5rem]" />
        <span className="mt-2 hidden max-w-[34rem] text-base leading-relaxed text-gray-900 sm:block">{a.cardDescription}</span>
        <span className="mt-2 block sm:hidden"><Lesezeit a={a} /></span>
      </span>
      <span className="hidden items-center gap-6 sm:flex"><span className="hidden xl:block"><Lesezeit a={a} /></span><Pfeil klein /></span>
    </a>
  </Auftritt>
);

/** Ein großer Artikel, die weiteren als Zeilen. Dahinter liegt durchscheinend das Foto dessen, um den es gerade geht. */
export const Reihe = ({ artikel }: { artikel: Artikel[] }) => {
  const [erster, ...weitere] = artikel;
  const { slug, flaeche, hoerer } = useBlick(erster.slug);
  return (
    <div ref={flaeche} className="wi-bilder" {...hoerer}>
      <Kulisse src={(artikel.find((a) => a.slug === slug) ?? erster).foto.src} />
      <Leitartikel a={erster} />
      {weitere.length > 0 && <div className="mt-8 lg:mt-10">{weitere.map((a) => <Zeile key={a.slug} a={a} />)}</div>}
    </div>
  );
};

const Kapitel = ({ b }: { b: Bereich }) => (
  <section id={b.id} data-stelle={b.id} aria-labelledby={`${b.id}-titel`} className="wi-buehne pb-14 pt-10 lg:py-[4.2rem]">
    <Auftritt id={`kopf-${b.id}`} className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 lg:pb-10">
      <div>
        <div className="flex items-center gap-4">
          <h2 id={`${b.id}-titel`} className="text-[2.1rem] font-bold leading-none tracking-[-0.03em] text-gray-950 lg:text-[3.1rem]">{b.titel}</h2>
          <BereichsPlakette bereich={b.art} className="mt-1" />
        </div>
        <p className="mt-3 text-lg text-gray-900">{b.worum}</p>
      </div>
      <a href={b.leistung.href} className="wi-verweis inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-600">{b.leistung.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Auftritt>
    <Reihe artikel={b.artikel} />
  </section>
);

const Uebersicht = () => (
  <>
    <Einstieg />
    {BEREICHE.map((b) => <Kapitel key={b.id} b={b} />)}
    <Nachschlagen />
  </>
);

export default Uebersicht;
