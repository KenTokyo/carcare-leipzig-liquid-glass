// Prerender (SSG) — läuft als postbuild NACH `vite build`.
// Startet einen Vorschau-Server auf dem gebauten dist/, lädt jede Route in einem
// Headless-Browser (führt das echte JS aus -> SEOHead/JsonLd füllen das DOM) und
// speichert das fertig gerenderte HTML pro Route als statische Datei.
// So sehen JS-lose KI-/Suchmaschinen-Crawler Inhalt + Meta + JSON-LD im initialen HTML.
//
// Seit 2026-12-29 sieht auch der Besucher dieses HTML, bis die App es übernimmt (scripts/lib/erst-der-inhalt.mjs,
// lib/erstaufbau.ts). Nur die 404.html ist weiter allein für Leser ohne JavaScript da.
//
// Fehlerverhalten: Der Prerender darf einen (Vercel-)Deploy NICHT blockieren. Schlägt
// er fehl (z. B. Chromium startet nicht), läuft der Deploy mit der normalen Client-SPA
// weiter – aber mit unübersehbarer Warnung. Mit PRERENDER_STRICT=1 bricht er stattdessen
// hart ab (für lokale Prüfung / CI-Gates).
//
// Chromium: nutzt standardmäßig das von puppeteer gebündelte Chromium (funktioniert
// im Vercel-Build). Lokal kann via PUPPETEER_EXECUTABLE_PATH ein System-Chrome
// verwendet werden, um den Download zu sparen.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { preview } from 'vite';
import puppeteer from 'puppeteer';
import { getRoutes } from './routes.mjs';
import { DIST_ORDNER, MIT_ENTWUERFEN } from './lib/dist-ordner.mjs';
import { HERAUSLOESEN, startskript } from './lib/erst-der-inhalt.mjs';
import { SUCH_AUSZUG, entdopple, pruefeSuchindex } from './lib/suchindex.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, DIST_ORDNER);
const PORT = 4319;
/**
 * Harter Abbruch statt Warnung.
 *
 * AUF VERCEL IMMER. Die nicht-blockierende Philosophie war als Schutz vor einem
 * Deploy-Totalausfall gedacht. Tatsaechlich hat sie am 2026-09-02 einen wochenlangen
 * SEO-Totalausfall unsichtbar gemacht: Chromium startete nicht (fehlende
 * `libnspr4.so` im Build-Image), der Deploy wurde gruen, und die Seite ging als leere
 * SPA-Huelle live — kein JSON-LD, kein Text im ausgelieferten HTML. Ein gruener Deploy,
 * der die Crawlbarkeit still abschaltet, ist schlechter als ein roter, den jemand sieht.
 *
 * LOKAL WEITERHIN NUR WARNUNG, damit ein fehlendes Chromium auf einer
 * Entwicklungsmaschine nicht jeden Build blockiert.
 *
 * Unterschieden ueber `VERCEL` (setzt Vercel in jeder Buildumgebung), NICHT ueber
 * NODE_ENV: das steht auch bei einem lokalen Produktionsbuild auf "production" und
 * wuerde die beiden Faelle vermischen.
 */
const AUF_VERCEL = Boolean(process.env.VERCEL);
const STRICT = process.env.PRERENDER_STRICT === '1' || AUF_VERCEL;

const routes = getRoutes().map((r) => r.path);

/**
 * 404-SEITE (2026-10-17, Backlog R24). Vercel liefert fuer jede Adresse ohne Datei und ohne Regel die `404.html` aus
 * dem Ausgabeordner aus, mit Status 404. Fehlte sie, kam Vercels nackte Textseite „NOT_FOUND“ (79 Byte, keine
 * Navigation). Gerendert wird eine Adresse, die es nicht gibt; die App zeigt dort `NotFoundPage` mit Navbar und
 * Fusszeile. Kein Suchindex-Eintrag, kein Kanonisch-Link (eine 404-Seite hat keine bevorzugte Adresse), und kein
 * Sammel-Rewrite in `vercel.json`: Der gaebe Status 200 (Soft-404), siehe `generate-vercel-config.mjs`.
 */
const SEITE_404 = '/404';
if (routes.includes(SEITE_404)) throw new Error(`[prerender] ${SEITE_404} ist eine echte Route, die 404-Seite braucht einen anderen Pfad.`);

