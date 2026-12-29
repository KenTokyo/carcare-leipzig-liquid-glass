// Checkliste: abhaken an feinen Linien, die Fortschrittslinie wächst mit. Gemerkt wird nichts, das ist eine Vorschau.
import { useState } from 'react';
import { motion } from 'framer-motion';
import Auftritt, { RUHIG } from '../grund/Auftritt';
import { CHECKLISTE } from '../../../vorschau/inhalt/artikelzusatz.mjs';
import { Helles, Titelzeile } from './Rahmen';

const GRUPPEN = CHECKLISTE.gruppen as [string, string[]][];
const ALLE = GRUPPEN.reduce((n, [, p]) => n + p.length, 0);

const Checkliste = ({ schluessel }: { schluessel: string }) => {
  const [an, setAn] = useState<ReadonlySet<string>>(new Set());
  const schalten = (p: string) => setAn((alt) => { const neu = new Set(alt); if (!neu.delete(p)) neu.add(p); return neu; });
  return (
    <Helles>
      <Titelzeile titel={CHECKLISTE.titel} text={CHECKLISTE.text} schluessel={schluessel} seite={
        <p className="flex items-baseline gap-2 text-gray-700" aria-live="polite">
          <motion.b key={an.size} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35, ease: RUHIG }} className="text-[3.4rem] font-bold leading-none tracking-[-0.04em] text-blue-600">{an.size}</motion.b>
          <span className="text-[1.05rem]">von {ALLE} erledigt</span>
        </p>
      } />
      <div className="mt-8 h-1 overflow-hidden rounded-full bg-gray-200 lg:mt-10"><span className="block h-full origin-left rounded-full bg-blue-600 transition-transform duration-700 [transition-timing-function:cubic-bezier(.22,1,.36,1)]" style={{ transform: `scaleX(${an.size / ALLE})` }} /></div>
      <div className="grid gap-x-14 gap-y-10 pt-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-14 lg:pt-12">
        {GRUPPEN.map(([titel, punkte], g) => (
          <Auftritt key={titel} id={`${schluessel}-liste-${titel}`} verzug={(g % 2) * 0.08}>
            <fieldset>
              <legend className="flex w-full items-baseline justify-between pb-3 text-[1.35rem] font-bold tracking-[-0.02em] text-gray-950">{titel}</legend>
              {punkte.map((p) => (
                <label key={p} className="wi-abhaken"><input type="checkbox" checked={an.has(p)} onChange={() => schalten(p)} /><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.75" /><path pathLength="1" d="m8.2 14.6 3.9 3.8 7.7-8.2" /></svg><span>{p}</span></label>
              ))}
            </fieldset>
          </Auftritt>
        ))}
      </div>
    </Helles>
  );
};

export default Checkliste;
