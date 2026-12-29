import type { ComponentType } from 'react';
import type { Werkzeugart } from '../../../data/wissen/artikel';
import type { Artikel } from '../../../data/wissen/bereiche';
import Checkliste from './Checkliste';
import Dellencheck from './Dellencheck';
import Farbton from './Farbton';
import Flaeche from './Flaeche';
import Lackschnitt from './Lackschnitt';
import Vergleich from './Vergleich';
import Vorher from './Vorher';

const NACH_ART: Record<Werkzeugart, ComponentType<{ schluessel: string }>> = {
  vergleich: Vergleich, vorher: Vorher, lackschnitt: Lackschnitt, checkliste: Checkliste, dellencheck: Dellencheck, flaeche: Flaeche, farbton: Farbton,
};

/** Das eigene Werkzeug des Artikels, steht direkt nach der Definition. */
const Werkzeug = ({ a }: { a: Artikel }) => {
  const Teil = NACH_ART[a.werkzeug];
  return <Teil schluessel={a.slug} />;
};
export default Werkzeug;
