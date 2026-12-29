// Blatt von unten für das Handy: Ziehen, Tippen daneben und Escape schließen es.
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { X } from 'lucide-react';
import { getLenis } from '../../../../../hooks/useSmoothScroll';

const Blatt = ({ offen, schliessen, name, children }: { offen: boolean; schliessen: () => void; name: string; children: ReactNode }) => {
  const ziehen = useDragControls();
  const knopf = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!offen) return;
    const lenis = getLenis();
    const vorher = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    const beiTaste = (e: KeyboardEvent) => { if (e.key === 'Escape') schliessen(); };
    document.addEventListener('keydown', beiTaste);
    const uhr = window.setTimeout(() => knopf.current?.focus({ preventScroll: true }), 80);
    return () => {
      window.clearTimeout(uhr);
      document.removeEventListener('keydown', beiTaste);
      document.body.style.overflow = '';
      lenis?.start();
      vorher?.focus?.({ preventScroll: true });
    };
  }, [offen, schliessen]);

  return createPortal(
    <AnimatePresence>
      {offen && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={name}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={schliessen} className="absolute inset-0 bg-[rgb(var(--cc-carbon-rgb)/0.5)]" />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 330, damping: 36, mass: 0.9 }}
            drag="y" dragListener={false} dragControls={ziehen} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.9 }}
            onDragEnd={(_, i) => { if (i.offset.y > 110 || i.velocity.y > 600) schliessen(); }}
            className="absolute inset-x-0 bottom-0 flex max-h-[88%] flex-col rounded-t-[1.75rem] bg-white shadow-[0_-20px_60px_rgb(8_11_16/0.28)]"
          >
            <div onPointerDown={(e) => ziehen.start(e)} className="relative flex touch-none items-center justify-between px-6 pb-2 pt-6">
              <span aria-hidden="true" className="absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-gray-200" />
              <p className="text-lg font-bold tracking-tight text-gray-950">{name}</p>
              <button ref={knopf} type="button" onClick={schliessen} aria-label="Schließen" className="-mr-2 grid h-11 w-11 place-items-center rounded-full bg-gray-50 text-gray-950"><X size={20} /></button>
            </div>
            <div data-lenis-prevent className="overflow-y-auto overscroll-contain px-6 pb-9">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default Blatt;
