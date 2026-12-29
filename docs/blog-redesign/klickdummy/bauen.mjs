// Baut den Klick-Dummy „Wegweiser, Version 3“ als EINE Datei: output/blog-klickdummy/blog-klickdummy.html
//   npx tsx docs/blog-redesign/klickdummy/bauen.mjs
// `ansicht/` ist eine kleine React-App mit den echten Bauteilen der Website, `buehne/` der Rahmen mit der Leiste darunter.
// Dateien der Website werden nur GELESEN. Was in der Vorschau anders laufen muss (Adresse, Bilder, Versand), lenken
// `umlenken` (hier) und `ansicht/grund/umgebung.ts` um.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import webTailwind from '../../../tailwind.config.js';
import { bilderLaden } from './bilder.mjs';

const HIER = path.dirname(fileURLToPath(import.meta.url));
export const WURZEL = path.resolve(HIER, '../../..');
export const ZIEL = path.join(WURZEL, 'output/blog-klickdummy');
const schraeg = (p) => p.split(path.sep).join('/');
const ANSICHT = schraeg(path.join(HIER, 'ansicht'));

// `about:srcdoc` hat keine Adresse und keinen Verlauf. Die Bauteile der Website bekommen deshalb eigene (grund/ort.ts),
// und die Wissensseite steht schon unter ihrer künftigen Adresse.
const umlenken = {
  name: 'vorschau-umlenken',
  enforce: 'pre',
  transform(code, id) {
    const datei = schraeg(id.split('?')[0]);
    if (!/\.tsx?$/.test(datei) || datei.includes('/node_modules/') || datei.startsWith(ANSICHT)) return null;
    return code
      .replace(/\bwindow\.location\b/g, 'window.__ccOrt')
      .replace(/\bwindow\.history\b/g, 'window.__ccVerlauf')
      .replace(/(?<![.\w])history\.(replaceState|pushState)/g, 'window.__ccVerlauf.$1')
      .replaceAll('/autoaufbereitung-wissen', '/wissen');
  },
};

const tailwind = {
  ...webTailwind,
  content: [...webTailwind.content.map((c) => schraeg(path.join(WURZEL, c))), `${ANSICHT}/**/*.{ts,tsx}`],
};

const einbetten = (css) => css.replace(/url\((['"]?)(\/assets\/[^'")]+)\1\)/g, (_, __, datei) => {
  const typ = { woff2: 'font/woff2', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png' }[datei.split('.').pop()];
  return `url(data:${typ};base64,${readFileSync(path.join(WURZEL, 'public', datei)).toString('base64')})`;
});

const app = async () => {
  const { output } = [await build({
    root: ANSICHT,
    configFile: false,
    logLevel: 'error',
    publicDir: false,
    esbuild: { jsx: 'automatic' },
    css: { postcss: { plugins: [tailwindcss(tailwind), autoprefixer()] } },
    plugins: [umlenken],
    build: {
      write: false,
      target: 'es2022',
      cssCodeSplit: false,
      modulePreload: false,
      chunkSizeWarningLimit: 5000,
      rollupOptions: { input: `${ANSICHT}/start.tsx`, output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'ansicht.js' } },
    },
  })].flat()[0];
  return {
    js: output.find((o) => o.type === 'chunk').code,
    css: einbetten(output.filter((o) => o.fileName.endsWith('.css')).map((o) => String(o.source)).join('\n')),
  };
};

const suchindex = () => readFileSync(path.join(WURZEL, 'dist/suchindex.json'), 'utf8').replaceAll('/autoaufbereitung-wissen', '/wissen');
// In einem <script> darf kein „</script“ oder „<!--“ stehen: jedes „<“ wird im JSON als Zeichencode geschrieben.
const alsJson = (wert) => JSON.stringify(wert).replaceAll('<', '\\u003c');

export const bauen = async () => {
  const start = Date.now();
  const [{ js, css }, bilder] = await Promise.all([app(), bilderLaden(WURZEL)]);
  const ansicht = `<!doctype html><html lang="de-DE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Wissen | CarCare Center Leipzig</title><base href="https://www.carcare-center.de/wissen"><style>${css}</style></head><body><div id="root"></div><script type="application/json" id="cc-bilder">${alsJson(bilder)}</script><script type="application/json" id="cc-suchindex">${alsJson(suchindex())}</script><script>${js.replaceAll('</script', '<\\/script')}</script></body></html>`;
  const lies = (d) => readFileSync(path.join(HIER, 'buehne', d), 'utf8');
  const seite = lies('buehne.html')
    .replace('/*STIL*/', () => lies('buehne.css'))
    .replace('/*SCHRIFT*/', () => `@font-face{font-family:"Space Grotesk";src:url(data:font/woff2;base64,${readFileSync(path.join(WURZEL, 'public/assets/fonts/space-grotesk-latin.woff2')).toString('base64')}) format("woff2");font-weight:300 700}`)
    .replace('/*ANSICHT*/', () => alsJson(ansicht))
    .replace('/*SKRIPT*/', () => lies('buehne.js'));
  mkdirSync(ZIEL, { recursive: true });
  writeFileSync(path.join(ZIEL, 'blog-klickdummy.html'), seite);
  // Kurze Adresse: http://localhost:4401 (siehe LIESMICH) springt auf die Datei.
  writeFileSync(path.join(ZIEL, 'index.html'), '<!doctype html><html lang="de"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=blog-klickdummy.html"><title>Wissen, Vorschau Version 3</title></head><body><a href="blog-klickdummy.html">Zum Klick-Dummy</a></body></html>');
  const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;
  console.log(`output/blog-klickdummy/blog-klickdummy.html: ${mb(seite.length)} (Skript ${mb(js.length)}, Stil ${mb(css.length)}, ${Object.keys(bilder).length} Bilder) in ${((Date.now() - start) / 1000).toFixed(1)} s`);
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await bauen();