function outPathFor(route) {
  if (route === SEITE_404) return join(distDir, '404.html');
  return route === '/' ? join(distDir, 'index.html') : join(distDir, route, 'index.html');
}

// Fehler nicht verschlucken, aber den Deploy nicht abwürgen (außer im STRICT-Modus).
function bail(msg) {
  const bar = '='.repeat(66);
  console.error(
    `\n${bar}\n` +
      `[prerender] ${STRICT ? 'FEHLER' : 'WARNUNG'}: ${msg}\n` +
      (STRICT
        ? AUF_VERCEL
          ? '[prerender] Buildumgebung Vercel -> BUILD WIRD ABGEBROCHEN.\n' +
            '[prerender] Ohne Prerender ginge die Seite als leere SPA-Huelle live:\n' +
            '[prerender] kein JSON-LD, kein Text im ausgelieferten HTML.\n'
          : '[prerender] PRERENDER_STRICT=1 -> Build wird abgebrochen.\n'
        : '[prerender] Build läuft weiter mit normaler Client-SPA (ohne Prerender).\n' +
          '[prerender] Folge: Crawlbarkeit/GEO eingeschränkt, bis behoben.\n') +
      `${bar}\n`
  );
  process.exit(STRICT ? 1 : 0);
}

// whileInView-Reveals auslösen, damit auch below-the-fold-Inhalt im Snapshot steht.
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((res) => {
      let total = 0;
      const step = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        total += step;
        if (total >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          res();
        }
      }, 50);
    });
  });
  await new Promise((r) => setTimeout(r, 350));
}

const START = '/';
/** Was vor der App in welcher Reihenfolge lädt, je Art der Seite (lib/erst-der-inhalt.mjs). `null`: Der Inhalt bleibt nicht stehen. */
const artVon = (route) => (route === SEITE_404 ? null : route === START ? 'start' : /^\/wissen(\/|$)/.test(route) ? 'wissen' : 'seite');

/**
 * Der Besucher sieht den Snapshot. Nichts darf darin halb eingeblendet sein: Bis 2026-12-29 fehlten auf jeder Wissensseite 5 bis 8
 * Blöcke, solange die App nicht da war. Die Seite zeichnet sich deshalb gleich im Endzustand (`__CC_STANDBILD__`,
 * lib/erstaufbau.ts). Was trotzdem erst einblendet, wenn es im Fenster steht, wird hier noch einmal hineingeholt. Bleibt etwas
 * übrig, scheitert die Seite.
 */
async function allesSichtbar(page) {
  const rest = await page.evaluate(async () => {
    const offen = () => [...document.querySelectorAll('main [style*="opacity"]')].filter((e) => parseFloat(e.style.opacity) < 1);
    for (let i = 0; i < 60 && offen().length; i += 1) {
      offen()[0].scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise((r) => { setTimeout(r, 50); });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => { setTimeout(r, 150); });
    return offen().map((e) => e.dataset.auftritt ?? e.outerHTML.slice(0, 80));
  });
  if (rest.length) throw new Error(`${rest.length} Blöcke bleiben unsichtbar: ${rest.slice(0, 5).join(', ')}`);
}

/**
 * Dasselbe außerhalb des Wissensbereichs. Dort ist manches mit Absicht unsichtbar (zugeklappte Karten, spätere Schritte der
 * Abläufe), deshalb gilt: Nichts bewegt sich mehr, nichts steht halb eingeblendet da, und was einen Auftritt hat, hatte ihn. Die
 * Karten der Abläufe federn dem Scrollen nach, auch wenn Animationen abgeschaltet sind; bis 2026-12-29 standen sie im HTML mit 67
 * und 33 Prozent Deckkraft übereinander.
 *
 * GEWARTET WIRD AUF GEZEICHNETE BILDER, nicht nur auf die Uhr (2026-12-30): Die Baumaschine bei Vercel zeichnet die Startseite so
 * langsam, dass sie nach dem Zurückscrollen 550 ms lang nichts tat. Das galt als Ruhe, und live stand die Seite so im HTML, wie sie
 * ganz unten aussieht: Knopfleiste am Handy weg, Abläufe beim letzten Schritt. Hier am Rechner fiel es nie auf.
 */
