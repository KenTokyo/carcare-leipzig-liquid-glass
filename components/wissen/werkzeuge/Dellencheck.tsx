// Vier Fragen, eine nach der anderen. Links verändert sich das Blech unter der Lichtleiste mit jeder Antwort; bei guten
// Voraussetzungen wird die Delle am Ende in Schritten herausgedrückt.
import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { ArrowRight, ChevronLeft, RotateCcw } from 'lucide-react';
import { artikelVon } from '../../../data/wissen/bereiche';
import { DELLENCHECK, type Dellenergebnis, type Dellenfrage } from '../../../data/wissen/werkzeuge';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import Stapel from '../grund/Stapel';
import { Haken, Kreuz } from '../grund/Zeichen';
import { Helles, Titelzeile } from './Rahmen';
import { zeichneBlech, type Blech } from './lichtlinien';

const { fragen: FRAGEN, ergebnis: ERGEBNIS } = DELLENCHECK;
type Antworten = Partial<Record<Dellenfrage, boolean>>;
const URZUSTAND: Blech = { tiefe: 1, radius: 0.24, kante: 0, riss: 0 };

const zustand = (a: Antworten): Blech => ({
  tiefe: a.form === false ? 1.5 : 1, radius: a.form === false ? 0.32 : 0.24, kante: a.lage === false ? 1 : 0, riss: a.lack === false ? 1 : 0,
});

const Lichtleiste = ({ antworten, gut }: { antworten: Antworten; gut: boolean }) => {
  const flaeche = useRef<HTMLCanvasElement>(null);
  const jetzt = useRef<Blech>({ ...URZUSTAND });
  const male = () => {
    const el = flaeche.current;
    if (!el) return;
    const mass = Math.min(2, window.devicePixelRatio || 1);
    const b = el.clientWidth, h = el.clientHeight;
    if (el.width !== Math.round(b * mass) || el.height !== Math.round(h * mass)) { el.width = Math.round(b * mass); el.height = Math.round(h * mass); }
    const c = el.getContext('2d')!;
    c.setTransform(mass, 0, 0, mass, 0, 0);
    zeichneBlech(c, b, h, jetzt.current);
  };
  useEffect(() => {
    const waechter = new ResizeObserver(male);
    waechter.observe(flaeche.current!);
    return () => waechter.disconnect();
  }, []);
  useEffect(() => {
    const von = { ...jetzt.current };
    const nach = zustand(antworten);
    const mische = (p: number) => { (Object.keys(nach) as (keyof Blech)[]).forEach((k) => { jetzt.current[k] = von[k] + (nach[k] - von[k]) * p; }); male(); };
    const lauf = animate(0, 1, { duration: 0.7, ease: RUHIG, onUpdate: mische });
    // Gedrückt wird in kleinen Schritten von innen, nicht in einem Zug.
    const drueckt = gut ? animate(1, [1, 0.74, 0.74, 0.46, 0.46, 0.2, 0.2, 0], { duration: 3.1, delay: 0.95, times: [0, 0.13, 0.25, 0.4, 0.53, 0.68, 0.8, 1], ease: 'easeInOut', onUpdate: (t) => { jetzt.current.tiefe = nach.tiefe * t; male(); } }) : null;
    return () => { lauf.stop(); drueckt?.stop(); };
  }, [antworten, gut]);
  return <canvas ref={flaeche} role="img" aria-label="Lichtstreifen auf dem Blech, an der Delle verbogen" className="block h-full w-full" />;
};

const FRAGENLAGEN = FRAGEN.map((f, i) => ({
  id: f.id,
  inhalt: (
    <>
      <p className="font-bold text-blue-600" data-suche="aus">Frage {i + 1} von {FRAGEN.length}</p>
      <h3 className="mt-3 text-balance text-[1.45rem] font-bold leading-[1.2] tracking-[-0.025em] text-gray-950 sm:text-[1.6rem] lg:text-[1.95rem]">{f.frage}</h3>
    </>
  ),
}));
const ERGEBNISLAGEN = ERGEBNIS.map((e) => {
  const weg = e.id === 'lack' ? artikelVon('spot-repair') : null;
  return {
    id: e.id,
    inhalt: (
      <>
        <h3 className="text-[1.8rem] font-bold leading-[1.15] tracking-[-0.025em] text-gray-950 lg:text-[2.1rem]">{e.titel}</h3>
        <p className="mt-4 text-[1.15rem] leading-[1.6] text-gray-700">{e.text}</p>
        {weg && <a href={weg.path} className="wi-verweis mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-blue-600">{weg.cardTitle}<ArrowRight size={18} aria-hidden="true" /></a>}
      </>
    ),
  };
});

