#!/usr/bin/env node
/**
 * Artikelentwürfe in der echten Seite ansehen.
 *   npm run wissen-entwuerfe                 baut die Website samt Entwürfen nach dist-entwuerfe/ und zeigt sie
 *   npm run wissen-entwuerfe -- --bauen      baut nur
 *   npm run wissen-entwuerfe -- --ansehen    zeigt nur, was schon gebaut ist: http://localhost:4403/wissen
 *
 * `dist/` bleibt dabei unberührt, hochgeladen wird nichts. Welcher Artikel Entwurf ist, steht in data/wissen/beitraege/index.ts.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 4403;
const umgebung = { ...process.env, WISSEN_ENTWUERFE: '1' };
const nur = (was) => process.argv.includes(`--${was}`);

if (!nur('ansehen')) {
  const bau = spawnSync('npm run build', { cwd: wurzel, env: umgebung, stdio: 'inherit', shell: true });
  if (bau.status) process.exit(bau.status);
}
if (!nur('bauen')) {
  if (!existsSync(path.join(wurzel, 'dist-entwuerfe/index.html'))) { console.error('[wissen-entwuerfe] Noch nicht gebaut: npm run wissen-entwuerfe'); process.exit(1); }
  console.log(`\nDie Website mit den Entwürfen: http://localhost:${PORT}/wissen  (beenden mit Strg + C)\n`);
  spawnSync(process.execPath, [path.join(wurzel, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: wurzel, env: umgebung, stdio: 'inherit' });
}
