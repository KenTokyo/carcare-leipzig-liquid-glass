// Reparieren oder auszahlen: zwei Beträge einstellen, beide Wege nebeneinander sehen. Gerechnet wird wie in der Teilkasko
// üblich (Quellen im Artikel): Die Reparatur zahlt die Versicherung mit Mehrwertsteuer, die Auszahlung kommt ohne, von beidem
// geht die Selbstbeteiligung ab.
import { useState } from 'react';
import type { Rechnungsdaten } from '../../../data/wissen/bausteine';
import Auftritt from '../grund/Auftritt';
import { Dunkles, Titelzeile, Umschalter } from './Rahmen';

const STEUER = 0.19;
const [VON, BIS, ANFANG] = [500, 8000, 3000];
const ANTEILE = [0, 150, 300, 500];
const euro = (n: number) => `${Math.round(n).toLocaleString('de-DE')}\u00a0€`;

const Weg = ({ titel, satz, betrag, teile, punkte }: { titel: string; satz: string; betrag: number; teile: { name: string; wert: number; art: string }[]; punkte: string[] }) => {
  const ganz = teile.reduce((n, t) => n + t.wert, 0);
  return (
    <div>
      <h3 className="text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em]">{titel}</h3>
      <p className="mt-4 text-[1.05rem] text-white/80">{satz}</p>
      <p className="text-[2.7rem] font-bold leading-[1.15] tracking-[-0.035em] tabular-nums lg:text-[3.1rem]">{euro(betrag)}</p>
      <div className="mt-4 flex h-3 gap-[3px] overflow-hidden rounded-full" aria-hidden="true">{teile.map((t) => <span key={t.name} data-teil={t.art} className="wi-teil" style={{ width: `${(t.wert / ganz) * 100}%` }} />)}</div>
      <dl className="mt-4">
        {teile.map((t) => <div key={t.name} className="flex items-baseline justify-between gap-6 py-1.5 text-[1.02rem]"><dt className="flex items-baseline gap-2.5 text-white/90"><i data-teil={t.art} className="wi-teilpunkt" />{t.name}</dt>{' '}<dd className="whitespace-nowrap font-bold tabular-nums">{euro(t.wert)}</dd></div>)}
      </dl>
      <ul className="mt-4 border-t border-white/20 pt-2">{punkte.map((p) => <li key={p} className="py-2 text-[1.05rem] leading-[1.5] text-white/90">{p}</li>)}</ul>
    </div>
  );
};

const Rechnung = ({ schluessel, d }: { schluessel: string; d: Rechnungsdaten }) => {
  const [netto, setNetto] = useState(ANFANG);
  const [anteil, setAnteil] = useState(150);
  const steuer = netto * STEUER;
  return (
    <Dunkles>
      <Titelzeile hell titel={d.titel} text={d.text} schluessel={schluessel} />
      <Auftritt id={`${schluessel}-rechnung`}>
        <div className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <label htmlFor="wi-schaden" className="flex items-baseline justify-between gap-4 font-bold"><span>Geschätzter Schaden ohne Steuer</span>{' '}<span className="whitespace-nowrap text-[1.35rem] tabular-nums">{euro(netto)}</span></label>
            <input id="wi-schaden" type="range" min={VON} max={BIS} step={100} value={netto} onChange={(e) => setNetto(Number(e.target.value))} aria-valuetext={euro(netto)} className="wi-regler" style={{ '--stand': `${((netto - VON) / (BIS - VON)) * 100}%` } as React.CSSProperties} />
          </div>
          <div>
            <p className="mb-3 font-bold">Selbstbeteiligung im Vertrag</p>
            <Umschalter hell gleich name="Selbstbeteiligung im Vertrag" werte={ANTEILE.map((a) => ({ id: String(a), name: euro(a) }))} wert={String(anteil)} setzen={(w) => setAnteil(Number(w))} />
          </div>
        </div>
        <div className="mt-9 grid gap-12 border-t border-white/20 pt-8 lg:mt-10 lg:grid-cols-2 lg:gap-14 lg:pt-10" aria-live="polite">
          <Weg titel="Reparieren lassen" satz="Sie zahlen" betrag={anteil} punkte={d.reparieren} teile={[{ name: 'Zahlt die Versicherung', wert: netto + steuer - anteil, art: 'voll' }, { name: 'Ihre Selbstbeteiligung', wert: anteil, art: 'selbst' }]} />
          <Weg titel="Auszahlen lassen" satz="Sie erhalten" betrag={netto - anteil} punkte={d.auszahlen} teile={[{ name: 'Zahlt die Versicherung', wert: netto - anteil, art: 'voll' }, { name: 'Ihre Selbstbeteiligung', wert: anteil, art: 'selbst' }, { name: 'Mehrwertsteuer, nicht ausgezahlt', wert: steuer, art: 'leer' }]} />
        </div>
      </Auftritt>
      <p className="mt-8 text-[0.95rem] leading-relaxed text-white/80">{d.hinweis}</p>
    </Dunkles>
  );
};

export default Rechnung;
