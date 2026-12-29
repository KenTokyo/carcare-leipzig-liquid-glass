import { ArrowRight } from 'lucide-react';
import GanzwortTitel from '../../GanzwortTitel';
import { lesezeit, type Artikel } from '../../../data/wissen/bereiche';
import Auftritt from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Entwurfsmarke from '../grund/Entwurfsmarke';
import Kulisse from '../grund/Kulisse';
import { useBlick } from '../grund/blick';

/** Das Leerzeichen vorn sieht man nicht. Ohne Gestaltung (Suchmaschine, KI-Leser) klebte die Zahl sonst am Satz davor. */
const Lesezeit = ({ a, className = '' }: { a: Artikel; className?: string }) => <span className={`whitespace-nowrap text-[0.95rem] text-gray-800 ${className}`}>{a.entwurf && <Entwurfsmarke text="Entwurf" />}{' '}{lesezeit(a)} Lesezeit</span>;

const Pfeil = ({ klein = false, className = 'grid' }: { klein?: boolean; className?: string }) => (
  <span aria-hidden="true" className={`wi-pfeil ${className} shrink-0 place-items-center overflow-hidden rounded-full border border-gray-200 bg-white text-blue-600 ${klein ? 'h-11 w-11' : 'h-12 w-12'}`}>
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

// Am Handy steht die Lesezeit unter dem Titel, ab 1280 px vor dem Pfeil. Es ist dasselbe Element: Stünde es für jede Größe
// einmal da, läse ein KI-Leser „2 Min. Lesezeit“ doppelt.
const Zeile = ({ a }: { a: Artikel }) => (
  <Auftritt id={`zeile-${a.slug}`}>
    <a href={a.path} data-artikel={a.slug} className="wi-link wi-zeile group grid grid-cols-[minmax(0,1fr)_6.75rem] items-center gap-x-5 py-6 sm:grid-cols-[13.5rem_minmax(0,1fr)_auto] sm:gap-x-8 sm:py-7 xl:grid-cols-[13.5rem_minmax(0,1fr)_auto_auto]">
      <Bild foto={a.foto} zoom daten={{ 'data-foto': a.slug }} className="col-start-2 row-span-2 row-start-1 aspect-square rounded-2xl sm:col-start-1 sm:row-span-1 sm:row-start-1 sm:aspect-[3/2] sm:rounded-[1.25rem]" />
      <span className="col-start-1 row-start-1 block self-end sm:col-start-2 sm:self-center">
        <GanzwortTitel als="h3" text={a.cardTitle} laufweite={-0.015} className="wi-titel font-bold leading-[1.18] tracking-[-0.015em] text-gray-950 [--titel-max:1.25rem] sm:[--titel-max:1.5rem]" />
        <span className="mt-2 hidden max-w-[34rem] text-base leading-relaxed text-gray-900 sm:block">{a.cardDescription}</span>
      </span>
      <Lesezeit a={a} className="col-start-1 row-start-2 mt-2 self-start sm:hidden xl:col-start-3 xl:row-start-1 xl:-mr-2 xl:mt-0 xl:block xl:self-center" />
      <Pfeil klein className="hidden sm:col-start-3 sm:row-start-1 sm:grid xl:col-start-4" />
    </a>
  </Auftritt>
);

/** Ein großer Artikel, die weiteren als Zeilen. Dahinter liegt durchscheinend das Foto dessen, um den es gerade geht. */
const Reihe = ({ artikel }: { artikel: Artikel[] }) => {
  const [erster, ...weitere] = artikel;
  const { slug, flaeche, hoerer } = useBlick(erster.slug);
  return (
    <div ref={flaeche} className="wi-bilder" {...hoerer}>
      <Kulisse foto={(artikel.find((a) => a.slug === slug) ?? erster).foto} />
      <Leitartikel a={erster} />
      {weitere.length > 0 && <div className="mt-8 lg:mt-10">{weitere.map((a) => <Zeile key={a.slug} a={a} />)}</div>}
    </div>
  );
};

export default Reihe;
