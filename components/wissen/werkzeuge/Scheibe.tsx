// Blick von innen auf die Frontscheibe, gezeichnet im Maßstab 1 Einheit = 1 mm (Scheibe 1.400 × 780 mm). Jede Frage zeigt die
// Stelle, um die es geht: das Sichtfeld, den Rand, am Ende den Einschlag neben einer 10-Cent-Münze. Sieht alles gut aus, wird er
// ausgefüllt. Sichtfeld und Rand nach ADAC (Quellen im Artikel), Münze 19,75 mm, also knapp die 2 cm, ab denen die Scheibe neu muss.
import { useId } from 'react';
import type { Fragenstand } from './Fragenlauf';

const GLAS = 'M300 150 Q780 104 1260 150 Q1300 154 1318 194 L1474 830 Q1484 884 1430 892 Q780 960 130 892 Q76 884 86 830 L242 194 Q260 154 300 150Z';
const EINSCHLAG = { x: 985, y: 500 };
const SPRUENGE = [[0, 12], [47, 7], [96, 13], [141, 8], [188, 11], [232, 6], [281, 13], [326, 8]].map(([w, l]) => [Math.cos((w * Math.PI) / 180) * l, Math.sin((w * Math.PI) / 180) * l]);
const NAH = 9;

const Scheibe = ({ frage, gut }: Fragenstand) => {
  const id = useId();
  const nah = frage === 'groesse' || gut;
  // Sichtbar oder nicht regelt das Stylesheet: Ein `opacity: 0` am Element hielte der Prerender für eine steckengebliebene Einblendung.
  const zone = (an: boolean) => ({ className: 'wi-zone', 'data-an': an ? '' : undefined });
  const lauf = 'transform 1.2s cubic-bezier(.22, 1, .36, 1)';
  return (
    <svg viewBox="0 0 1560 1180" className="wi-dunkel block h-full w-full select-none" role="img" aria-label="Frontscheibe von innen mit einem Steinschlag rechts der Mitte">
      <defs>
        <clipPath id={`${id}g`}><path d={GLAS} /></clipPath>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa9e6" /><stop offset=".52" stopColor="#dce8f8" /><stop offset=".53" stopColor="#8d9bb0" /><stop offset="1" stopColor="#4b5a70" /></linearGradient>
      </defs>
      <g style={{ transform: nah ? `translate(${600 - EINSCHLAG.x * NAH}px, ${560 - EINSCHLAG.y * NAH}px) scale(${NAH})` : 'none', transition: lauf }}>
        <g clipPath={`url(#${id}g)`}>
          <rect x="60" y="90" width="1440" height="860" fill={`url(#${id}h)`} />
          <path d="M700 556 L860 556 L1300 960 L260 960Z" fill="#3c495d" />
          <path d="M776 566 L784 566 L800 950 L760 950Z" fill="#fff" opacity=".55" />
          <path d="M420 60 L620 60 L330 980 L60 980Z" fill="#fff" opacity=".1" />
          <g {...zone(frage === 'sicht')}><rect x="320" y="90" width="300" height="860" fill="#0a45a3" opacity=".62" /><text x="470" y="430" textAnchor="middle" className="wi-scheibentext">Sichtfeld<tspan x="470" dy="58">rund 30 cm</tspan></text></g>
          <path d={GLAS} fill="none" stroke="#0a45a3" strokeOpacity=".66" strokeWidth="200" {...zone(frage === 'rand')} />
          <text x="780" y="202" textAnchor="middle" {...zone(frage === 'rand')} className="wi-zone wi-scheibentext">10 cm bis zum Rand</text>
          <path d={GLAS} fill="none" stroke="#0b0f15" strokeWidth="44" />
        </g>
        <g transform={`translate(${EINSCHLAG.x} ${EINSCHLAG.y})`}>
          <g style={{ opacity: gut ? 0.12 : 1, transition: 'opacity 1.4s .9s ease-out' }}>
            {SPRUENGE.map(([x, y]) => <path key={x} d={`M0 0L${x.toFixed(2)} ${y.toFixed(2)}`} stroke="#33425c" strokeWidth="1.1" strokeLinecap="round" />)}
            <circle r="4.6" fill="#10151c" stroke="#33425c" strokeWidth="1.3" />
          </g>
          <circle r="42" fill="none" stroke="#fff" strokeWidth="7" {...zone(!nah)} />
        </g>
        <g fill="none" stroke="#0b0f15" strokeLinecap="round" strokeWidth="15"><path d="M250 912 L770 884" /><path d="M830 918 L1330 876" /></g>
        <g fill="none" stroke="#05070a"><circle cx="470" cy="1176" r="212" strokeWidth="42" /><path d="M262 1176 H678" strokeWidth="58" /></g>
      </g>
      <g {...zone(nah && !gut)} style={{ transitionDelay: nah ? '.7s' : '0s' }}>
        <circle cx="1010" cy="560" r={(19.75 / 2) * NAH - 5} fill="#d9b45b" stroke="#c39a3f" strokeWidth="10" />
        <text x="1010" y="580" textAnchor="middle" className="wi-scheibentext" style={{ fill: '#10151c' }}>10 ct</text>
        <text x="805" y="800" textAnchor="middle" className="wi-scheibentext" style={{ fill: '#10151c' }}>Einschlag und Münze im selben Maßstab</text>
      </g>
    </svg>
  );
};

export default Scheibe;