async function stehtStill(page) {
  const halb = await page.evaluate(async () => {
    const bild = () => Promise.race([new Promise((r) => { requestAnimationFrame(r); }), new Promise((r) => { setTimeout(r, 5000); })]);
    window.scrollTo({ top: 0, behavior: 'instant' });
    const stand = () => [...document.querySelectorAll('#root [style]')].map((e) => e.getAttribute('style')).join('|');
    let vorher = '';
    for (let i = 0; i < 40 && vorher !== stand(); i += 1) {
      vorher = stand();
      // Vom Scrollen bis zum neuen Schritt eines Ablaufs vergehen drei Bilder: Ereignis, Messung, Zeichnen.
      for (let k = 0; k < 4; k += 1) await bild();
      await new Promise((r) => { setTimeout(r, 200); });
    }
    if (window.scrollY > 0) return ['die Seite steht nicht am Anfang'];
    if (vorher !== stand()) return ['die Seite kommt in 8 s nicht zur Ruhe'];
    const deckt = (e) => parseFloat(e.style.opacity);
    return [...document.querySelectorAll('#root [style*="opacity"]')].filter((e) => deckt(e) < 1 && (deckt(e) > 0 || e.closest('[data-auftritt]') === e)).map((e) => e.outerHTML.slice(0, 120));
  });
  if (halb.length) throw new Error(`${halb.length} Blöcke nicht im Endzustand: ${halb.slice(0, 5).join(', ')}`);
}

