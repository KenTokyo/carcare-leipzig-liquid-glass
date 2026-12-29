// Spot-Repair oder ganzes Bauteil: ein echtes Foto in Grau, nur der neu lackierte Teil trägt Farbe. Umschalten lässt die
// Farbe von der Schadstelle bis an die Kanten der Tür laufen und wieder zurück.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Kulisse from '../grund/Kulisse';
import { Haken } from '../grund/Zeichen';
import { FLAECHE } from '../../../vorschau/inhalt/artikelzusatz.mjs';
import { Helles, Titelzeile, Umschalter } from './Rahmen';

const FOTO = '/assets/kacheln/aufbereitung-aktiv-leipzig-carcare.webp';
const B = 2000, H = 1500;
// Umriss der lackierten Türfläche, an der Aufnahme (2000 × 1500) abgenommen.
const TUER = [[389, 607], [443, 706], [474, 757], [509, 815], [543, 871], [566, 921], [592, 927], [622, 948], [652, 985], [677, 1031], [693, 1077], [703, 1127], [709, 1177], [709, 1211], [729, 1204], [742, 1178], [777, 1140], [815, 1106], [871, 1062], [940, 1018], [1002, 971], [1040, 927], [1048, 897], [1049, 877], [1045, 840], [1045, 790], [1049, 740], [1045, 665], [1037, 609], [1024, 568], [1002, 527], [977, 496], [957, 481], [902, 496], [821, 519], [740, 537], [640, 559], [540, 579], [465, 593]];
const umriss = `polygon(${TUER.map(([x, y]) => `${((x / B) * 100).toFixed(2)}% ${((y / H) * 100).toFixed(2)}%`).join(',')})`;
const STELLE = [735, 790];
// Ausschnitt der Aufnahme, der im Rahmen steht.
const AUSSCHNITT = { x: 190, y: 430, b: 900, h: 800 };
const lage: React.CSSProperties = { position: 'absolute', width: `${(B / AUSSCHNITT.b) * 100}%`, height: `${(H / AUSSCHNITT.h) * 100}%`, left: `${(-AUSSCHNITT.x / AUSSCHNITT.b) * 100}%`, top: `${(-AUSSCHNITT.y / AUSSCHNITT.h) * 100}%`, maxWidth: 'none' };

type Art = 'spot' | 'ganz';
const SEITEN = { spot: FLAECHE.spot, ganz: FLAECHE.ganz } as Record<Art, { knopf: string; titel: string; punkte: string[] }>;

const Flaeche = ({ schluessel }: { schluessel: string }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState<Art>('spot');
  const [beruehrt, setBeruehrt] = useState(false);
  const imBild = useInView(rahmen, { once: true, amount: 0.6 });
  // Einmal von selbst zeigen, was der Schalter tut.
  useEffect(() => {
    if (!imBild || beruehrt) return;
    const hin = window.setTimeout(() => setArt('ganz'), 1000);
    const her = window.setTimeout(() => setArt('spot'), 3300);
    return () => { window.clearTimeout(hin); window.clearTimeout(her); };
  }, [imBild, beruehrt]);
  const s = SEITEN[art];
  return (
    <Helles>
      <Titelzeile titel={FLAECHE.titel} text={FLAECHE.text} schluessel={schluessel} />
      <div className="wi-bilder mt-7 lg:mt-12">
        <Kulisse src={FOTO} art="grau" />
        <Auftritt id={`${schluessel}-flaeche`} className="grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
          {/* Der Schalter steht am Handy über dem Foto, damit beides zugleich im Bild ist. */}
          <div className="lg:col-start-2 lg:row-start-1 lg:pt-4">
            <Umschalter name="Art der Reparatur" werte={[{ id: 'spot', name: FLAECHE.spot.knopf }, { id: 'ganz', name: FLAECHE.ganz.knopf }]} wert={art} setzen={(id) => { setBeruehrt(true); setArt(id as Art); }} />
          </div>
          <div ref={rahmen} className="wi-flaeche relative -mx-6 aspect-[9/8] overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:col-start-1 lg:row-span-2 lg:row-start-1" data-art={imBild ? art : 'aus'} role="img" aria-label={art === 'spot' ? 'Graue Fahrzeugtür, nur eine kleine runde Stelle ist farbig' : 'Graue Aufnahme, die ganze Fahrzeugtür ist farbig'}>
            <img src={FOTO} alt="" style={lage} className="wi-flaeche-grau" />
            <div style={{ ...lage, clipPath: umriss }}>
              <img src={FOTO} alt="" className="wi-flaeche-farbe" style={{ '--sx': `${(STELLE[0] / B) * 100}%`, '--sy': `${(STELLE[1] / H) * 100}%` } as React.CSSProperties} />
            </div>
            <span className="wi-etikett left-5 !opacity-100"><i className="mr-2 inline-block h-3 w-3 rounded-full bg-[#e08a1e] align-[-1px]" />neu lackiert</span>
          </div>
          <div className="lg:col-start-2 lg:row-start-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={art} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: RUHIG }} className="min-h-[17rem] lg:pt-8">
                <h3 className="text-[1.6rem] font-bold leading-[1.15] tracking-[-0.025em] text-gray-950">{s.titel}</h3>
                <ul className="mt-4">
                  {s.punkte.map((p, i) => <li key={p} className="flex gap-3 border-t border-gray-200 py-3.5 text-[1.08rem] leading-[1.5] text-gray-950 first:border-0"><Haken className="mt-0.5 h-5 w-5 text-blue-600" verzug={0.1 + i * 0.1} />{p}</li>)}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Auftritt>
      </div>
    </Helles>
  );
};

export default Flaeche;
