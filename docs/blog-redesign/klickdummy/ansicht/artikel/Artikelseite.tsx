import { ArrowUpRight } from 'lucide-react';
import FaqListe from '../../../../../components/FaqListe';
import Auftritt from '../grund/Auftritt';
import Bild from '../grund/Bild';
import { PAKETE, artikelVon, bereichVon, naechster, type Artikel } from '../grund/inhalt';
import { Leitartikel, Zeile } from '../uebersicht/Uebersicht';
import Werkzeug from '../werkzeuge/Werkzeug';
import Ablauf from './Ablauf';
import Kopf from './Kopf';
import { Abschnitt, Liste, gross } from './Teile';

const Preise = ({ a }: { a: Artikel }) => (
  <Auftritt id={`${a.slug}-preise`} className="mt-12 rounded-[1.75rem] bg-gray-50 px-6 py-8 lg:px-9 lg:py-9">
    <h3 className="max-w-[26rem] text-[1.45rem] font-bold leading-[1.2] tracking-[-0.02em] text-gray-950">{a.mitPreis ? PAKETE.titel : a.ohnePreis[0]}</h3>
    {a.mitPreis ? (
      <>
        <dl className="mt-5">
          {PAKETE.zeilen.map(([name, preis]) => (
            <div key={name} className="flex items-baseline justify-between gap-6 border-t border-gray-200 py-4"><dt className="text-[1.08rem] text-gray-950">{name}</dt><dd className="whitespace-nowrap text-[1.45rem] font-bold tracking-[-0.02em] text-gray-950">{preis.replace(' €', '\u00a0€')}</dd></div>
          ))}
        </dl>
        <p className="border-t border-gray-200 pt-4 text-[0.95rem] leading-relaxed text-gray-700">{PAKETE.hinweis.replaceAll(' %', '\u00a0%')}</p>
      </>
    ) : <p className="mt-3 max-w-[34rem] text-[1.08rem] leading-relaxed text-gray-700">{a.ohnePreis[1].replace(' €', '\u00a0€')}</p>}
    <a href={a.mitPreis ? '/fahrzeugaufbereitung-leipzig#preise' : a.leistung.href} className="wi-verweis mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold text-blue-600">{a.mitPreis ? 'Alle Pakete und Preise' : a.leistung.name}<ArrowUpRight size={18} aria-hidden="true" /></a>
  </Auftritt>
);

const Artikelseite = ({ a }: { a: Artikel }) => {
  const folgt = naechster(a);
  const weitere = a.relatedSlugs.filter((s) => s !== folgt.slug).map(artikelVon).filter((x): x is Artikel => Boolean(x)).slice(0, 2);
  return (
    <article>
      <Kopf a={a} />
      <Abschnitt id="definition" titel="Definition" schluessel={a.slug}>
        <Auftritt id={`${a.slug}-def`} className="space-y-6">
          {a.definition.map((p, i) => <p key={p} className={i === 0 ? 'text-[1.3rem] leading-[1.55] text-gray-950' : 'text-[1.125rem] leading-[1.7] text-gray-700'}>{p}</p>)}
        </Auftritt>
      </Abschnitt>
      <Werkzeug a={a} />
      <Abschnitt id="wann" titel="Wann lohnt sich das?" schluessel={a.slug}><Liste punkte={a.whenItPays} art="haken" schluessel={`${a.slug}-wann`} /></Abschnitt>
      <Ablauf a={a} />
      <Abschnitt id="kosten" titel="Kostenfaktoren" schluessel={a.slug}><Liste punkte={a.costFactors} schluessel={`${a.slug}-kosten`} /><Preise a={a} /></Abschnitt>
      <Abschnitt id="tipps" titel="Profi-Tipps" schluessel={a.slug} breit>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-14">
          <ul className="wi-liste order-2 lg:order-none lg:self-center">
            {a.tips.map((t, i) => <li key={t}><Auftritt id={`${a.slug}-tipp-${i}`} hub={16} className="py-6 text-[1.2rem] leading-[1.5] text-gray-950">{gross(t)}</Auftritt></li>)}
          </ul>
          <Auftritt id={`${a.slug}-tipp-foto`}><Bild foto={a.tippFoto} className="aspect-[3/2] rounded-[1.75rem] lg:aspect-[5/6]" /></Auftritt>
        </div>
      </Abschnitt>
      <Abschnitt id="fehler" titel="Häufige Fehler" schluessel={a.slug}><Liste punkte={a.mistakes} art="kreuz" schluessel={`${a.slug}-fehler`} /></Abschnitt>
      <Abschnitt id="fragen" titel="Fragen" schluessel={a.slug}><FaqListe faqs={a.faqs} idPraefix={`wissen-${a.slug}`} /></Abschnitt>
      <section id="weiter" aria-labelledby="weiter-titel" className="border-t border-gray-200 pt-14 lg:pt-20">
        <Auftritt id={`${a.slug}-weiter`} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-8 lg:pb-10">
          <h2 id="weiter-titel" className="text-[1.85rem] font-bold leading-[1.1] tracking-[-0.028em] text-gray-950 lg:text-[2.1rem]">Weiterlesen</h2>
          <p className="text-lg text-gray-700">{folgt.bereich === a.bereich ? `Nächster Artikel in ${bereichVon(a.bereich).titel}` : `Nächster Bereich: ${bereichVon(folgt.bereich).titel}`}</p>
        </Auftritt>
        <Leitartikel a={folgt} />
        {weitere.length > 0 && <div className="mt-8 lg:mt-10">{weitere.map((x) => <Zeile key={x.slug} a={x} />)}</div>}
      </section>
    </article>
  );
};

export default Artikelseite;
