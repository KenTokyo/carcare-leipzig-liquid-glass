import type { ComponentType } from 'react';
import type { Werkzeugart } from '../../../data/wissen/artikel';
import type { Artikel } from '../../../data/wissen/bereiche';
import Checkliste from './Checkliste';
import Dellencheck from './Dellencheck';
import Farbton from './Farbton';
import Flaeche from './Flaeche';
import Kurzcheck from './Kurzcheck';
import Lackschnitt from './Lackschnitt';
import Rechnung from './Rechnung';
import Stufen from './Stufen';
import Vergleich from './Vergleich';
import Vorher from './Vorher';

const NACH_ART: Record<Werkzeugart, ComponentType<{ schluessel: string }>> = {
  vergleich: Vergleich, vorher: Vorher, lackschnitt: Lackschnitt, checkliste: Checkliste, dellencheck: Dellencheck, flaeche: Flaeche, farbton: Farbton,
};

/** Das eigene Werkzeug des Artikels, steht direkt nach der Definition. */
const Werkzeug = ({ a }: { a: Artikel }) => {
  const w = a.werkzeug;
  if (typeof w === 'string') { const Teil = NACH_ART[w]; return <Teil schluessel={a.slug} />; }
  switch (w.art) {
    case 'stufen': return <Stufen schluessel={a.slug} d={w} />;
    case 'kurzcheck': return <Kurzcheck schluessel={a.slug} d={w} />;
    case 'checkliste': return <Checkliste schluessel={a.slug} liste={w} />;
    case 'rechnung': return <Rechnung schluessel={a.slug} d={w} />;
  }
};
export default Werkzeug;
