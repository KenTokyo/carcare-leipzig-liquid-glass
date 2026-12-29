import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RUHIG } from './Auftritt';
import type { Hinweis as Meldung } from './klicks';

/** Kurze Meldung am unteren Rand, wenn etwas nicht zur Vorschau gehört. */
const Hinweis = () => {
  const [stand, setStand] = useState<(Meldung & { nr: number }) | null>(null);
  useEffect(() => {
    let uhr = 0;
    let nr = 0;
    const beiHinweis = (e: Event) => {
      const d = (e as CustomEvent<Meldung | string>).detail;
      nr += 1;
      setStand({ ...(typeof d === 'string' ? { text: d } : d), nr });
      window.clearTimeout(uhr);
      uhr = window.setTimeout(() => setStand(null), 5200);
    };
    window.addEventListener('vorschau:hinweis', beiHinweis);
    return () => { window.removeEventListener('vorschau:hinweis', beiHinweis); window.clearTimeout(uhr); };
  }, []);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-[6.2rem] z-[120] flex justify-center px-4 lg:bottom-8">
      <AnimatePresence mode="popLayout">
        {stand && (
          <motion.div key={stand.nr} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.35, ease: RUHIG }}
            className="pointer-events-auto flex max-w-[34rem] flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl bg-gray-950 px-5 py-3.5 text-[0.95rem] font-medium text-white shadow-[0_18px_44px_rgb(8_11_16/0.35)]">
            {stand.text}
            {stand.href && <a href={stand.href} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="font-bold text-blue-300 underline underline-offset-4">Auf der Website ansehen</a>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hinweis;
