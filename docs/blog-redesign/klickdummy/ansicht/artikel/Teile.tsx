// Bausteine der Artikelseite: Abschnitt mit Titel links und Inhalt rechts, Listen an feinen Linien. Keine Kacheln.
import type { ReactNode } from 'react';
import Auftritt from '../grund/Auftritt';
import Kulisse from '../grund/Kulisse';
import { Haken, Kreuz } from '../grund/Zeichen';

export const Abschnitt = ({ id, titel, schluessel, children, breit = false, foto }: { id: string; titel: string; schluessel: string; children: ReactNode; breit?: boolean; foto?: string }) => (
  <section id={id} data-stelle={id} aria-labelledby={`${id}-titel`} className={`border-t border-gray-200 py-14 lg:py-20 ${foto ? 'wi-buehne' : ''} ${breit ? '' : 'lg:grid lg:grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-16'}`}>
    <Auftritt id={`${schluessel}-${id}-titel`} className={breit ? 'pb-8 lg:pb-12' : 'pb-7 lg:pb-0'}>
      <h2 id={`${id}-titel`} className="text-balance text-[1.85rem] font-bold leading-[1.1] tracking-[-0.028em] text-gray-950 lg:text-[2.1rem]">{titel}</h2>
    </Auftritt>
    <div className="wi-bilder min-w-0">{foto && <Kulisse src={foto} />}{children}</div>
  </section>
);

/** Aus „vor dem Verkauf, damit …“ wird ein eigener Satz mit großem Anfang. Der Wortlaut bleibt der des Artikels. */
export const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const Liste = ({ punkte, art, schluessel }: { punkte: string[]; art?: 'haken' | 'kreuz'; schluessel: string }) => (
  <ul className="wi-liste">
    {punkte.map((p, i) => (
      <li key={p}>
        <Auftritt id={`${schluessel}-${i}`} hub={16} verzug={Math.min(i, 4) * 0.05} className="flex gap-4 py-[1.15rem] text-[1.125rem] leading-[1.5] text-gray-950">
          {art === 'haken' && <Haken className="mt-[0.15rem] h-6 w-6 text-blue-600" verzug={0.25} />}{art === 'kreuz' && <Kreuz className="mt-[0.15rem] h-6 w-6 text-gray-950" verzug={0.25} />}<span>{gross(p)}</span>
        </Auftritt>
      </li>
    ))}
  </ul>
);
