// Ja-Nein-Fragen, eine nach der anderen, am Ende eine Einordnung. Links steht ein Bild, das auf die Antworten reagieren darf.
// Genutzt vom Dellencheck und von der Kurzprüfung.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ChevronLeft, RotateCcw } from 'lucide-react';
import type { Ergebnis, Frage } from '../../../data/wissen/bausteine';
import Auftritt from '../grund/Auftritt';
import Stapel from '../grund/Stapel';
import { Haken, Kreuz } from '../grund/Zeichen';
import { Helles, Titelzeile } from './Rahmen';

export type Antworten = Partial<Record<string, boolean>>;
/** Was das Bild links wissen muss: die Antworten, die offene Frage (am Ende keine) und ob alles gut aussieht. */
export interface Fragenstand { antworten: Antworten; frage: string | null; gut: boolean }
interface Angaben {
  schluessel: string;
  titel: string;
  text: string;
  fragen: Frage[];
  ergebnisse: (Ergebnis & { weg?: { name: string; href: string } | null })[];
  /** Nennt die `id` des Ergebnisses. `gut` = alles bejaht. */
  auswerten: (a: Antworten) => string;
  knopf: string;
  /** Rahmen des Bildes am Handy, dort steht es über den Fragen. */
  rahmen?: string;
  bild: (stand: Fragenstand) => ReactNode;
}
const ZAHLWORT = ['', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];

const Fragenlauf = ({ schluessel, titel, text, fragen, ergebnisse, auswerten, knopf: anfrage, rahmen = 'aspect-[16/11]', bild }: Angaben) => {
  const [antworten, setAntworten] = useState<Antworten>({});
  const [nr, setNr] = useState(0);
  const fertig = nr >= fragen.length;
  const art = auswerten(antworten);
  // Das Ergebnis bleibt stehen, während es nach „Noch einmal“ ausblendet, statt vorher auf ein anderes umzuspringen.
  const [gezeigt, setGezeigt] = useState('gut');
  if (fertig && gezeigt !== art) setGezeigt(art);
  const ergebnis = useRef<HTMLDivElement>(null);
  const jaKnopf = useRef<HTMLButtonElement>(null);
  const antworte = (ja: boolean) => { setAntworten((alt) => ({ ...alt, [fragen[nr].id]: ja })); setNr(nr + 1); };
  const zurueck = () => { const n = nr - 1; setNr(n); setAntworten((alt) => Object.fromEntries(fragen.slice(0, n).map((f) => [f.id, alt[f.id]]))); };
  const neu = () => { setAntworten({}); setNr(0); window.setTimeout(() => jaKnopf.current?.focus({ preventScroll: true }), 0); };
  // Der Knopf, der gerade gedrückt wurde, verschwindet mit der letzten Antwort. Tastatur und Vorlesehilfe gehen zum Ergebnis.
  useEffect(() => { if (fertig) ergebnis.current?.focus({ preventScroll: true }); }, [fertig]);
  const knopf = 'flex min-h-16 flex-1 items-center justify-center gap-3 rounded-full border-2 border-gray-200 bg-white px-6 text-[1.2rem] font-bold text-gray-950 transition-colors duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white';
  const fragenlagen = fragen.map((f, i) => ({
    id: f.id,
    inhalt: (
      <>
        <p className="font-bold text-blue-600" data-suche="aus">Frage {i + 1} von {fragen.length}</p>
        <h3 className="mt-3 text-balance text-[1.45rem] font-bold leading-[1.2] tracking-[-0.025em] text-gray-950 sm:text-[1.6rem] lg:text-[1.95rem]">{f.frage}</h3>
        {f.hilfe && <p className="mt-3 text-[1.05rem] leading-[1.55] text-gray-700">{f.hilfe}</p>}
      </>
    ),
  }));
  const ergebnislagen = ergebnisse.map((e) => ({
    id: e.id,
    inhalt: (
      <>
        <h3 className="text-[1.8rem] font-bold leading-[1.15] tracking-[-0.025em] text-gray-950 lg:text-[2.1rem]">{e.titel}</h3>
        <p className="mt-4 text-[1.15rem] leading-[1.6] text-gray-700">{e.text}</p>
        {e.weg && <a href={e.weg.href} className="wi-verweis mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-blue-600">{e.weg.name}<ArrowRight size={18} aria-hidden="true" /></a>}
      </>
    ),
  }));
  return (
    <Helles>
      <Titelzeile titel={titel} text={text} schluessel={schluessel} />
      <Auftritt id={`${schluessel}-check`} className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14">
        <div className={`relative -mx-6 overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:aspect-auto lg:min-h-[27rem] ${rahmen}`}>
          <div className="absolute inset-0">{bild({ antworten, frage: fertig ? null : fragen[nr].id, gut: fertig && art === 'gut' })}</div>
        </div>
        <div className="flex flex-col sm:min-h-[23rem] lg:min-h-[27rem] lg:py-3">
          <div className="flex gap-2" role="img" aria-label={fertig ? `Alle ${ZAHLWORT[fragen.length]} Fragen beantwortet` : `Frage ${nr + 1} von ${fragen.length}`}>
            {fragen.map((f, i) => <span key={f.id} className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200"><span className="block h-full origin-left bg-blue-600 transition-transform duration-500" style={{ transform: `scaleX(${i < nr ? 1 : 0})` }} /></span>)}
          </div>
          <p className="sr-only" aria-live="polite" data-suche="aus">{fertig || !nr ? '' : fragen[nr].frage}</p>
          <Stapel
            quer aktiv={fertig ? 'ergebnis' : 'frage'} className="flex-1 pt-7"
            lagen={[
              {
                id: 'frage',
                inhalt: (
                  <div className="flex h-full flex-col">
                    <Stapel quer aktiv={fragen[Math.min(nr, fragen.length - 1)].id} lagen={fragenlagen} />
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
                    <Stapel aktiv={gezeigt} lagen={ergebnislagen} />
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8" data-suche="aus">
                      <a href="/kontakt#contact-termin" className="cc-gradient-button inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-bold text-white">{anfrage}<ArrowRight size={18} aria-hidden="true" /></a>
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

export default Fragenlauf;
