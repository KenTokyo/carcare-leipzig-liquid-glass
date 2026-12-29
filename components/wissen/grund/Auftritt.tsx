// Einblendung beim ersten Sehen, wie auf den Seiten der Website. Was schon einmal da war, steht beim Zurückkommen sofort:
// Sonst fände das Foto, das in seine Zeile zurückwächst, dort nichts vor. Auch alles oberhalb des Fensters gilt als gesehen:
// Wer über das Verzeichnis nach unten springt und hochscrollt, trifft auf fertigen Inhalt statt auf leere Flächen.
// Dasselbe gilt für alles, was schon vor der App im Fenster stand (`data-auftritt`, lib/erstaufbau.ts).
import { createContext, useContext, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { standSchon } from '../../../lib/erstaufbau';

const gesehen = new Set<string>();
export const SICHT = '30000px 0px -8% 0px';
export const RUHIG: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Stand der umgebende Block schon vor der App da? */
export const Stand = createContext(false);
/** Für alles, was sich darin selbst zeichnet: Es beginnt dann fertig. Was erst später dazukommt, zeichnet sich wie immer. */
export const useStandSchon = () => useContext(Stand) && standSchon();

const Auftritt = ({ id, children, className, verzug = 0, hub = 26 }: { id: string; children: ReactNode; className?: string; verzug?: number; hub?: number }) => {
  const [stand] = useState(() => standSchon(id));
  return (
    <motion.div
      data-auftritt={id}
      className={className}
      initial={gesehen.has(id) || stand ? false : { opacity: 0, y: hub }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: SICHT }}
      transition={{ duration: 0.8, delay: verzug, ease: RUHIG }}
      onViewportEnter={() => gesehen.add(id)}
    >
      <Stand value={stand}>{children}</Stand>
    </motion.div>
  );
};

export default Auftritt;
