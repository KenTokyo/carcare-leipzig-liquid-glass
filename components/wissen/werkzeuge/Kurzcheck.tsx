// Kurzprüfung mit Fragen aus dem Artikel (`werkzeug: { art: 'kurzcheck', … }`). Das Ergebnis ist das der ersten verneinten
// Frage, die Reihenfolge der Fragen ist also auch die Reihenfolge der Gründe.
import type { Kurzcheckdaten } from '../../../data/wissen/bausteine';
import { foto } from '../../../data/wissen/bilder';
import Bild from '../grund/Bild';
import Fragenlauf from './Fragenlauf';
import Scheibe from './Scheibe';

const Kurzcheck = ({ schluessel, d }: { schluessel: string; d: Kurzcheckdaten }) => (
  <Fragenlauf
    schluessel={schluessel} titel={d.titel} text={d.text} fragen={d.fragen} ergebnisse={d.ergebnis} knopf={d.knopf}
    auswerten={(a) => d.fragen.find((f) => a[f.id] === false)?.id ?? 'gut'}
    bild={(stand) => (d.bild === 'scheibe' ? <Scheibe {...stand} /> : <Bild foto={foto(d.bild)} className="h-full w-full" />)}
  />
);

export default Kurzcheck;
