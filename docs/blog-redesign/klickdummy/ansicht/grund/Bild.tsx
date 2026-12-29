import KiMarke from '../../../../../components/KiMarke';
import type { Foto } from './inhalt';

/** Foto mit festem Seitenverhältnis. `KiMarke` zeigt die Herkunft, sobald eine Aufnahme sie braucht. */
const Bild = ({ foto, className = '', zoom = false, daten = {} }: { foto: Foto; className?: string; zoom?: boolean; daten?: Record<string, string> }) => (
  <span className={`wi-foto relative block overflow-hidden ${className}`} {...daten}>
    <img src={foto.src} alt={foto.alt} style={{ objectPosition: foto.fokus }} className={`absolute inset-0 h-full w-full object-cover ${zoom ? 'wi-zoom' : ''}`} decoding="async" />
    <KiMarke quelle={foto.src} />
  </span>
);

export default Bild;
