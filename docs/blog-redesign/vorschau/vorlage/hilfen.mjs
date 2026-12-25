// Kleine Helfer für alle Vorlagen: Maskierung, geschützte Leerzeichen, Symbole, Bilder.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const SYMBOL_ORDNER = path.join(path.dirname(require.resolve('lucide-react/package.json')), 'dist/esm/icons');

export const LIVE = 'https://www.carcare-center.de';
export const TELEFON = '0341 - 261 77 90';
const NBSP = '\u00a0';

const maske = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/** Text für HTML: maskiert und mit geschützten Leerzeichen nach Stilblatt 5. */
export const t = (s) => String(s)
  .replace(/[&<>"]/g, (z) => maske[z])
  .replace(/(\d) (m²|µm|€|%|km|mm|cm|Uhr|Min\.|Wochen|Artikel|Fragen)(?![\p{L}])/gu, `$1${NBSP}$2`)
  .replace(/z\. ?B\./g, `z.${NBSP}B.`)
  .replace(/§ (\d)/g, `§${NBSP}$1`);

const zwischenspeicher = new Map();
/** Symbol aus lucide-react (dieselbe Bibliothek wie die Website) als eingebettetes SVG. */
export const symbol = (name, groesse = 20, extra = '') => {
  if (!zwischenspeicher.has(name)) {
    const quelle = readFileSync(path.join(SYMBOL_ORDNER, `${name}.js`), 'utf8');
    const roh = quelle.match(/const __iconNode = (\[[\s\S]*?\]);\n/);
    if (!roh) throw new Error(`Symbol fehlt: ${name}`);
    const knoten = new Function(`return ${roh[1]}`)();
    zwischenspeicher.set(name, knoten.map(([tag, a]) => `<${tag} ${Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join(''));
  }
  return `<svg class="sym" width="${groesse}" height="${groesse}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra ? ` ${extra}` : ''}>${zwischenspeicher.get(name)}</svg>`;
};

/** Bild mit Maßen gegen Layout-Sprünge. `masse` füllt bauen.mjs nach der Umrechnung. */
export const masse = {};
export const bild = (id, { klasse = '', sofort = false, groessen = '100vw', leer = false } = {}) => {
  const m = masse[id];
  if (!m) throw new Error(`Bild fehlt: ${id}`);
  return `<img${klasse ? ` class="${klasse}"` : ''} src="${m.src}"${m.srcset ? ` srcset="${m.srcset}" sizes="${groessen}"` : ''} width="${m.b}" height="${m.h}" alt="${leer ? '' : t(m.alt)}" style="object-position:${m.fokus}" decoding="async" ${sofort ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
};

export const plakette = (art) => `<span class="plakette plakette--${art}" lang="en" aria-hidden="true">${art === 'care' ? 'Care' : 'Repair'}</span>`;

/** Pfeil in der weißen Aussparung unten rechts: dieselbe Form wie der Navigationsreiter der Website. */
export const kerbe = (zeichen = 'arrow-right') => `<span class="kerbe" aria-hidden="true"><i>${symbol(zeichen, 20)}</i></span>`;

/** Verweis auf die echte Website (öffnet außerhalb der Vorschau). */
export const live = (pfad, text, klasse = 'link') => `<a class="${klasse}" href="${LIVE}${pfad}" target="_blank" rel="noopener">${text}</a>`;

export const datum = (iso) => {
  const [j, m, d] = iso.split('-').map(Number);
  const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  return `${d}.${NBSP}${MONATE[m - 1]} ${j}`;
};
