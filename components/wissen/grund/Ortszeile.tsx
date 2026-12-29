// Handy und Tablet: eine Zeile, die hinter dem Kopfreiter hervorgleitet. Sie nennt Bereich und Artikel, zeigt den
// Lesestand und öffnet das Verzeichnis als Blatt von unten.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { RUHIG } from './Auftritt';
import Blatt from './Blatt';
import { BEREICHE, abschnitteVon, artikelVon, bereichVon } from '../../../data/wissen/bereiche';
import { NACHSCHLAGEN } from '../../../data/wissen/uebersicht';
import { useStelle } from './stelle';

const Verzeichnis = ({ slug, stelle, zu }: { slug: string | null; stelle: string; zu: () => void }) => {
  const liste = useRef<HTMLElement>(null);
  // Das Blatt öffnet dort, wo man gerade ist, nicht immer oben.
  useLayoutEffect(() => {
    const hier = liste.current?.querySelector('.wi-blattbereich[data-hier=true], .wi-blattbereich[aria-current]');
    const kasten = liste.current?.parentElement;
    if (hier && kasten) kasten.scrollTop += hier.getBoundingClientRect().top - kasten.getBoundingClientRect().top;
  }, []);
  return (
  <nav ref={liste} aria-label="Inhalt" className="wi-blattliste">
    <a href="/wissen" onClick={zu} className="wi-blattbereich" aria-current={!slug && stelle === 'start' ? 'true' : undefined}>Übersicht</a>
    {BEREICHE.map((b) => (
      <div key={b.id}>
        <a href={`/wissen#${b.id}`} onClick={zu} className="wi-blattbereich" data-hier={slug ? artikelVon(slug)?.bereich === b.id : stelle === b.id}>{b.titel}</a>
        <ul>
          {b.artikel.map((a) => (
            <li key={a.slug}>
              <a href={a.path} onClick={zu} className="wi-blattartikel" aria-current={a.slug === slug ? 'page' : undefined}>{a.cardTitle}</a>
              {a.slug === slug && <ul className="wi-blattabschnitte">{abschnitteVon(a).map((s) => <li key={s.id}><a href={`#${s.id}`} onClick={zu} data-hier={stelle === s.id}>{s.titel}</a></li>)}</ul>}
            </li>
          ))}
        </ul>
      </div>
    ))}
    <div>
      <a href="/wissen#am-auto" onClick={zu} className="wi-blattbereich" data-hier={!slug && NACHSCHLAGEN.some((n) => n.id === stelle)}>Nachschlagen</a>
      <ul>{NACHSCHLAGEN.map((n) => <li key={n.id}><a href={`/wissen#${n.id}`} onClick={zu} className="wi-blattartikel">{n.titel}</a></li>)}</ul>
    </div>
  </nav>
  );
};

const Ortszeile = ({ slug }: { slug: string | null }) => {
  const artikel = artikelVon(slug);
  const lauf = useRef<HTMLSpanElement>(null);
  const [offen, setOffen] = useState(false);
  const zu = useCallback(() => setOffen(false), []);
  const stelle = useStelle(slug ?? 'uebersicht', ({ id, anteil }) => {
    if (!lauf.current) return;
    const reihe = artikel ? abschnitteVon(artikel) : [];
    const nr = reihe.findIndex((s) => s.id === id);
    lauf.current.style.transform = `scaleX(${artikel ? Math.max(0, (nr + (nr < 0 ? 0 : anteil)) / reihe.length) : 0})`;
  });
  useEffect(() => { setOffen(false); }, [slug]);

  const kapitel = BEREICHE.find((b) => b.id === stelle);
  const bereich = artikel ? bereichVon(artikel.bereich).titel : kapitel?.titel ?? NACHSCHLAGEN.find((n) => n.id === stelle)?.titel ?? '';
  const name = artikel ? artikel.kurzname : kapitel ? `${kapitel.artikel.length} Artikel` : '';
  return (
    <>
      <div data-ortszeile="" data-feste-leiste="oben" data-da={Boolean(bereich)} inert={!bereich} className="wi-ortszeile lg:hidden">
        <button type="button" onClick={() => setOffen(true)} aria-haspopup="dialog" aria-expanded={offen}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={`${bereich}${name}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32, ease: RUHIG }} className="wi-ort"><b data-weiter={Boolean(name)}>{bereich}</b><span>{name}</span></motion.span>
          </AnimatePresence>
          <span className="wi-ortknopf">Inhalt<ChevronDown size={17} aria-hidden="true" /></span>
        </button>
        <i aria-hidden="true"><span ref={lauf} /></i>
      </div>
      <Blatt offen={offen} schliessen={zu} name="Inhalt"><Verzeichnis slug={slug} stelle={stelle} zu={zu} /></Blatt>
    </>
  );
};

export default Ortszeile;
