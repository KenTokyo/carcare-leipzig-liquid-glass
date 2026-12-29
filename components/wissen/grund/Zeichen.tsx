// Haken und Kreuz, die sich beim ersten Sehen zeichnen.
import { motion } from 'framer-motion';
import { SICHT, useStandSchon } from './Auftritt';

const Strich = ({ d, verzug }: { d: string; verzug: number }) => (
  <motion.path d={d} initial={useStandSchon() ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true, margin: SICHT }} transition={{ pathLength: { duration: 0.42, delay: verzug, ease: [0.4, 0, 0.2, 1] }, opacity: { duration: 0.01, delay: verzug } }} />
);

export const Haken = ({ className = 'h-6 w-6 text-blue-600', verzug = 0 }: { className?: string; verzug?: number }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`wi-haken shrink-0 ${className}`}><Strich d="m4.5 12.8 4.8 4.7L19.5 7" verzug={verzug} /></svg>
);
export const Kreuz = ({ className = 'h-6 w-6 text-gray-950', verzug = 0 }: { className?: string; verzug?: number }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`wi-haken shrink-0 ${className}`}><Strich d="m6.5 6.5 11 11" verzug={verzug} /><Strich d="m17.5 6.5-11 11" verzug={verzug + 0.16} /></svg>
);
