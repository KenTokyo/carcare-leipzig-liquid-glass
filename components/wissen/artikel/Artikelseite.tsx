import { ArrowUpRight } from 'lucide-react';
import FaqListe from '../../FaqListe';
import { OHNE_PREIS, PAKETE } from '../../../data/wissen/artikel';
import { artikelVon, bereichVon, naechster, titelVon, type Artikel } from '../../../data/wissen/bereiche';
import Betrieb from '../Betrieb';
import Auftritt from '../grund/Auftritt';
import Bild from '../grund/Bild';
import Reihe from '../uebersicht/Reihe';
import Werkzeug from '../werkzeuge/Werkzeug';
import Ablauf from './Ablauf';
import Kopf from './Kopf';
import { Abschnitt, Liste, gross } from './Teile';
import { Quellen, VorAbschnitt } from './Vertiefung';

const Preise = ({ a }: { a: Artikel }) => {
  if (a.preis === 'ohne') return null;
  const mitListe = a.preis === 'pakete';
  const [titel, text] = a.preis === 'pakete' ? [PAKETE.titel, PAKETE.hinweis] : OHNE_PREIS[a.preis];
  const weg = mitListe ? { name: 'Alle Pakete und Preise', href: '/fahrzeugaufbereitung-leipzig#preise' } : a.leistung;
  return (
    <Auftritt id={`${a.slug}-preise`} className="mt-12 rounded-[1.75rem] bg-gray-50 px-6 py-8 lg:px-9 lg:py-9">
      <h3 className="max-w-[26rem] text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-gray-950">{titel}</h3>
      {mitListe ? (
        <>
          <dl className="mt-5">
            {PAKETE.zeilen.map(([name, preis]) => (
              <div key={name} className="flex items-baseline justify-between gap-6 border-t border-gray-200 py-4"><dt className="min-w-0 hyphens-auto text-[1.08rem] text-gray-950">{name}</dt><dd className="whitespace-nowrap text-[1.45rem] font-bold tracking-[-0.02em] text-gray-950">{preis}</dd></div>
            ))}
          </dl>
          <p className="border-t border-gray-200 pt-4 text-[0.95rem] leading-relaxed text-gray-700">{text}</p>
        </>
      ) : <p className="mt-3 max-w-[34rem] text-[1.08rem] leading-relaxed text-gray-700">{text}</p>}
      <a href={weg.href} className="wi-verweis mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-600">{weg.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
    </Auftritt>
  );
};

const Artikelseite = ({ a }: { a: Artikel }) => {
  const folgt = naechster(a);
  const weitere = a.relatedSlugs.filter((s) => s !== folgt.slug).map(artikelVon).filter((x): x is Artikel => Boolean(x)).slice(0, 2);
  const u = a.unterzeile;
  return (
    <article>
      <Kopf a={a} />
      <VorAbschnitt a={a} art="definition" />
      <Abschnitt id="definition" titel={titelVon(a, 'definition')} unterzeile={u.definition} schluessel={a.slug}>
        <Auftritt id={`${a.slug}-def`} className="space-y-6">
          {a.definition.map((p, i) => <p key={p} className={i === 0 ? 'text-[1.3rem] leading-[1.55] text-gray-950' : 'text-[1.125rem] leading-[1.7] text-gray-700'}>{p}</p>)}
        </Auftritt>
      </Abschnitt>
      <Werkzeug a={a} />
      <VorAbschnitt a={a} art="wann" />
      <Abschnitt id="wann" titel={titelVon(a, 'wann')} unterzeile={u.wann} schluessel={a.slug}><Liste punkte={a.whenItPays} art="haken" schluessel={`${a.slug}-wann`} /></Abschnitt>
      <VorAbschnitt a={a} art="ablauf" />
      <Ablauf a={a} />
      <VorAbschnitt a={a} art="kosten" />
      <Abschnitt id="kosten" titel={titelVon(a, 'kosten')} unterzeile={u.kosten} schluessel={a.slug}>
        <Auftritt id={`${a.slug}-kosten-kurz`} className="pb-5"><p className="text-[1.125rem] leading-[1.7] text-gray-700">{a.kosten}</p></Auftritt>
        <Liste punkte={a.costFactors} schluessel={`${a.slug}-kosten`} />
        <Preise a={a} />
      </Abschnitt>
      <VorAbschnitt a={a} art="tipps" />
      <Abschnitt id="tipps" titel={titelVon(a, 'tipps')} unterzeile={u.tipps} schluessel={a.slug} breit foto={a.tippFoto}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-14">
          <ul className="wi-liste order-2 lg:order-none lg:self-center">
            {a.tips.map((t, i) => <li key={t}><Auftritt id={`${a.slug}-tipp-${i}`} hub={16} className="py-6 text-[1.2rem] leading-[1.5] text-gray-950">{gross(t)}</Auftritt></li>)}
          </ul>
          <Auftritt id={`${a.slug}-tipp-foto`}><Bild foto={a.tippFoto} className="aspect-[3/2] rounded-[1.75rem] lg:aspect-[5/6]" /></Auftritt>
        </div>
      </Abschnitt>
      <VorAbschnitt a={a} art="fehler" />
      <Abschnitt id="fehler" titel={titelVon(a, 'fehler')} unterzeile={u.fehler} schluessel={a.slug}><Liste punkte={a.mistakes} art="kreuz" schluessel={`${a.slug}-fehler`} /></Abschnitt>
      <VorAbschnitt a={a} art="fragen" />
      <Abschnitt id="fragen" titel={titelVon(a, 'fragen')} unterzeile={u.fragen} schluessel={a.slug}><FaqListe faqs={a.faqs} idPraefix={`wissen-${a.slug}`} /></Abschnitt>
      <Quellen a={a} />
      <Betrieb schluessel={a.slug} leistung={a.leistung} />
      {/* `data-suche="aus"`: Titel anderer Artikel. In der Suche der Website führten sie sonst auf diesen hier. */}
      <section id="weiter" aria-labelledby="weiter-titel" data-suche="aus" className="wi-ziel wi-buehne border-t border-gray-200 pb-14 pt-[var(--oben)] [--oben:3.5rem] lg:pb-[4.2rem] lg:[--oben:5rem]">
        <Auftritt id={`${a.slug}-weiter`} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-8 lg:pb-10">
          <h2 id="weiter-titel" className="text-[1.85rem] font-bold leading-[1.1] tracking-[-0.028em] text-gray-950 lg:text-[2.1rem]">Weiterlesen</h2>
          <p className="text-lg text-gray-900">{folgt.bereich === a.bereich ? `Nächster Artikel in ${bereichVon(a.bereich).titel}` : `Nächster Bereich: ${bereichVon(folgt.bereich).titel}`}</p>
        </Auftritt>
        <Reihe artikel={[folgt, ...weitere]} />
      </section>
    </article>
  );
};

export default Artikelseite;
