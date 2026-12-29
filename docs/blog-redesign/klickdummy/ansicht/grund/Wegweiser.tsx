// Das Verzeichnis links: nur Schrift an einer feinen Linie. Auf der Übersicht umfasst die Marke den Bereich, in dem man
// ist. Im Artikel klappen die übrigen Bereiche zu, unter dem Artikel stehen seine Abschnitte und die Linie füllt sich.
import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { BEREICHE, NACHSCHLAGEN, abschnitteVon, artikelVon } from './inhalt';
import { useStelle, type Stelle } from './stelle';
import { useLage } from './wege';

const Klappe = ({ offen, children }: { offen: boolean; children: ReactNode }) => (
  <div className="wi-klappe" data-offen={offen} inert={!offen}><div>{children}</div></div>
);

const Wegweiser = () => {
  const { slug } = useLage();
  const artikel = artikelVon(slug);
  const spur = useRef<HTMLDivElement>(null);
  const marke = useRef<HTMLSpanElement>(null);
  const lauf = useRef<HTMLSpanElement>(null);
  const jetzt = useRef<Stelle>({ id: 'start', anteil: 0 });

  const zeichnen = useCallback(() => {
    const s = spur.current;
    if (!s || !marke.current || !lauf.current) return;
    const oben = s.getBoundingClientRect().top;
    const lage = (el: Element | null | undefined) => { if (!el) return null; const r = el.getBoundingClientRect(); return { von: r.top - oben, bis: r.bottom - oben }; };
    const setzen = (el: HTMLElement, l: { von: number; bis: number } | null) => {
      el.style.opacity = l ? '1' : '0';
      if (l) { el.style.setProperty('--von', `${l.von}px`); el.style.setProperty('--bis', `${l.bis}px`); }
    };
    const { id, anteil } = jetzt.current;
    if (!slug) {
      setzen(marke.current, lage(s.querySelector(`[data-weg="${id}"]`) ?? s.querySelector('[data-weg="start"]')));
      setzen(lauf.current, null);
      return;
    }
    const eintrag = lage(s.querySelector(`[data-weg="artikel"]`));
    const punkt = lage(s.querySelector(`[data-weg="${id}"]`));
    setzen(marke.current, eintrag);
    setzen(lauf.current, eintrag && { von: eintrag.von, bis: punkt && id !== 'kopf' ? punkt.von + (punkt.bis - punkt.von) * anteil : eintrag.von + 26 });
  }, [slug]);

  const stelle = useStelle(slug ?? 'uebersicht', (s) => { jetzt.current = s; zeichnen(); });
  useEffect(() => {
    if (!spur.current) return;
    const waechter = new ResizeObserver(zeichnen);
    waechter.observe(spur.current);
    zeichnen();
    return () => waechter.disconnect();
  }, [zeichnen, stelle]);

  const hier = (id: string) => (!slug && stelle === id) || undefined;
  const imNachschlagen = !slug && NACHSCHLAGEN.some((n) => n.id === stelle);
  return (
    <nav aria-label="Wegweiser" className="wi-weg hidden lg:block">
      <div ref={spur} className="wi-spur" data-art={slug ? 'artikel' : 'uebersicht'}>
        <span ref={marke} className="wi-marke" /><span ref={lauf} className="wi-lauf" />
        <a href="/wissen" data-weg="start" className="wi-bereich" aria-current={hier('start')}>Übersicht</a>
        {BEREICHE.map((b) => {
          const offen = !artikel || artikel.bereich === b.id;
          return (
            <div key={b.id} data-weg={b.id} className="wi-gruppe" data-hier={artikel ? artikel.bereich === b.id : stelle === b.id}>
              <a href={`/wissen#${b.id}`} className="wi-bereich" aria-current={artikel ? undefined : hier(b.id)}>{b.titel}</a>
              <Klappe offen={offen}>
                <ul>
                  {b.artikel.map((a) => (
                    <li key={a.slug} data-weg={a.slug === slug ? 'artikel' : undefined}>
                      <a href={a.path} className="wi-artikel" aria-current={a.slug === slug ? 'page' : undefined}>{a.cardTitle}</a>
                      <Klappe offen={a.slug === slug}>
                        <ul className="pb-1.5">
                          {abschnitteVon(a).map((s) => <li key={s.id} data-weg={a.slug === slug ? s.id : undefined}><a href={`#${s.id}`} className="wi-abschnitt" data-hier={a.slug === slug && stelle === s.id}>{s.titel}</a></li>)}
                        </ul>
                      </Klappe>
                    </li>
                  ))}
                </ul>
              </Klappe>
            </div>
          );
        })}
        <div className="wi-gruppe" data-hier={imNachschlagen}>
          <a href="/wissen#am-auto" className="wi-bereich">Nachschlagen</a>
          <Klappe offen={!artikel}>
            <ul>{NACHSCHLAGEN.map((n) => <li key={n.id} data-weg={n.id}><a href={`/wissen#${n.id}`} className="wi-artikel" data-hier={hier(n.id)}>{n.titel}</a></li>)}</ul>
          </Klappe>
        </div>
      </div>
    </nav>
  );
};

export default Wegweiser;
