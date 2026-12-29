import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import BereichsPlakette from '../../BereichsPlakette';
import GanzwortTitel from '../../GanzwortTitel';
import { bereichVon, datum, lesezeit, type Artikel } from '../../../data/wissen/bereiche';
import { standSchon } from '../../../lib/erstaufbau';
import { RUHIG } from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Entwurfsmarke from '../grund/Entwurfsmarke';
import Kulisse from '../grund/Kulisse';

/** `section`, nicht `header`: Die Suche der Website liest nur Abschnitte, und hier steht die kürzeste Antwort des Artikels. */
const Kopf = ({ a }: { a: Artikel }) => {
  const b = bereichVon(a.bereich);
  const rein = (verzug: number) => ({ initial: standSchon() ? (false as const) : { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.75, delay: verzug, ease: RUHIG } });
  return (
    <section id="kopf" data-stelle="kopf" className="wi-buehne flex flex-col pt-[9.75rem] md:pt-[11.5rem] lg:pt-[9.5rem]">
      <Kulisse foto={a.foto} art="kopf" />
      <nav aria-label="Ort" className="hidden items-center gap-2 text-[1.02rem] font-bold lg:flex">
        <a href="/wissen" className="wi-verweis py-1 text-gray-900">Wissen</a>{' '}
        <ChevronRight size={17} aria-hidden="true" className="text-gray-600" />
        <a href={`/wissen#${b.id}`} className="wi-verweis py-1 text-blue-600">{b.titel}</a>{' '}
        <BereichsPlakette bereich={b.art} className="ml-2" />
      </nav>
      <motion.div {...rein(0.04)} className="order-2 pt-8 lg:order-none lg:pt-6">
        <GanzwortTitel als="h1" text={a.title} laufweite={-0.032} className="max-w-[54rem] text-balance font-bold leading-[1.04] tracking-[-0.032em] text-gray-950 [--titel-max:2.35rem] md:[--titel-max:3.3rem] xl:[--titel-max:3.75rem]" />
      </motion.div>
      <motion.div {...rein(0.12)} className="order-3 grid gap-7 pt-6 lg:order-none lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pt-8">
        <p className="max-w-[41rem] text-[1.2rem] leading-[1.55] text-gray-950 lg:text-[1.3rem]">{a.introAnswer}</p>
        <div className="lg:pb-1.5 lg:text-right">
          <a href="/kontakt#contact-termin" data-kopfknopf="" className="cc-gradient-button inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-[0.98rem] font-bold text-white">Termin anfragen<ArrowRight size={18} aria-hidden="true" /></a>{' '}
          <a href={a.leistung.href} className="wi-verweis mt-2 flex min-h-11 items-center gap-1.5 font-bold text-blue-600 lg:justify-end">{a.leistung.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </motion.div>
      <Bild foto={a.foto} eilig daten={{ 'data-kopffoto': '' }} className="order-1 aspect-[16/9] rounded-[1.5rem] sm:aspect-[2/1] lg:order-none lg:mt-12 lg:rounded-[2rem]" />
      <p className="order-4 flex flex-wrap gap-x-6 gap-y-1 pb-14 pt-7 text-[0.98rem] text-gray-800 lg:order-none lg:pb-24 lg:pt-5">{a.entwurf && <Entwurfsmarke text="Entwurf, fachlich noch nicht freigegeben" />}<span>Stand {datum(a.stand)}</span>{' '}<span>{lesezeit(a)} Lesezeit</span></p>
    </section>
  );
};

export default Kopf;
