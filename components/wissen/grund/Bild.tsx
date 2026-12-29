import type { ImgHTMLAttributes } from 'react';
import KiMarke from '../../KiMarke';
import { handyfassung, type Foto } from '../../../data/wissen/bilder';

/**
 * Nur die Aufnahme, ohne Rahmen. Telefone bekommen ihre eigene, kleinere Datei. Geladen wird erst in der Nähe des
 * Fensters; `eilig` ist das große Bild am Seitenanfang, das der Besucher zuerst sieht. Es wird mit seiner Zeile zusammen
 * gezeichnet (`sync`), sonst wäre es für ein, zwei Bilder leer, wenn die App den ausgelieferten Inhalt übernimmt.
 */
export const Aufnahme = ({ foto, eilig = false, ...rest }: { foto: Foto; eilig?: boolean } & ImgHTMLAttributes<HTMLImageElement>) => {
  const klein = handyfassung(foto);
  return (
    <picture className="contents">
      {klein !== foto.src && <source media="(max-width: 767px)" srcSet={klein} />}
      <img src={foto.src} alt={foto.alt} width={foto.breite} height={foto.hoehe} loading={eilig ? 'eager' : 'lazy'} fetchPriority={eilig ? 'high' : undefined} decoding={eilig ? 'sync' : 'async'} {...rest} />
    </picture>
  );
};

/** Foto mit festem Seitenverhältnis. `KiMarke` zeigt die Herkunft, sobald eine Aufnahme sie braucht. */
const Bild = ({ foto, className = '', zoom = false, eilig = false, daten = {} }: { foto: Foto; className?: string; zoom?: boolean; eilig?: boolean; daten?: Record<string, string> }) => (
  <span className={`wi-foto relative block overflow-hidden ${className}`} {...daten}>
    <Aufnahme foto={foto} eilig={eilig} style={{ objectPosition: foto.fokus }} className={`absolute inset-0 h-full w-full object-cover ${zoom ? 'wi-zoom' : ''}`} />
    <KiMarke quelle={foto.src} />
  </span>
);

export default Bild;
