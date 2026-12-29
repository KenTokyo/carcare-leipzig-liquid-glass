/**
 * Zeichnet den maßstäblichen Schnitt durch den Lackaufbau mit dem Kratzer als SVG-Text. Reine Funktion, ohne DOM.
 * Schichtdicken, Farben und Quelle: data/wissen/werkzeuge.ts.
 */
import { SCHICHTEN, stufeZu } from '../../../data/wissen/werkzeuge';

type Punkt = [number, number];
interface Lage { id: string; name: string; wert: string; farbe: string; z0: number; z1: number }

const r = (n: number) => Math.round(n * 10) / 10;
const punkte = (liste: Punkt[]) => liste.map(([x, y]) => `${r(x)},${r(y)}`).join(' ');

/** Mischt zwei Hex-Farben; `anteil` 0 = a, 1 = b. */
const mische = (a: string, b: string, anteil: number) => {
  const zahl = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [zahl(a), zahl(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * anteil).toString(16).padStart(2, '0')).join('')}`;
};

/** Fester Zufall: Die Effektpigmente liegen bei jedem Zeichnen gleich. */
const FLITTER = Array.from({ length: 90 }, (_, i) => {
  const z = (n: number) => { const s = Math.sin((i + 1) * n) * 43758.5453; return s - Math.floor(s); };
  return [z(12.9898), z(78.233), 0.5 + z(39.425) * 0.9, 0.25 + z(94.673) * 0.6];
});

/** b/h in px, tiefe in µm (0–125), farbe als Hex, haar = Vergleichskreis zeigen, marke = eindeutiger Zusatz für die ids. */
export const zeichne = ({ b, h, tiefe, farbe, haar = false, marke }: { b: number; h: number; tiefe: number; farbe: string; haar?: boolean; marke: string }): string => {
  const eng = b < 430;
  const beschriftung = eng ? 100 : 128;
  const [tx, ty] = eng ? [36, -27] : [66, -48];
  const x0 = 1;
  const x1 = b - beschriftung - tx - 10;
  const y0 = -ty + 6;
  const gesamt = SCHICHTEN.reduce((s, l) => s + l.dicke, 0);
  const m = (h - y0 - 4) / gesamt; // px je µm
  const mitte = x0 + (x1 - x0) * (eng ? 0.56 : 0.6);
  const d = Math.max(0, tiefe) * m;
  const halb = d > 0 ? 3 + d * 0.24 : 0;
  const breiteBei = (z: number) => (d > 0 && z < d ? halb * (1 - z / d) : 0);
  const aktiv = stufeZu(tiefe).id;

  let z = 0;
  const lagen: Lage[] = SCHICHTEN.map((s) => {
    const l = { id: s.id, name: s.name, wert: s.wert, farbe: s.farbe ?? farbe, z0: z, z1: z + s.dicke * m };
    z = l.z1;
    return l;
  });
  const unten = z;

  // Vorderseite je Schicht, mit Kerbe
  const vorn = lagen.map((l): Punkt[][] => {
    const oben = breiteBei(l.z0);
    if (d <= l.z0 || oben === 0) return [[[x0, l.z0], [x1, l.z0], [x1, l.z1], [x0, l.z1]]];
    if (d >= l.z1) {
      const u = breiteBei(l.z1);
      return [
        [[x0, l.z0], [mitte - oben, l.z0], [mitte - u, l.z1], [x0, l.z1]],
        [[mitte + oben, l.z0], [x1, l.z0], [x1, l.z1], [mitte + u, l.z1]],
      ];
    }
    return [[[x0, l.z0], [mitte - oben, l.z0], [mitte, d], [mitte + oben, l.z0], [x1, l.z0], [x1, l.z1], [x0, l.z1]]];
  });
  const y = (liste: Punkt[]): Punkt[] => liste.map(([px, py]) => [px, py + y0]);

  const flaeche = (l: Lage, seite = false) => {
    if (l.id === 'klarlack') return seite ? `url(#glas-s-${marke})` : `url(#glas-${marke})`;
    if (l.id === 'blech') return seite ? '#8f9aa7' : `url(#blech-${marke})`;
    return seite ? mische(l.farbe, '#0a0f16', 0.42) : l.farbe;
  };
  const front = lagen.map((l, i) => vorn[i].map((p) => `<polygon points="${punkte(y(p))}" fill="${flaeche(l)}"/>`).join('')).join('');
  const seite = lagen.map((l) => `<polygon points="${punkte(y([[x1, l.z0], [x1 + tx, l.z0 + ty], [x1 + tx, l.z1 + ty], [x1, l.z1]]))}" fill="${flaeche(l, true)}"/>`).join('');

  // Oberseite: Man sieht durch den Klarlack auf den Farbton.
  const deckel: Punkt[] = [[x0, 0], [x1, 0], [x1 + tx, ty], [x0 + tx, ty]];
  const flitter = FLITTER.map(([u, v, g, o]) => `<circle cx="${r(x0 + u * (x1 - x0) + v * tx)}" cy="${r(y0 + v * ty)}" r="${r(g)}" opacity="${r(o)}"/>`).join('');

  // Innenwand der Kerbe: Jede angeschnittene Schicht zeigt dort ihre Farbe.
  let kerbe = '';
  if (d > 0) {
    const wand = lagen.filter((l) => l.z0 < d).map((l) => {
      const bis = Math.min(l.z1, d);
      const [a, c] = [mitte - breiteBei(l.z0), mitte - breiteBei(bis)];
      const ton = l.id === 'klarlack' ? mische(farbe, '#dfeaff', 0.55) : l.id === 'blech' ? '#eef3f8' : mische(l.farbe, '#0a0f16', 0.16);
      return `<polygon points="${punkte(y([[a, l.z0], [c, bis], [c + tx, bis + ty], [a + tx, l.z0 + ty]]))}" fill="${ton}"/>`;
    }).join('');
    kerbe = `<clipPath id="kerbe-${marke}"><polygon points="${punkte(y([[mitte - halb, 0], [mitte, d], [mitte + halb, 0]]))}"/><polygon points="${punkte(y([[mitte - halb, 0], [mitte + halb, 0], [mitte + halb + tx, ty], [mitte - halb + tx, ty]]))}"/></clipPath>
<g clip-path="url(#kerbe-${marke})"><rect width="${b}" height="${h}" fill="#141b23"/>${wand}</g>
<path d="M${r(mitte - halb)} ${r(y0)}l${tx} ${ty}M${r(mitte + halb)} ${r(y0)}l${tx} ${ty}" stroke="#fff" stroke-opacity=".55" fill="none"/>
<path d="M${r(mitte - halb)} ${r(y0)}L${r(mitte)} ${r(d + y0)}L${r(mitte + halb)} ${r(y0)}" stroke="#fff" stroke-opacity=".5" fill="none" stroke-linejoin="round"/>`;
  }

  const text = lagen.map((l) => {
    const cy = (l.z0 + l.z1) / 2 + y0 + ty / 2;
    const sx = x1 + tx + 10;
    return `<g class="lage${l.id === aktiv ? ' lage--an' : ''}"><path d="M${r(x1 + tx / 2)} ${r(cy)}H${r(sx - 3)}"/><text x="${r(sx)}" y="${r(cy - 2)}">${l.name}</text><text class="wert" x="${r(sx)}" y="${r(cy + 12)}">${l.wert.replace(' µm', '\u00a0µm')}</text></g>`;
  }).join('');

  let haarkreis = '';
  if (haar) {
    const rad = 35 * m;
    const hx = x0 + rad + 6;
    haarkreis = `<g class="haar"><circle cx="${r(hx)}" cy="${r(y0 + rad)}" r="${r(rad)}"/><text x="${r(hx)}" y="${r(y0 + rad - 3)}">Haar</text><text x="${r(hx)}" y="${r(y0 + rad + 13)}">70\u00a0µm</text></g>`;
  }

  return `<defs>
<linearGradient id="glas-${marke}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff" stop-opacity=".62"/><stop offset=".25" stop-color="#cfe2ff" stop-opacity=".34"/><stop offset="1" stop-color="#a9c8f5" stop-opacity=".3"/></linearGradient>
<linearGradient id="glas-s-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe2ff" stop-opacity=".3"/><stop offset="1" stop-color="#8fb3e6" stop-opacity=".22"/></linearGradient>
<linearGradient id="blech-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9e1e9"/><stop offset=".35" stop-color="#a7b3c0"/><stop offset=".6" stop-color="#d4dce5"/><stop offset="1" stop-color="#94a1b0"/></linearGradient>
<linearGradient id="lack-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mische(farbe, '#ffffff', 0.16)}"/><stop offset=".55" stop-color="${farbe}"/><stop offset="1" stop-color="${mische(farbe, '#0a0f16', 0.34)}"/></linearGradient>
<linearGradient id="glanz-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="deckel-${marke}"><polygon points="${punkte(y(deckel))}"/></clipPath>
</defs>
${seite}${front}
<g clip-path="url(#deckel-${marke})"><polygon points="${punkte(y(deckel))}" fill="url(#lack-${marke})"/><g fill="#fff">${flitter}</g><polygon points="${punkte(y([[x0 + (x1 - x0) * 0.08, 0], [x0 + (x1 - x0) * 0.34, 0], [x0 + (x1 - x0) * 0.34 + tx, ty], [x0 + (x1 - x0) * 0.08 + tx, ty]]))}" fill="url(#glanz-${marke})"/></g>
<path d="M${r(x0)} ${r(y0)}l${tx} ${ty}H${r(x1 + tx)}L${r(x1)} ${r(y0)}Z" stroke="#fff" stroke-opacity=".5" fill="none" stroke-linejoin="round"/>
${kerbe}
<path d="M${r(x0)} ${r(unten + y0)}H${r(x1)}l${tx} ${ty}" stroke="#fff" stroke-opacity=".3" stroke-dasharray="5 4" fill="none"/>
${haarkreis}${text}`;
};
