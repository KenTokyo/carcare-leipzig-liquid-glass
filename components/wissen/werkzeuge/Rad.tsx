// Alufelge von vorn, gezeichnet im Maßstab 1 Einheit = 1 mm (18 Zoll). Hervorgehoben ist der Bereich der gewählten Stufe:
// `rand` = die äußeren 50 mm, `speichen` = alles weiter innen, `nabe` = Auflage und Schraubenlöcher (Quelle im Artikel).
import { useId } from 'react';

const [AUSSEN, INNEN, NABE] = [245, 195, 82];
const WINKEL = [0, 72, 144, 216, 288];
const SPEICHE = 'M-27 -58 L-17 -146 L-58 -224 L-22 -234 L0 -172 L22 -234 L58 -224 L17 -146 L27 -58Z';
/** Dieselbe Speiche, nur bis 50 mm vor den Außenrand. Ein Beschnitt per `clipPath` hinterließ feine Linien im Bild. */
const SPEICHE_INNEN = 'M-27 -58 L-17 -146 L-40.5 -190.7 A195 195 0 0 1 -8.1 -194.8 L0 -172 L8.1 -194.8 A195 195 0 0 1 40.5 -190.7 L17 -146 L27 -58Z';
const KRATZER = 'M150 184 l9 -5 l6 -8 l9 -4 l7 -9 l8 -4 M158 188 l8 -7 l10 -5 l6 -8';

const Rad = ({ stufe }: { stufe: string }) => {
  const id = useId();
  const zone = (name: string) => ({ className: 'wi-zone', 'data-an': stufe === name ? '' : undefined });
  const marke = (name: string, r: number, text: string) => (
    <g {...zone(name)}><path d={`M${r} 0 H352`} stroke="#fff" strokeWidth="3" /><circle cx={r} r="7" fill="#fff" /><text x="364" y="12" className="wi-scheibentext" style={{ fontSize: 36 }}>{text}</text></g>
  );
  return (
    <svg viewBox="-400 -350 960 700" className="wi-dunkel block h-full w-full select-none" role="img" aria-label="Alufelge von vorn mit einer Schramme am Rand">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7fb" /><stop offset=".5" stopColor="#b9c3d0" /><stop offset="1" stopColor="#8793a5" /></linearGradient>
      </defs>
      <circle r="322" fill="#05070a" />
      <circle r="300" fill="none" stroke="#1b222c" strokeWidth="3" />
      <circle r={AUSSEN} fill="#161c25" />
      <circle r="150" fill="none" stroke="#252e3b" strokeWidth="46" />
      <g fill={`url(#${id}m)`}>{WINKEL.map((w) => <path key={w} d={SPEICHE} transform={`rotate(${w})`} />)}</g>
      <circle r={AUSSEN - 12} fill="none" stroke={`url(#${id}m)`} strokeWidth="24" />
      <circle {...zone('rand')} r={(AUSSEN + INNEN) / 2} fill="none" stroke="#0a45a3" strokeOpacity=".7" strokeWidth={AUSSEN - INNEN} />
      <path d={KRATZER} fill="none" stroke="#0b0f15" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g {...zone('speichen')} fill="#0a45a3" fillOpacity=".82">{WINKEL.map((w) => <path key={w} d={SPEICHE_INNEN} transform={`rotate(${w})`} />)}</g>
      <circle r={NABE} fill={`url(#${id}m)`} />
      <circle {...zone('nabe')} r={NABE} fill="#0a45a3" fillOpacity=".82" />
      <g fill="#161c25">{WINKEL.map((w) => <circle key={w} cy="-56" r="10" transform={`rotate(${w + 36})`} />)}<circle r="31" /></g>
      {marke('rand', (AUSSEN + INNEN) / 2, '50\u00a0mm')}
      {marke('speichen', 128, 'nur Lack')}
      {marke('nabe', 68, 'tabu')}
    </svg>
  );
};

export default Rad;
