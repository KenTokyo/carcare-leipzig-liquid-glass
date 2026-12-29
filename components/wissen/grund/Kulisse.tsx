// Dasselbe Foto noch einmal groß und durchscheinend hinter Text und Bild, wie hinter den Leistungen auf der Startseite.
// Gezeichnet vom Bauteil der Website (`PhotoBackdrop`): Es wartet, bis das Foto bereit ist, blendet beim Wechsel über und
// läuft radial ins Weiß aus. Hier kommen nur die Fläche und der Schleier für die Schrift dazu (styles/wissen/kulisse.css).
// Der Abschnitt darum braucht `wi-buehne`. Geladen wird das Foto erst, wenn der Abschnitt ins Fenster kommt.
//
// AUSNAHME IST DER KOPF DER SEITE (seit 2026-12-29): Dort gehört es zum ersten Eindruck und steht schon im ausgelieferten HTML,
// dieselbe Datei wie das Foto davor (scripts/lib/erst-der-inhalt.mjs). Vorher kam es am Handy mit schwachem Netz erst mit der App,
// nach 3,4 statt 1,6 s, und Google zählte diese Zeit, weil es das größte Element im Fenster ist.
import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import PhotoBackdrop from '../../PhotoBackdrop';
import { handyfassung, type Foto } from '../../../data/wissen/bilder';
import { standSchon } from '../../../lib/erstaufbau';

/** `data-prerender="ohne"`: Weiter unten Schmuck, der im vorgerenderten HTML nur Ladezeit kostete (scripts/prerender.mjs). */
const Kulisse = ({ foto, art }: { foto: Foto; art?: 'start' | 'kopf' | 'breit' | 'grau' }) => {
  const flaeche = useRef<HTMLDivElement>(null);
  const oben = art === 'start' || art === 'kopf';
  const [steht] = useState(() => oben && standSchon());
  const da = useInView(flaeche, { once: true, initial: steht });
  // Dieselbe Datei wie das Foto im Vordergrund (`Bild`), sonst lüde das Telefon beide Fassungen.
  const [telefon] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const datei = telefon ? handyfassung(foto) : foto.src;
  return (
    <div ref={flaeche} aria-hidden="true" data-prerender={oben ? undefined : 'ohne'} className="wi-kulisse" data-art={art}>
      <div className="wi-kulisse-stand"><PhotoBackdrop image={da ? datei : null} steht={steht} mobil="stehend" className="" /></div>
    </div>
  );
};

export default Kulisse;
