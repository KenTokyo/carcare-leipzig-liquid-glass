// Ablauf: Das Foto bleibt stehen, die Schritte laufen daneben. Der Schritt auf Lesehöhe ist kräftig, die Linie füllt sich.
import { useEffect, useRef, useState } from 'react';
import Auftritt from '../grund/Auftritt';
import Bild from '../grund/Bild';
import { titelVon, type Artikel } from '../../../data/wissen/bereiche';
import { STANDBILD } from '../../../lib/erstaufbau';
import { Abschnitt } from './Teile';

const Ablauf = ({ a }: { a: Artikel }) => {
  const liste = useRef<HTMLOListElement>(null);
  const [schritt, setSchritt] = useState(0);
  useEffect(() => {
    if (STANDBILD) return;
    const punkte = [...(liste.current?.children ?? [])];
    const auge = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) setSchritt(punkte.indexOf(x.target)); }), { rootMargin: '-46% 0px -53% 0px' });
    punkte.forEach((p) => auge.observe(p));
    return () => auge.disconnect();
  }, []);
  const n = a.process.length;
  return (
    <Abschnitt id="ablauf" titel={titelVon(a, 'ablauf')} unterzeile={a.unterzeile.ablauf} schluessel={a.slug} breit foto={a.ablaufFoto}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14">
        <Auftritt id={`${a.slug}-ablauf-foto`} className="lg:sticky lg:top-[calc(9.5rem+var(--cc-shell-gap,0px))] lg:self-start">
          <Bild foto={a.ablaufFoto} className="aspect-[3/2] rounded-[1.75rem] lg:aspect-[5/6] lg:max-h-[calc(100vh-12rem)] lg:w-full" />
        </Auftritt>
        <ol ref={liste} className="wi-schritte" style={{ '--anteil': (schritt + 1) / n } as React.CSSProperties}>
          {a.process.map((p, i) => (
            <li key={p} data-an={i <= schritt} data-jetzt={i === schritt}><b aria-hidden="true">{i + 1}</b>{' '}<span>{p}</span></li>
          ))}
        </ol>
      </div>
    </Abschnitt>
  );
};

export default Ablauf;
