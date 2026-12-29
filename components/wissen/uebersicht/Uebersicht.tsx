import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BereichsPlakette from '../../BereichsPlakette';
import FaqListe from '../../FaqListe';
import GanzwortTitel from '../../GanzwortTitel';
import { faqsByRoute } from '../../../data/faqs';
import { BEREICHE, type Bereich } from '../../../data/wissen/bereiche';
import { foto } from '../../../data/wissen/bilder';
import { EINLEITUNG, FRAGEN, TITEL } from '../../../data/wissen/uebersicht';
import { standSchon } from '../../../lib/erstaufbau';
import Betrieb from '../Betrieb';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Kulisse from '../grund/Kulisse';
import AmAuto from './AmAuto';
import Fachwoerter from './Fachwoerter';
import Reihe from './Reihe';

let ersterAufbau = true;

const Einstieg = () => {
  const neu = ersterAufbau && !standSchon();
  ersterAufbau = false;
  const rein = (verzug: number) => ({
    initial: neu ? { opacity: 0, y: 30 } : (false as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: verzug, ease: RUHIG },
  });
  return (
    <section id="start" data-stelle="start" className="wi-buehne grid gap-9 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:gap-12 lg:pb-[5.4rem] lg:pt-[9.5rem] xl:gap-16 2xl:grid-cols-[minmax(0,1fr)_minmax(0,46%)] 2xl:gap-20">
      <Kulisse foto={foto('lackglanz')} art="start" />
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
          <Bild foto={foto('lackglanz')} eilig className="h-full w-full" />
        </motion.span>
      </motion.div>
    </section>
  );
};

const Kapitel = ({ b }: { b: Bereich }) => (
  <section id={b.id} data-stelle={b.id} aria-labelledby={`${b.id}-titel`} className="wi-ziel wi-buehne pb-14 pt-[var(--oben)] [--oben:2.5rem] lg:pb-[4.2rem] lg:[--oben:4.2rem]">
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

const Fragen = () => (
  <section id="haeufige-fragen" data-stelle="haeufige-fragen" aria-labelledby="haeufige-fragen-titel" className="wi-ziel pb-14 pt-[var(--oben)] [--oben:4rem] lg:pb-20 lg:[--oben:7rem]">
    <Auftritt id="fragen-kopf" className="pb-8 lg:pb-10">
      <h2 id="haeufige-fragen-titel" className="text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 lg:text-[3.1rem]">{FRAGEN.titel}</h2>
      <p className="mt-3 text-lg text-gray-700">{FRAGEN.text}</p>
    </Auftritt>
    <FaqListe faqs={faqsByRoute['/wissen']} idPraefix="wissen" />
  </section>
);

const Uebersicht = () => (
  <>
    <Einstieg />
    {BEREICHE.map((b) => <Kapitel key={b.id} b={b} />)}
    <AmAuto />
    <Fachwoerter />
    <Fragen />
    <Betrieb schluessel="uebersicht" leistung={{ name: 'Alle Leistungen', href: '/leistungen' }} />
  </>
);

export default Uebersicht;