const Dellencheck = ({ schluessel }: { schluessel: string }) => {
  const [antworten, setAntworten] = useState<Antworten>({});
  const [nr, setNr] = useState(0);
  const fertig = nr >= FRAGEN.length;
  const art: Dellenergebnis = antworten.lack === false ? 'lack' : Object.values(antworten).every(Boolean) ? 'gut' : 'grenze';
  // Das Ergebnis bleibt stehen, während es nach „Noch einmal“ ausblendet, statt vorher auf ein anderes umzuspringen.
  const [gezeigt, setGezeigt] = useState<Dellenergebnis>('gut');
  if (fertig && gezeigt !== art) setGezeigt(art);
  const ergebnis = useRef<HTMLDivElement>(null);
  const jaKnopf = useRef<HTMLButtonElement>(null);
  const antworte = (ja: boolean) => { setAntworten((alt) => ({ ...alt, [FRAGEN[nr].id]: ja })); setNr(nr + 1); };
  const zurueck = () => { const n = nr - 1; setNr(n); setAntworten((alt) => Object.fromEntries(FRAGEN.slice(0, n).map((f) => [f.id, alt[f.id]]))); };
  const neu = () => { setAntworten({}); setNr(0); window.setTimeout(() => jaKnopf.current?.focus({ preventScroll: true }), 0); };
  // Der Knopf, der gerade gedrückt wurde, verschwindet mit der letzten Antwort. Tastatur und Vorlesehilfe gehen zum Ergebnis.
  useEffect(() => { if (fertig) ergebnis.current?.focus({ preventScroll: true }); }, [fertig]);
  const knopf = 'flex min-h-16 flex-1 items-center justify-center gap-3 rounded-full border-2 border-gray-200 bg-white px-6 text-[1.2rem] font-bold text-gray-950 transition-colors duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white';
  return (
    <Helles>
      <Titelzeile titel={DELLENCHECK.titel} text={DELLENCHECK.text} schluessel={schluessel} />
      <Auftritt id={`${schluessel}-check`} className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14">
        <div className="relative -mx-6 aspect-[16/11] overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:aspect-auto lg:min-h-[27rem]">
          <div className="absolute inset-0"><Lichtleiste antworten={antworten} gut={fertig && art === 'gut'} /></div>
        </div>
        <div className="flex flex-col sm:min-h-[23rem] lg:min-h-[27rem] lg:py-3">
          <div className="flex gap-2" role="img" aria-label={fertig ? 'Alle vier Fragen beantwortet' : `Frage ${nr + 1} von ${FRAGEN.length}`}>
            {FRAGEN.map((f, i) => <span key={f.id} className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200"><span className="block h-full origin-left bg-blue-600 transition-transform duration-500" style={{ transform: `scaleX(${i < nr ? 1 : 0})` }} /></span>)}
          </div>
          <p className="sr-only" aria-live="polite" data-suche="aus">{fertig || !nr ? '' : FRAGEN[nr].frage}</p>
          <Stapel
            quer aktiv={fertig ? 'ergebnis' : 'frage'} className="flex-1 pt-7"
            lagen={[
              {
                id: 'frage',
                inhalt: (
                  <div className="flex h-full flex-col">
                    <Stapel quer aktiv={FRAGEN[Math.min(nr, FRAGEN.length - 1)].id} lagen={FRAGENLAGEN} />
                    <div className="mt-auto flex gap-3 pt-5 sm:pt-8" data-suche="aus">
                      <button ref={jaKnopf} type="button" onClick={() => antworte(true)} className={knopf}><Haken className="h-6 w-6" />Ja</button>
                      <button type="button" onClick={() => antworte(false)} className={knopf}><Kreuz className="h-6 w-6" />Nein</button>
                    </div>
                    <button type="button" onClick={zurueck} disabled={!nr} data-suche="aus" className="mt-3 inline-flex min-h-11 items-center gap-1 self-start font-bold text-gray-700 transition-opacity hover:text-blue-600 disabled:pointer-events-none disabled:opacity-0"><ChevronLeft size={18} aria-hidden="true" />Vorige Frage</button>
                  </div>
                ),
              },
              {
                id: 'ergebnis',
                inhalt: (
                  <div ref={ergebnis} tabIndex={-1} className="flex h-full flex-col outline-none">
                    <Stapel aktiv={gezeigt} lagen={ERGEBNISLAGEN} />
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8" data-suche="aus">
                      <a href="/kontakt#contact-termin" className="cc-gradient-button inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-bold text-white">Delle zeigen<ArrowRight size={18} aria-hidden="true" /></a>
                      <button type="button" onClick={neu} className="inline-flex min-h-11 items-center gap-2 font-bold text-gray-950 hover:text-blue-600"><RotateCcw size={17} aria-hidden="true" />Noch einmal</button>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Auftritt>
    </Helles>
  );
};

export default Dellencheck;