async function run() {
  if (!existsSync(join(distDir, 'index.html'))) {
    bail('dist/index.html fehlt – `vite build` hat keinen Output erzeugt.');
  }
  // Ein zweiter Lauf ueber dasselbe dist/ faende dort die fertige Startseite statt der leeren Vorlage (siehe `startseite` unten).
  if (readFileSync(join(distDir, 'index.html'), 'utf8').includes('<script data-inhalt-steht')) {
    console.error('[prerender] dist/ ist schon vorgerendert. Neu bauen: npm run build');
    process.exit(1);
  }

  let server;
  try {
    // Hier zeichnet immer die App selbst, nie ein älterer Snapshot (Vorschau-Plugin in vite.config.ts).
    process.env.CC_PRERENDER = '1';
    server = await preview({ root, preview: { port: PORT, strictPort: true } });
  } catch (err) {
    bail(`Vorschau-Server konnte nicht starten: ${err.message}`);
  }
  const base = `http://localhost:${PORT}`;
  const closeServer = () => new Promise((res) => server.httpServer.close(res));

  /**
   * ZWEI CHROMIUM-WEGE, bewusst getrennt.
   *
   * AUF VERCEL: `@sparticuz/chromium` statt des von puppeteer gebuendelten Browsers.
   * Grund steht im Build-Log vom 2026-09-02: Das gebuendelte Chromium liegt zwar
   * korrekt im Cache, startet aber nicht —
   *   "error while loading shared libraries: libnspr4.so: cannot open shared object file"
   * Dem Vercel-Build-Image fehlen die NSS/NSPR-Bibliotheken. Sie waren bis Node 14 im
   * Image enthalten und sind ab Node 18 entfernt, betreffen also alle heute
   * unterstuetzten Versionen. `@sparticuz/chromium` bringt einen Build mit, der ohne
   * diese Systembibliotheken auskommt.
   *
   * LOKAL UNVERAENDERT: Das Paket liefert ausschliesslich Linux-Binaries und ist auf
   * einer Windows- oder macOS-Maschine nutzlos. Dort bleibt es beim gebuendelten
   * Chromium bzw. an PUPPETEER_EXECUTABLE_PATH.
   *
   * ⚠️ VERSIONSPAARUNG IST EXAKT, NICHT UNGEFAEHR:
   *   @sparticuz/chromium 149.0.0  ->  Chromium 149
   *   puppeteer-core      25.1.0   ->  Chromium 149.0.7827.22
   * Das lokal genutzte `puppeteer` 25.3.0 faehrt dagegen Chromium 150 — deshalb ist
   * `puppeteer-core` in package.json OHNE Caret festgenagelt. Ein Minor-Sprung auf
   * 25.2 wuerde auf Chromium 150 zeigen und nicht mehr zum Sparticuz-Build passen.
   * Beim Anheben also BEIDE Pakete gemeinsam bewegen.
   */
  let browser;
  try {
    if (AUF_VERCEL) {
      const { default: chromium } = await import('@sparticuz/chromium');
      const { default: puppeteerCore } = await import('puppeteer-core');
      browser = await puppeteerCore.launch({
        headless: true,
        executablePath: await chromium.executablePath(),
        args: chromium.args,
      });
      console.log('[prerender] Chromium-Quelle: @sparticuz/chromium (Vercel-Build).');
    } else {
      browser = await puppeteer.launch({
        headless: true,
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });
    }
  } catch (err) {
    await closeServer();
    bail(`Headless-Chromium konnte nicht starten: ${err.message}`);
  }

  let ok = 0;
  const failed = [];
  /** Auszuege fuer die globale Suche, je Route einer (scripts/lib/suchindex.mjs). */
  const suchSeiten = [];
  /**
   * DIE STARTSEITE WIRD ZULETZT GESCHRIEBEN (2026-12-29). Der Vorschau-Server gibt jeder Route `dist/index.html` als
   * Ausgangsseite. Bis dahin muss das die leere Vorlage aus dem Bau bleiben: In der fertigen Startseite steht der Inhalt,
   * bevor die App laeuft, und der Prerender hielte sie fuer die fertig gezeichnete Unterseite.
   */
  let startseite = null;
  try {
    for (const route of [...routes, SEITE_404]) {
      const page = await browser.newPage();
      /**
       * Unbehandelte Ausnahmen der Seite als solche melden — und sofort.
       *
       * Ohne das endete jeder Renderfehler in „Waiting failed: 30000ms exceeded": 30
       * Sekunden Wartezeit je Route und eine Meldung, die die Ursache verschweigt.
       * Gemessen am 2026-09-03 beim Gegentest zu `ServiceLayout`, das bei fehlendem
       * Katalogeintrag bewusst wirft — die aussagekraeftige Fehlermeldung stand im
       * Browser und kam nirgends an.
       */
      const seitenfehler = new Promise((_, reject) => {
        page.once('pageerror', (e) => reject(new Error(`Unbehandelte Ausnahme der Seite: ${e.message}`)));
      });
      // Feuert die Ausnahme ERST, nachdem das Rennen unten entschieden ist (z. B. ein
      // Fehler nach erfolgreichem Render), stuende sie ohne Empfaenger da — Node beendet
      // den Prozess bei unbehandelten Rejections. Dieser Griff haelt sie behandelt,
      // ohne dem Rennen etwas zu nehmen.
      seitenfehler.catch(() => {});
      const art = artVon(route);
      try {
        // Preloader im Prerender hart aus. `evaluateOnNewDocument` laeuft VOR allen
        // Seitenskripten — also auch vor dem Inline-Script in index.html, das sonst
        // `html.cc-preloading` setzen wuerde. Folge waere ein deckendes Overlay im
        // Snapshot und ein `autoScroll()`, das die whileInView-Reveals hinter einer
        // Blende auslaesst.
        await page.evaluateOnNewDocument((standbild) => {
          window.__CC_NO_PRELOADER__ = true;
          window.__CC_STANDBILD__ = standbild;
        }, art !== null);
        await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        // Warten bis die App gerendert hat: #root hat Inhalt UND JSON-LD ist da.
        // Gegen `seitenfehler` gerennt, damit ein Renderfehler nicht als Zeitueberschreitung
        // maskiert wird, sondern mit seiner eigenen Meldung ankommt.
        await Promise.race([
          page.waitForFunction(
            () => {
              const rootEl = document.getElementById('root');
              const hasContent = !!(rootEl && rootEl.querySelector('h1, main, footer'));
              const hasJsonLd = !!document.querySelector('script[type="application/ld+json"]');
              return hasContent && hasJsonLd;
            },
            { timeout: 30000 }
          ),
          seitenfehler,
        ]);
        await autoScroll(page);
        if (art === 'wissen') await allesSichtbar(page);
        else if (art) await stehtStill(page);

        // Suchindex: aus derselben, fertig gerenderten und durchgescrollten Seite, die gleich als
        // HTML gespeichert wird. `u` aus der Routenliste, nicht aus `location` — so passt der
        // Eintrag garantiert zur Pruefung unten.
        if (route !== SEITE_404) suchSeiten.push({ ...(await page.evaluate(SUCH_AUSZUG)), u: route });

        // NUR DIE VORLAGE IN <body> (2026-10-16, Backlog R28). Portale rendern ausserhalb von #root direkt in <body>
        // (Stellen-Pop-up auf /karriere). Der Snapshot hielt das Pop-up mitten in seiner Einblend-Animation fest
        // (Deckkraft 0,22), und weil der Flash-Guard unten nur #root leert, blieb die Kopie beim Besucher fuer immer
        // stehen: nicht schliessbar, fing Taps ab, Layout-Sprung 0,14 bei 1024 × 700 (`npm run cls`). Deshalb uebernimmt
        // der Snapshot aus <body> nur, was die Vorlage `index.html` dort hat (`#cc-boot`, `#root`), dazu Skripte. Wer der
        // Vorlage ein weiteres Element direkt in <body> gibt, traegt seine id hier ein, sonst fehlt es im ausgelieferten HTML.
        const entfernt = await page.evaluate(() => {
          const VORLAGE = new Set(['root', 'cc-boot']);
          const weg = [];
          for (const el of [...document.body.children]) {
            if (VORLAGE.has(el.id) || el.tagName === 'SCRIPT') continue;
            weg.push(`${el.tagName.toLowerCase()}${el.getAttribute('aria-label') ? `[${el.getAttribute('aria-label')}]` : el.id ? `#${el.id}` : ''}`);
            el.remove();
          }
          return weg;
        });
        // REINER SCHMUCK OHNE INHALT (2026-12-29): Was `data-prerender="ohne"` traegt, bleibt im Snapshot leer. Im Wissensbereich
        // liegt hinter jedem Abschnitt dasselbe Foto noch einmal gross und durchscheinend. Im statischen HTML liesse es der
        // Browser alle auf einmal laden, bevor die App uebernimmt; sie laedt jedes erst, wenn sein Abschnitt ins Bild kommt.
        await page.evaluate(() => document.querySelectorAll('[data-prerender="ohne"]').forEach((el) => el.replaceChildren()));
        // Geschlossene FAQ-Antworten verbirgt erst der Browser des Besuchers. Mit `hidden` im HTML warfen KI-Leser sie weg (check-faq-html).
        await page.evaluate(() => document.querySelectorAll('.cc-faq-antwort > [hidden]').forEach((el) => el.removeAttribute('hidden')));
        if (entfernt.length) console.log(`[prerender] ${route}: ausserhalb von #root entfernt (Laufzeit-Reste): ${entfernt.join(', ')}`);

        // Der Inhalt bleibt stehen, bis die App ihn übernimmt (lib/erst-der-inhalt.mjs).
        // Nur die 404.html leert ihr `#root` sofort (Flash-Guard, bis 2026-12-29 auf fast jeder Seite): Für sie lohnt der Aufwand nicht,
        // und ohne ihn sähe man kurz den Snapshot, der dann verschwindet und neu einblendet. Leser ohne JavaScript behalten den Inhalt.
        const skripte = art
          ? await startskript(await page.evaluate(HERAUSLOESEN, art), art)
          : { kopf: '', ende: '<script data-prerender-guard>var r=document.getElementById("root");if(r)r.replaceChildren();</script>' };
        let html = await page.content();
        html = html.replace('</body>', () => `${skripte.ende}</body>`).replace('<link rel="stylesheet"', (link) => `${skripte.kopf}${link}`);
        // Laufzeit-Klassen aus dem <html>-Tag des Snapshots entfernen. Das sind Zustaende
        // aus DIESEM Headless-Lauf, die im ausgelieferten HTML nichts verloren haben:
        //
        // - `cc-preloading`: Guertel und Hosentraeger zum Guard oben. Landet der Name doch
        //   je im Snapshot (geaenderte Skript-Reihenfolge, manueller Lauf), waere im
        //   statischen HTML ein deckendes Overlay eingebacken.
        // - `lenis`, `lenis-smooth`, `lenis-scrolling`, …: setzt Lenis beim Initialisieren.
        //   Fachlich harmlos (die Lenis-CSS kommt erst mit dem Bundle, danach verwaltet
        //   Lenis die Klassen selbst neu), aber `lenis-scrolling` behauptet einen
        //   Scroll-Zustand, den es beim echten Seitenaufruf gar nicht gibt.
        //
        // Die Inline-Scripts bleiben unangetastet und entscheiden beim echten Aufruf normal.
        const RUNTIME_CLASSES = /^(cc-preloading|lenis(-.*)?)$/;
        html = html.replace(
          /(<html\b[^>]*\sclass=")([^"]*)(")/i,
          (_m, pre, classes, post) =>
            pre + classes.split(/\s+/).filter((c) => c && !RUNTIME_CLASSES.test(c)).join(' ') + post
        );
        // Ein danach leeres class="" ganz weglassen statt als Rest stehen zu lassen.
        html = html.replace(/(<html\b[^>]*?)\s+class=""/i, '$1');
        if (route === SEITE_404) {
          // Kanonisch-Link und og:url zeigten sonst auf den Renderpfad `/404`; die Datei steht aber fuer jede unbekannte
          // Adresse. Im Browser setzt SEOHead beides fuer den echten Pfad neu.
          html = html.replace(/<link[^>]*rel="canonical"[^>]*>\s*/i, '').replace(/<meta[^>]*property="og:url"[^>]*>\s*/i, '');
          // Die H1 setzt jedes Wort in ein eigenes <span> (`GanzwortTitel`), deshalb erst die Tags heraus.
          const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
          if (!/name="robots" content="noindex/i.test(html) || !/nicht gefunden/i.test(h1)) {
            throw new Error('404.html ohne noindex oder ohne Ueberschrift „nicht gefunden“ (NotFoundPage geaendert?)');
          }
        }
        const outPath = outPathFor(route);
        const fertig = `<!DOCTYPE html>\n${html.replace(/^<!DOCTYPE html>/i, '').trimStart()}`;
        mkdirSync(dirname(outPath), { recursive: true });
        if (route === START) startseite = fertig;
        else writeFileSync(outPath, fertig);
        ok += 1;
        console.log(`[prerender] ok  ${route}`);
      } catch (err) {
        failed.push(route);
        console.error(`[prerender] FEHLER ${route}: ${err.message}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
    await closeServer();
  }
  if (startseite) writeFileSync(outPathFor(START), startseite);

  console.log(`[prerender] Fertig: ${ok}/${routes.length + 1} Seiten als statisches HTML (${routes.length} Routen und 404.html).`);
  if (failed.length) {
    bail(`${failed.length} Route(n) fehlgeschlagen: ${failed.join(', ')}`);
  }

  // Suchindex pruefen und schreiben. Bricht den Build, wenn eine Seite fehlt oder (fast) keinen
  // Text hat — ein Index, der still Inhalt verliert, faende einfach nichts, und niemand merkte es.
  const suchFehler = pruefeSuchindex(suchSeiten, routes);
  if (suchFehler.length) bail(`Suchindex unvollstaendig: ${suchFehler.join(' · ')}`);
  const { seiten: indexSeiten, weg: doppelt } = entdopple(suchSeiten);
  const index = JSON.stringify({ v: 1, stand: new Date().toISOString(), seiten: indexSeiten });
  writeFileSync(join(distDir, 'suchindex.json'), index);
  // Kopie fuer den Dev-Server (der liefert `public/` aus, nicht `dist/`). In .gitignore wie
  // `public/sitemap.xml` — dort ist sie so aktuell wie der letzte Build.
  // Mit Artikelentwürfen nicht: `public/` wandert in jeden Build, auch in den ohne Entwürfe.
  if (!MIT_ENTWUERFEN) writeFileSync(join(root, 'public', 'suchindex.json'), index);
  const abschnitte = indexSeiten.reduce((n, x) => n + x.a.length, 0);
  const fragen = indexSeiten.reduce((n, x) => n + x.f.length, 0);
  console.log(`[prerender] Suchindex: ${indexSeiten.length} Seiten, ${abschnitte} Abschnitte, ${fragen} FAQ (${doppelt} Doppelte entfernt), ${(index.length / 1024).toFixed(0)} KB.`);
}

run().catch((err) => bail(`Unerwarteter Fehler: ${err.message}`));
