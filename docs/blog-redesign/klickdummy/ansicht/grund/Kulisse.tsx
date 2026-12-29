// Dasselbe Foto noch einmal groß und durchscheinend hinter Text und Bild, wie hinter den Leistungen auf der Startseite.
// Gezeichnet vom Bauteil der Website (`PhotoBackdrop`): Es wartet, bis das Foto bereit ist, blendet beim Wechsel über und
// läuft radial ins Weiß aus. Hier kommen nur die Fläche und der Schleier für die Schrift dazu (stil/kulisse.css).
// Der Abschnitt darum braucht `wi-buehne`. Geladen wird das Foto erst, wenn der Abschnitt ins Fenster kommt.
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import PhotoBackdrop from '../../../../../components/PhotoBackdrop';

const Kulisse = ({ src, art }: { src: string; art?: 'start' | 'kopf' | 'breit' | 'grau' }) => {
  const flaeche = useRef<HTMLDivElement>(null);
  const da = useInView(flaeche, { once: true });
  return (
    <div ref={flaeche} aria-hidden="true" className="wi-kulisse" data-art={art}>
      <div className="wi-kulisse-stand"><PhotoBackdrop image={da ? src : null} mobil="stehend" className="" /></div>
    </div>
  );
};

export default Kulisse;
