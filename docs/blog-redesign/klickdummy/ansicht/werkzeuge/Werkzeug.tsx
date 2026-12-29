import type { ComponentType } from 'react';
import type { Artikel } from '../grund/inhalt';
import Checkliste from './Checkliste';
import Dellencheck from './Dellencheck';
import Farbton from './Farbton';
import Flaeche from './Flaeche';
import Lackschnitt from './Lackschnitt';
import Vergleich from './Vergleich';
import Vorher from './Vorher';

const NACH_ART: Record<string, ComponentType<{ schluessel: string }>> = {
  vergleich: Vergleich, vorher: Vorher, lackschnitt: Lackschnitt, checkliste: Checkliste, dellencheck: Dellencheck, flaeche: Flaeche, farbton: Farbton,
};

/** Das eigene Werkzeug des Artikels, steht direkt nach der Definition. */
const Werkzeug = ({ a }: { a: Artikel }) => {
  const Teil = NACH_ART[a.werkzeug];
  return <Teil schluessel={a.slug} />;
};
export default Werkzeug;
