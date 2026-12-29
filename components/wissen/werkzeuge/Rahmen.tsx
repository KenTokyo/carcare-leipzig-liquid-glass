// Gemeinsames der Werkzeuge: Kopfzeile, Umschalter, Schieberegler.
import { useId, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Auftritt, { RUHIG } from '../grund/Auftritt';

/** Titel und Satz eines Werkzeugs. `hell` = Schrift auf dunklem Grund. */
export const Titelzeile = ({ titel, text, hell = false, schluessel, seite }: { titel: string; text: string; hell?: boolean; schluessel: string; seite?: ReactNode }) => (
  <Auftritt id={`${schluessel}-werkzeug-titel`} className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
    <div className="max-w-[40rem]">
      <h2 id="werkzeug-titel" className={`text-balance text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] lg:text-[2.6rem] ${hell ? 'text-white' : 'text-gray-950'}`}>{titel}</h2>
      <p className={`mt-4 max-w-[35rem] text-pretty text-[1.1rem] leading-[1.6] ${hell ? 'text-white/80' : 'text-gray-900'}`}>{text}</p>
    </div>
    {seite}
  </Auftritt>
);

export const Helles = ({ children }: { children: ReactNode }) => (
  <section id="werkzeug" data-stelle="werkzeug" aria-labelledby="werkzeug-titel" className="wi-ziel wi-buehne border-t border-gray-200 pb-14 pt-[var(--oben)] [--oben:3.5rem] lg:pb-20 lg:[--oben:5rem]">{children}</section>
);
export const Dunkles = ({ children }: { children: ReactNode }) => (
  <section id="werkzeug" data-stelle="werkzeug" aria-labelledby="werkzeug-titel" className="wi-ziel wi-dunkel -mx-3 mb-14 mt-2 rounded-[1.75rem] px-5 py-9 text-white sm:mx-0 sm:px-8 lg:mb-20 lg:rounded-[2rem] lg:p-10 xl:p-12">{children}</section>
);

/** `gleich`: Am Handy teilen sich die Knöpfe die ganze Breite. So passen auch drei nebeneinander. */
export const Umschalter = ({ werte, wert, setzen, name, hell = false, gleich = false }: { werte: { id: string; name: string }[]; wert: string; setzen: (id: string) => void; name: string; hell?: boolean; gleich?: boolean }) => {
  const gruppe = useId();
  return (
    <div role="radiogroup" aria-label={name} className={`${gleich ? 'flex sm:inline-flex' : 'inline-flex'} max-w-full rounded-full p-1 ${hell ? 'bg-white/10' : 'bg-gray-50 shadow-[inset_0_0_0_1px_rgb(var(--cc-ice-blue-rgb))]'}`}>
      {werte.map((w) => {
        const an = w.id === wert;
        return (
          <button key={w.id} type="button" role="radio" aria-checked={an} onClick={() => setzen(w.id)} className={`relative min-h-11 rounded-full text-[0.95rem] font-bold leading-tight transition-colors duration-300 sm:px-5 ${gleich ? 'flex-auto whitespace-nowrap px-2' : 'px-4'} ${an ? (hell ? 'text-gray-950' : 'text-white') : hell ? 'text-white' : 'text-gray-950'}`}>
            {an && <motion.span layoutId={gruppe} transition={{ duration: 0.45, ease: RUHIG }} className={`absolute inset-0 rounded-full ${hell ? 'bg-white' : 'bg-blue-600'}`} />}
            <span className="relative">{w.name}</span>
          </button>
        );
      })}
    </div>
  );
};
