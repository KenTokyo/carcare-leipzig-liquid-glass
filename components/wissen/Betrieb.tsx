import { ArrowUpRight } from 'lucide-react';
import { VERANTWORTLICH, type Leistung } from '../../data/wissen/artikel';
import { BETRIEB } from '../../data/wissen/uebersicht';
import { Abschnitt } from './artikel/Teile';
import Auftritt from './grund/Auftritt';

/** Wer hinter den Texten steht. Steht am Ende der Übersicht und jedes Artikels, bewusst nicht im Verzeichnis. */
const Betrieb = ({ leistung, schluessel }: { leistung: Leistung; schluessel: string }) => (
  <Abschnitt id="betrieb" titel={BETRIEB.titel} unterzeile={BETRIEB.frage} schluessel={schluessel} imVerzeichnis={false}>
    <Auftritt id={`${schluessel}-betrieb`} className="space-y-5 text-[1.125rem] leading-[1.7] text-gray-700">
      {BETRIEB.absaetze.map((p) => <p key={p}>{p}</p>)}
      <p className="text-[0.98rem]">Redaktionell verantwortlich: {VERANTWORTLICH}</p>
      <p className="flex flex-wrap gap-x-8">
        {[{ name: 'Über uns', href: '/ueber-uns' }, leistung].map((l) => <a key={l.href} href={l.href} className="wi-verweis inline-flex min-h-11 items-center gap-1.5 text-[1.05rem] font-bold text-blue-600">{l.name}{' '}<ArrowUpRight size={18} aria-hidden="true" /></a>)}
      </p>
    </Auftritt>
  </Abschnitt>
);

export default Betrieb;
