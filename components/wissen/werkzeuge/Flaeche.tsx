// Spot-Repair oder ganzes Bauteil: ein echtes Foto in Grau, nur der neu lackierte Teil trägt Farbe. Umschalten lässt die
// Farbe von der Schadstelle bis an die Kanten der Tür laufen und wieder zurück.
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { foto } from '../../../data/wissen/bilder';
import { FLAECHE, type Flaechenart } from '../../../data/wissen/werkzeuge';
import { STANDBILD, standSchon } from '../../../lib/erstaufbau';
import Auftritt from '../grund/Auftritt';
import { Aufnahme } from '../grund/Bild';
import Kulisse from '../grund/Kulisse';
import Stapel from '../grund/Stapel';
import { Haken } from '../grund/Zeichen';
import { Helles, Titelzeile, Umschalter } from './Rahmen';

const FOTO = foto('schaum');
const { breite: B, hoehe: H } = FOTO;
// Umriss der lackierten Türfläche, an der Aufnahme (2000 × 1500) abgenommen.
const TUER = [[389, 607], [443, 706], [474, 757], [509, 815], [543, 871], [566, 921], [592, 927], [622, 948], [652, 985], [677, 1031], [693, 1077], [703, 1127], [709, 1177], [709, 1211], [729, 1204], [742, 1178], [777, 1140], [815, 1106], [871, 1062], [940, 1018], [1002, 971], [1040, 927], [1048, 897], [1049, 877], [1045, 840], [1045, 790], [1049, 740], [1045, 665], [1037, 609], [1024, 568], [1002, 527], [977, 496], [957, 481], [902, 496], [821, 519], [740, 537], [640, 559], [540, 579], [465, 593]];
const umriss = `polygon(${TUER.map(([x, y]) => `${((x / B) * 100).toFixed(2)}% ${((y / H) * 100).toFixed(2)}%`).join(',')})`;
const STELLE = [735, 790];
// Ausschnitt der Aufnahme, der im Rahmen steht.
const AUSSCHNITT = { x: 190, y: 430, b: 900, h: 800 };
const lage: React.CSSProperties = { position: 'absolute', width: `${(B / AUSSCHNITT.b) * 100}%`, height: `${(H / AUSSCHNITT.h) * 100}%`, left: `${(-AUSSCHNITT.x / AUSSCHNITT.b) * 100}%`, top: `${(-AUSSCHNITT.y / AUSSCHNITT.h) * 100}%`, maxWidth: 'none' };

const Flaeche = ({ schluessel }: { schluessel: string }) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState<Flaechenart>('spot');
  const [beruehrt, setBeruehrt] = useState(false);
  const id = `${schluessel}-flaeche`;
  const [stand] = useState(() => standSchon(id));
  const imBild = useInView(rahmen, { once: true, amount: 0.6 });
  // Einmal von selbst zeigen, was der Schalter tut.
  useEffect(() => {
    if (!imBild || beruehrt || STANDBILD) return;
    const hin = window.setTimeout(() => setArt('ganz'), 1000);
    const her = window.setTimeout(() => setArt('spot'), 3300);
    return () => { window.clearTimeout(hin); window.clearTimeout(her); };
  }, [imBild, beruehrt]);
  // Der Schlüssel am Haken wechselt mit der Wahl: So zeichnet er sich bei jedem Umschalten neu.
  const texte = FLAECHE.arten.map((s) => ({
    id: s.id,
    inhalt: (
      <div className="lg:pt-8">
        <h3 className="text-[1.6rem] font-bold leading-[1.15] tracking-[-0.025em] text-gray-950">{s.titel}</h3>
        <ul className="mt-4">
          {s.punkte.map((p, i) => <li key={p} className="flex gap-3 border-t border-gray-200 py-3.5 text-[1.08rem] leading-[1.5] text-gray-950 first:border-0"><Haken key={String(s.id === art)} className="mt-0.5 h-5 w-5 text-blue-600" verzug={0.1 + i * 0.1} />{p}</li>)}
        </ul>
      </div>
    ),
  }));
  return (
    <Helles>
      <Titelzeile titel={FLAECHE.titel} text={FLAECHE.text} schluessel={schluessel} />
      <div className="wi-bilder mt-7 lg:mt-12">
        <Kulisse foto={FOTO} art="grau" />
        <Auftritt id={id} className="grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
          {/* Der Schalter steht am Handy über dem Foto, damit beides zugleich im Bild ist. */}
          <div className="lg:col-start-2 lg:row-start-1 lg:pt-4" data-suche="aus">
            <Umschalter name="Art der Reparatur" werte={FLAECHE.arten.map((a) => ({ id: a.id, name: a.knopf }))} wert={art} setzen={(wahl) => { setBeruehrt(true); setArt(wahl as Flaechenart); }} />
          </div>
          <div ref={rahmen} className="wi-flaeche relative -mx-6 aspect-[9/8] overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:col-start-1 lg:row-span-2 lg:row-start-1" data-art={imBild || stand ? art : 'aus'} role="img" aria-label={art === 'spot' ? 'Graue Fahrzeugtür, nur eine kleine runde Stelle ist farbig' : 'Graue Aufnahme, die ganze Fahrzeugtür ist farbig'}>
            <Aufnahme foto={FOTO} style={lage} className="wi-flaeche-grau" />
            <div style={{ ...lage, clipPath: umriss }}>
              <Aufnahme foto={FOTO} className="wi-flaeche-farbe" style={{ '--sx': `${(STELLE[0] / B) * 100}%`, '--sy': `${(STELLE[1] / H) * 100}%` } as React.CSSProperties} />
            </div>
            <span className="wi-etikett left-5 !opacity-100"><i className="mr-2 inline-block h-3 w-3 rounded-full bg-[#e08a1e] align-[-1px]" />neu lackiert</span>
          </div>
          <div className="lg:col-start-2 lg:row-start-2"><Stapel aktiv={art} lagen={texte} /></div>
        </Auftritt>
      </div>
    </Helles>
  );
};

export default Flaeche;
