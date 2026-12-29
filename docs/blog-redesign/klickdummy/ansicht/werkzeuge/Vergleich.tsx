// Autowäsche oder Aufbereitung: Die Spalte „Aufbereitung“ wächst als Fläche herunter, danach zeichnen sich die Haken.
import { motion } from 'framer-motion';
import { RUHIG } from '../grund/Auftritt';
import { Haken } from '../grund/Zeichen';
import { VERGLEICH } from '../../../vorschau/inhalt/artikelzusatz.mjs';
import { Helles, Titelzeile } from './Rahmen';

const zusatz = (wert: string) => (wert === 'ja' || wert === 'nein' ? '' : wert.replace(/^ja, /, ''));

const Vergleich = ({ schluessel }: { schluessel: string }) => (
  <Helles>
    <Titelzeile titel={VERGLEICH.titel} text={VERGLEICH.text} schluessel={schluessel} />
    <div className="wi-vergleich relative mt-9 lg:mt-12">
      <motion.span aria-hidden="true" className="wi-vergleich-spalte" initial={{ clipPath: 'inset(0% 0% 100% 0% round 1.5rem)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1.5rem)' }} viewport={{ once: true, margin: '0px 0px -30% 0px' }} transition={{ duration: 1.1, ease: RUHIG }} />
      <table className="relative w-full border-collapse text-left">
        <thead><tr><th scope="col"><span className="sr-only">Was gemacht wird</span></th><th scope="col">Autowäsche</th><th scope="col">Aufbereitung</th></tr></thead>
        <tbody>
          {(VERGLEICH.zeilen as string[][]).map(([was, waesche, aufbereitung], i) => (
            <tr key={was}>
              <th scope="row">{was}</th>
              {[waesche, aufbereitung].map((wert, s) => (
                <td key={s}>
                  {wert === 'nein' ? <span aria-hidden="true" className="wi-strich" /> : wert.startsWith('nur') ? null : <Haken className={`h-7 w-7 ${s ? 'text-white' : 'text-blue-600'}`} verzug={0.15 + i * 0.09} />}
                  <span className={zusatz(wert) ? '' : 'sr-only'}>{zusatz(wert) || wert}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Helles>
);

export default Vergleich;
