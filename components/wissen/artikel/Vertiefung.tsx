// Zusätzliche Abschnitte eines Artikels: Antworten auf Kundenfragen, die in keinen festen Abschnitt passen, und die Quellen.
import type { Abschnittsart } from '../../../data/wissen/artikel';
import type { Tabelle as Tabellendaten } from '../../../data/wissen/bausteine';
import { vertiefungVor, type Artikel } from '../../../data/wissen/bereiche';
import { ExternMarke, externAttribute } from '../../ExternerLink';
import Auftritt from '../grund/Auftritt';
import { Abschnitt, Liste } from './Teile';

/** Echte Tabelle an feinen Linien. Am Telefon steht der Zeilenkopf als eigene Zeile über den Werten (styles/wissen/tabelle.css). */
const Tabelle = ({ t, name }: { t: Tabellendaten; name: string }) => (
  <>
    <table role="table" className="wi-tabelle mt-8" style={{ '--spalten': t.spalten.length - 1 } as React.CSSProperties}>
      <caption className="sr-only">{name}</caption>
      <thead role="rowgroup"><tr role="row">{t.spalten.map((s) => <th key={s} scope="col" role="columnheader">{s}</th>)}</tr></thead>
      <tbody role="rowgroup">{t.zeilen.map(([was, ...werte]) => <tr key={was} role="row"><th scope="row" role="rowheader">{was}</th>{werte.map((w, i) => <td key={i} role="cell">{w}</td>)}</tr>)}</tbody>
    </table>
    {t.hinweis && <p className="mt-5 text-[0.95rem] leading-relaxed text-gray-700">{t.hinweis}</p>}
  </>
);

export const VorAbschnitt = ({ a, art }: { a: Artikel; art: Abschnittsart }) => (
  <>
    {vertiefungVor(a, art).map((v) => (
      <Abschnitt key={v.id} id={v.id} titel={v.titel} unterzeile={v.unterzeile} schluessel={a.slug}>
        <Auftritt id={`${a.slug}-${v.id}`}>
          <div className="space-y-5">{v.text.map((p, i) => <p key={p} className={i === 0 ? 'text-[1.2rem] leading-[1.6] text-gray-950' : 'text-[1.125rem] leading-[1.7] text-gray-700'}>{p}</p>)}</div>
          {v.tabelle && <Tabelle t={v.tabelle} name={v.unterzeile} />}
        </Auftritt>
        {v.punkte && <div className="pt-5"><Liste punkte={v.punkte} art={v.art} schluessel={`${a.slug}-${v.id}`} /></div>}
      </Abschnitt>
    ))}
  </>
);

/** Das letzte Wort und der Pfeil bleiben zusammen, sonst steht er am Telefon allein in der nächsten Zeile. */
const MitPfeil = ({ text, href }: { text: string; href: string }) => {
  const ende = text.lastIndexOf(' ') + 1;
  return <>{text.slice(0, ende)}<span className="whitespace-nowrap">{text.slice(ende)}<span className="ml-1 inline-block align-[-2px]"><ExternMarke href={href} groesse={16} /></span></span></>;
};

/** Worauf Zahlen und Regeln im Artikel beruhen. Bewusst nicht im Verzeichnis. */
export const Quellen = ({ a }: { a: Artikel }) =>
  a.quellen.length > 0 && (
    <Abschnitt id="quellen" titel="Quellen" unterzeile="Worauf stützen sich Zahlen und Regeln in diesem Artikel?" schluessel={a.slug} imVerzeichnis={false}>
      <Auftritt id={`${a.slug}-quellen`}>
        <ul className="wi-liste">
          {a.quellen.map((q) => (
            <li key={q.name} className="py-4 text-[1.05rem] leading-[1.5] text-gray-950">
              {q.href ? <a href={q.href} {...externAttribute(q.href)} className="wi-verweis font-bold text-blue-600"><MitPfeil text={q.name} href={q.href} /></a> : <b>{q.name}</b>}
              <span className="block pt-1 text-[0.98rem] text-gray-700">{q.stand}</span>
            </li>
          ))}
        </ul>
      </Auftritt>
    </Abschnitt>
  );
