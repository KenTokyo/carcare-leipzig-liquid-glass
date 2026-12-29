import { existsSync } from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { DIST_ORDNER } from './scripts/lib/dist-ordner.mjs';

/** Worktrees anderer Claude-Code-Sessions in DIESEM Projekt, mit `/` getrennt (Pruefung siehe `server.watch`). */
const WORKTREES = path.resolve(__dirname, '.claude', 'worktrees').split(path.sep).join('/');

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        // Nutzt den vom Harness zugewiesenen Port (PORT), sonst Standard 3007.
        port: Number(process.env.PORT) || 3007,
        host: '0.0.0.0',
        /**
         * Arbeitsordner anderer Sessions NICHT beobachten (2026-10-19). Claude-Code-Sessions mit eigenem Worktree liegen in
         * `.claude/worktrees/` INNERHALB dieses Projekts, und Vite beobachtete sie mit (`.gitignore` gilt fuer den Beobachter
         * nicht). Baute dort eine Session, lud der Testtab hier bei jeder vorgerenderten Seite neu, zeitweise jede Sekunde,
         * und eine `tsconfig.json` dort leerte hier den Cache.
         * Geprueft wird gegen den absoluten Pfad DIESES Projekts, kein allgemeines Glob-Muster mit Doppelstern vor
         * `.claude/worktrees`: Laeuft ein Dev-Server in einem dieser Worktrees, soll er seine eigenen Dateien weiter
         * beobachten. Als Funktion statt Glob, weil Klammern im Projektpfad (andere Rechner) einen Glob brechen; `/` statt
         * `\` fuer Windows.
         */
        watch: {
          ignored: (datei: string) => {
            const pfad = datei.split(path.sep).join('/');
            return pfad === WORKTREES || pfad.startsWith(`${WORKTREES}/`);
          },
        },
      },
      plugins: [
        react(),
        {
          /**
           * Setzt `window.__CC_DEV__` ausschliesslich im Dev-Server (`apply: 'serve'`).
           *
           * Warum: Das Session-Gate des Preloaders (1x pro Session) ist in Produktion
           * richtig — beim Entwickeln macht es das Feature nach dem ersten Reload
           * unsichtbar. Mit diesem Flag laeuft der Preloader lokal bei jedem Reload,
           * waehrend der gebaute Output das Gate unveraendert behaelt.
           *
           * Bewusst KEIN `location.hostname === 'localhost'`-Test im Inline-Script:
           * Der wuerde auch `vite preview` und `scripts/prerender.mjs` (beide laufen auf
           * localhost) als "Entwicklung" einstufen — und damit liesse sich das echte
           * Produktionsverhalten nirgends mehr verifizieren.
           *
           * Einfuegen direkt nach <head>, damit das Flag VOR dem Gate-Script steht.
           */
          name: 'cc-preloader-dev-flag',
          apply: 'serve',
          transformIndexHtml(html: string) {
            return html.replace('<head>', '<head>\n  <script>window.__CC_DEV__ = true;</script>');
          },
        },
        {
          /**
           * `vite preview` wie der Server im Netz (2026-12-29): Jede Adresse bekommt IHR vorgerendertes HTML.
           *
           * Von sich aus gibt Vite für Adressen ohne Schrägstrich am Ende immer das HTML der Startseite heraus. Die
           * Messwerkzeuge sahen dadurch nie den echten ersten Aufruf einer Unterseite, und im Wissensbereich, wo der
           * ausgelieferte Inhalt stehen bleibt (lib/erstaufbau.ts), hätten sie das Neue gar nicht geprüft. Unbekannte
           * Adressen bekommen weiter die Startseite. Der Prerender schaltet es ab (`CC_PRERENDER`).
           */
          name: 'cc-vorschau-wie-im-netz',
          configurePreviewServer(server) {
            if (process.env.CC_PRERENDER) return;
            const dist = path.resolve(server.config.root, server.config.build.outDir);
            server.middlewares.use((anfrage, _antwort, weiter) => {
              const [pfad, suche] = (anfrage.url ?? '/').split('?');
              if (/^(\/[a-z0-9-]+)+$/.test(pfad) && existsSync(path.join(dist, pfad, 'index.html'))) anfrage.url = `${pfad}/index.html${suche ? `?${suche}` : ''}`;
              weiter();
            });
          },
        },
      ],
      build: {
        outDir: DIST_ORDNER,
        rollupOptions: {
          output: {
            /**
             * Vendor-Bibliotheken in eigene Chunks. Vorher lag alles in einem
             * 568-kB-Bundle (163 kB gzip), Vite warnte beim Build.
             *
             * Warum das hier relevant ist: Der Preloader haelt so lange, bis React
             * gebootet hat. Kuerzere Parse-/Compile-Zeit heisst also direkt kuerzere
             * wahrgenommene Wartezeit — und schuetzt das LCP-Ziel aus
             * SEO-GEO-STANDARDS.md §2.2. Zusaetzlich bleiben React & Co. ueber Deploys
             * hinweg im Browser-Cache, weil sich ihr Chunk-Hash nicht mehr aendert,
             * sobald nur App-Code angefasst wird.
             *
             * BEWUSST kein route-level `React.lazy`: Das waere wirkungsvoller, wuerde
             * aber mit scripts/prerender.mjs kollidieren (jede Route muesste ihren
             * Chunk erst nachladen, bevor der Snapshot steht). Einzige Ausnahme seit
             * 2026-12-29 ist der Wissensbereich, und auch er ohne `React.lazy`: Sein Paket ist
             * da, bevor gezeichnet wird (lib/wissenPaket.ts).
             *
             * Funktionsform statt Objektform `{ react: ['react','react-dom'] }`: Die
             * Objektform matcht Einstiegs-Module, und `index.tsx` importiert
             * `react-dom/client` — ein anderer Einstieg als `react-dom`. Ergebnis war ein
             * 3,8-kB-Alibi-Chunk, waehrend react-dom im Hauptbundle blieb (gemessen).
             * Der Pfad-Match unten erwischt das Paket unabhaengig vom Einstiegspunkt.
             */
            manualChunks(id) {
              if (!id.includes('node_modules')) return;
              if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
              // framer-motion v12 liefert Teile ueber motion-dom / motion-utils aus.
              if (/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion';
              if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) return 'icons';
              if (/[\\/]node_modules[\\/]lenis[\\/]/.test(id)) return 'scroll';
            },
          },
        },
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        // Artikelentwürfe (data/wissen/beitraege/index.ts). Ohne den Schalter fallen sie beim Bündeln ganz heraus.
        'process.env.WISSEN_ENTWUERFE': JSON.stringify(process.env.WISSEN_ENTWUERFE ?? '')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
