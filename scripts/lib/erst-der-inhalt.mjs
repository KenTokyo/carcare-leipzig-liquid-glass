/**
 * Alle Seiten im ausgelieferten HTML: erst der Inhalt, dann die App (Gegenstück im Browser: lib/erstaufbau.ts).
 *
 * WARUM EINE EIGENE REIHENFOLGE: Der Text steht fertig im HTML, die App wiegt 278 KB. Lädt alles zugleich, teilen sich das
 * große Foto, die App und die Fotos weiter unten die Leitung. Auf der Übersicht war das Foto am Telefon mit schwachem Netz
 * erst nach 3,9 s da, erlaubt sind 2,5 (SEO-GEO-STANDARDS.md 2.2). `fetchpriority` allein genügt nicht: Bei `modulepreload`
 * beachtet Chrome es nicht (gemessen 2026-12-29).
 *
 * STARTSEITE (seit 2026-12-29, größtes Element dort 11,8 → 2,3 s, docs/startseite-ladezeit/):
 *  - MIT VORHANG, also beim ersten Aufruf. Der Vorhang verdeckt alles bis auf das Foto, das durch ihn scheint. Bis die App da
 *    ist, zeichnet der Browser deshalb nur dieses Foto (`data-hinter-vorhang`), sonst ordnete er für nichts die ganze Seite an
 *    und der Vorhang ginge später auf. Die Regel dazu steht im <head>: Ein Skript am Ende der Seite kommt dafür zu spät.
 *    Kommt die App nicht an, geht der Vorhang auf, und der Inhalt ist lesbar.
 *  - OHNE VORHANG (zweiter Besuch, Neuladen, Link auf einen Abschnitt) steht der Inhalt da wie im Wissensbereich.
 *
 * ÜBRIGE SEITEN (`seite`, seit 2026-12-29, docs/leistungsseiten-ladezeit/). Das größte Element ist dort das Foto. Es liegt so hoch wie
 * das Fenster hinter der ganzen Seite, unter weißen Schleiern, und blendet ein:
 *  - Erst der Text, dann das Foto, dann die App. Lädt das Foto schon mit der Gestaltung, kommt der Text später.
 *  - Liegt die App schon im Zwischenspeicher (zweite Seite des Besuchs), wartet sie nicht auf das Foto.
 *  - Kontakt, Karriere, Impressum und Datenschutz haben kein Foto. Das größte Element ist der Text, die App kommt mit ihm.
 *
 * OHNE JAVASCRIPT gilt nichts davon: Alle Texte und Fotos stehen mit ihren Adressen im HTML.
 */
import { transform } from 'esbuild';

/**
 * Länger wartet der Text nicht auf die Schrift. Danach steht er in der Ersatzschrift da (`font-display: swap`). Am Handy mit
 * schwachem Netz kommt sie 15 bis 411 ms nach diesem Skript (gemessen). Mit 300 ms stand der Text in jedem dritten Lauf erst in
 * der Ersatzschrift da und sprang dann, bei einem Link auf einen Abschnitt deutlich (CLS 0,24, erlaubt sind 0,1).
 */
const SCHRIFT_MS = 1000;
/** Länger wartet die App nicht auf das große Foto. */
const FOTO_MS = 2500;
/** Spätestens dann laden die übrigen Fotos auch ohne die App. */
const REST_MS = 8000;

/**
 * Läuft im <head>, VOR der Gestaltung, und verbirgt den Text, bis das Skript am Ende der Seite an der Reihe ist. Das muss auf die
 * Gestaltung warten, und danach darf der Browser zuerst zeichnen: In jedem achten Lauf tat er das und holte dabei alle Fotos auf
 * einmal, neben dem großen. Es kam nach 3,3 statt 2,3 s und die App nach 8 statt 4 s (Handy, schwaches Netz, ohne Vorhang).
 *
 * Wer wiederkommt, für den liegt alles im Zwischenspeicher: neu geladen, zurück, oder im selben Tab war schon der Vorhang zu sehen
 * (`cc-preloader-v1`, hooks/usePreloader.ts). Dann lädt nichts um die Wette, und der Browser zeigt das Foto am schnellsten, wenn man
 * ihn lässt (0,45 statt 0,7 s). Nur die Fußzeile wartet. Passt sie ins Fenster, legt das Skript am Ende sie fest hinter die Seite. War
 * sie da schon gezeichnet, zählte Chrome einen Sprung über das ganze Fenster (CLS 0,87, erlaubt sind 0,1), den niemand sieht.
 *
 * Nicht mit Vorhang, dort gilt die Regel aus `HERAUSLOESEN`. Ohne JavaScript verbirgt es nichts. Bleibt das Skript am Ende aus, steht
 * nach 4 s alles da.
 */
function textWartet() {
  let regel = '#root{display:none}';
  try {
    if (document.documentElement.classList.contains('cc-preloading')) return;
    if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate' || sessionStorage.getItem('cc-preloader-v1')) regel = '.site-footer-shell{visibility:hidden}';
  } catch { /* Speicher gesperrt: behandeln wie beim ersten Mal */ }
  const blatt = Object.assign(document.createElement('style'), { id: 'cc-wartet', textContent: regel });
  document.head.append(blatt);
  setTimeout(() => blatt.remove(), 4000);
}

/**
 * Läuft beim Besucher als gewöhnliches Skript am Ende von <body>, deshalb ohne Module und ohne Hilfen von außen.
 * `STARTSEITE` und `SEITE` setzt `startskript` ein: Jede Seite bekommt nur ihren Teil, auf den Wissensseiten fallen beide heraus.
 */
/* global STARTSEITE, SEITE */
function erstDerInhalt(haupt, vorladen, schriftMs, fotoMs, restMs) {
  const wurzel = document.getElementById('root');
  const wartet = document.getElementById('cc-wartet'); // Die Regel aus `textWartet`.
  const foto = wurzel.querySelector(SEITE ? '[data-seitenfoto]' : 'img[fetchpriority=high]');
  let spaeter = [];
  const freigeben = () => spaeter.forEach((b) => { b.style.translate = ''; });
  let laedt = false;
  const app = () => {
    if (laedt) return;
    laedt = true;
    const dazu = (name, angaben) => document.head.append(Object.assign(document.createElement(name), { crossOrigin: '', ...angaben }));
    vorladen.forEach((href) => dazu('link', { rel: 'modulepreload', href }));
    // Kommt sie auf der Startseite nicht an, geht der Vorhang auf. Bis 2026-12-29 blieb er dann für immer stehen.
    const ausfall = STARTSEITE || SEITE ? () => { document.documentElement.dataset.ohneApp = ''; document.documentElement.classList.remove('cc-preloading'); freigeben(); } : freigeben;
    dazu('script', { type: 'module', src: haupt, onerror: ausfall });
  };
  // Auf eine unbekannte Adresse antworten manche Server mit der Startseite, zum Beispiel `vite preview`. Ihr Inhalt gehört nicht
  // dorthin. Er weicht sofort wie in der 404.html, und die App zeigt ihre Fehlerseite. Live kommt dort die 404.html.
  if (STARTSEITE && location.pathname !== '/') {
    document.currentScript.remove();
    wartet?.remove();
    wurzel.replaceChildren();
    return app();
  }
  // Führt der Link auf einen Abschnitt, steht der im Fenster und nicht der Kopf mit dem großen Foto.
  const ziel = document.getElementById(location.hash.slice(1)) ?? wurzel;
  // Ein Knopf, der angetippt wird, bevor die App ihn bedienen kann. Sie holt den Tipp nach.
  addEventListener('click', (e) => { const knopf = e.target.closest?.('#root button'); if (knopf) window.__ccFrueh = knopf; }, true);
  if (STARTSEITE || SEITE) {
    // Auch zwei Arten von Links bedient hier erst die App: „Termin anfragen“ öffnet den Dialog, die erste Berührung einer
    // geschlossenen Karte klappt sie auf. Der Browser allein täte nichts oder wechselte gleich die Seite. Gilt, solange der
    // ausgelieferte Inhalt steht und die App noch kommen kann.
    const seite = wurzel.firstElementChild;
    // Ein Formular schickt erst die App ab. „Weiter“ im Gutscheinformular lüde sonst die Seite neu, mit der Auswahl in der Adresse.
    if (SEITE) addEventListener('submit', (e) => { if (seite.isConnected) e.preventDefault(); }, true);
    addEventListener('click', (e) => {
      const link = e.target.closest?.('#root a[data-akk-offen=false],#root a[href^="#"]');
      if (!link || !seite.isConnected || 'ohneApp' in document.documentElement.dataset || e.ctrlKey || e.metaKey || e.shiftKey || document.getElementById(link.hash.slice(1))) return;
      e.preventDefault();
      window.__ccFrueh = link;
    }, true);
  }
  // Ein Link auf einen Satz (`#:~:text=`) kann in einer geschlossenen Antwort landen (components/FaqListe.tsx). Der Browser findet ihn
  // und rollt hin, öffnen kann sie erst die App, wie nach einem frühen Tipp.
  if ('onbeforematch' in wurzel) {
    wurzel.querySelectorAll('.cc-faq-antwort[data-offen=false] > div').forEach((antwort) => antwort.setAttribute('hidden', 'until-found'));
    wurzel.addEventListener('beforematch', (e) => { window.__ccFrueh = e.target.closest('article')?.querySelector('button'); });
  }

  // 1. Der Text, gleich in der richtigen Schrift. Sie kommt meist wenige Millisekunden nach der Gestaltung. Ohne das kurze
  // Warten ordnete der Browser die Seite zweimal an, die Zeilen brächen sichtbar um, und Google zählte den Absatz nach der
  // Übernahme durch die App als neues, größeres Element (LCP 3,3 statt 1,8 s).
  let ab = 0;
  // Ob jemand scrollt, zeigt das Ziel des Links, nicht `scrollY`: Kommt die Schrift nach dem Text, wird die Seite darüber anders
  // hoch, und der Browser rückt nach (gemessen 47 px bei „/#faq“). Die Fotos lüden dann vor der App.
  const lage = () => ziel.getBoundingClientRect().top;
  const beimScrollen = () => { if (Math.abs(lage() - ab) > 4) { removeEventListener('scroll', beimScrollen); freigeben(); } };
  let steht = false;
  const text = () => {
    if (steht) return;
    steht = true;
    // Auf den übrigen Seiten auch ohne Foto und dann, wenn die App schon im Zwischenspeicher liegt. Das zeigt die Gestaltung, die
    // mit ihr kam: Aus dem Zwischenspeicher wurde für sie nichts übertragen.
    if (ziel !== wurzel || (SEITE && (!foto || performance.getEntriesByType('resource').some((r) => /\.css$/.test(r.name) && r.decodedBodySize && !r.transferSize)))) app();
    wurzel.style.display = '';
    if ('uebernommen' in document.documentElement.dataset) return; // Die App war schneller (alles im Zwischenspeicher).
    // Die Textkacheln der Abläufe sind so hoch wie die höchste. Das hängt an der Fensterbreite (ScrollPinnedProcess.tsx).
    if (STARTSEITE) wurzel.querySelectorAll('[style*="--kachel-hoehe"]').forEach((b) => b.style.setProperty('--kachel-hoehe', `${Math.max(...[...b.querySelectorAll('[data-kachel-inhalt]')].map((e) => e.offsetHeight))}px`));
    // Passt die Fußzeile ins Fenster, liegt sie fest dahinter und wird am Ende der Seite freigelegt. Dieselbe Regel wie mit der App
    // (`PASST_RESERVE`, components/Footer.tsx), sonst rückte am Rechner das Ende der Seite beim Tausch um 14 px. Kam dieses Skript
    // erst nach mehr als 4 s, ist sie schon gezeichnet und bleibt, wo sie ist (`textWartet`).
    const fuss = wurzel.querySelector('.site-footer-shell');
    if (wartet && fuss.offsetHeight <= innerHeight - 24) {
      fuss.previousElementSibling.style.height = `${fuss.offsetHeight}px`;
      fuss.classList.replace('relative', 'fixed');
      fuss.classList.remove('site-footer-shell--im-fluss');
    }
    // Neu geladen oder zurück: gleich an die Stelle, an der man war (`wissenY`, components/wissen/grund/wege.ts). Sonst an den
    // Abschnitt aus der Adresse, den der Browser nicht findet, solange der Text verborgen ist. Bis 2026-12-29 stand man erst am
    // Anfang und wurde mit der App versetzt.
    const y = history.state?.wissenY;
    if (y !== undefined) scrollTo({ top: y, behavior: 'instant' });
    else if (ziel !== wurzel) ziel.scrollIntoView({ behavior: 'instant' });
    ab = lage();
    // Fotos unter dem ersten Bildschirm und hinter der Seite (Fußzeile) warten, bis die App übernimmt, jemand scrollt oder
    // feststeht, dass sie nicht kommt. Weit über die Seite verschoben hält der Browser sie für fern und lädt sie nicht. Ihren Platz
    // behalten sie dabei, mit `display:none` war die Unfallseite am Handy um 1.234 px kürzer.
    spaeter = [...wurzel.querySelectorAll('img[loading=lazy]')].filter((b) => b.closest('footer') || b.getBoundingClientRect().top > innerHeight);
    spaeter.forEach((b) => { b.style.translate = '0 -99999px'; });
    addEventListener('scroll', beimScrollen, { passive: true });
    setTimeout(freigeben, restMs);
  };
  if (STARTSEITE && document.documentElement.classList.contains('cc-preloading')) {
    // Der Vorhang zeigt dieselbe Datei wie das Foto darunter. AVIF oder WebP entscheidet der Browser am <picture>, erst danach
    // steht `currentSrc` fest. Mit einer eigenen Angabe im Vorhang lüde er womöglich beide.
    const bild = wurzel.querySelector('img[fetchpriority=high]');
    const zeigen = () => { if (bild.currentSrc) document.documentElement.style.setProperty('--cc-kopffoto', `url("${bild.currentSrc}")`); };
    zeigen();
    bild.addEventListener('load', zeigen);
  } else {
    // Erst alles, was den Text wieder zeigt, dann ausblenden: Scheitert eine Zeile davor, bleibt er stehen.
    setTimeout(text, schriftMs);
    document.fonts?.load('1rem "Space Grotesk"').then(text, text);
    wurzel.style.display = 'none';
    wartet?.remove(); // Ab hier verbirgt den Text dieses Skript, nicht mehr `textWartet`.
  }

  // 2. Das große Foto. 3. Die App. 4. Die übrigen Fotos. Ist das große Foto nicht zu sehen, lädt die App schon mit dem Text
  // (oben): Bei „/#faq“ ist sie so nach 4,6 statt 5,9 s da.
  if (SEITE) {
    // `complete` gilt auch für ein Foto, das noch gar nicht lädt (`loading=lazy` im verborgenen Text). Verlässlich ist seine Breite.
    if (!foto) return;
    if (foto.naturalWidth) return app();
    // Es blendet ein wie mit der App (components/PhotoBackdrop.tsx), erst entpackt, dann sichtbar. Nicht ganz von 0 an: Sonst gilt es
    // für Chrome erst am Ende des Einblendens als gezeichnet (2,3 statt 1,7 s), oder gar nicht, und dann zählte das Foto der App.
    const rahmen = foto.closest('div');
    Object.assign(rahmen.style, { opacity: 0.01, transition: 'opacity .6s ease-out' });
    foto.addEventListener('load', () => foto.decode().catch(() => {}).then(() => { rahmen.style.opacity = 1; }));
  } else if (!foto || foto.complete) return app();
  foto.addEventListener('load', app);
  foto.addEventListener('error', app);
  setTimeout(app, fotoMs);
}

/**
 * Läuft im Prerender in der fertigen Seite: Videos werden zum Standbild (sie laufen erst mit der App), die App wandert aus dem
 * <head> ins Skript oben. Wissensseite: Das Foto hinter dem Kopf nimmt die Datei des Fotos davor. Startseite: Vorrang fürs Kopffoto.
 * `art`: `start`, `wissen` oder `seite`.
 */
export const HERAUSLOESEN = (art) => {
  document.querySelectorAll('#root video').forEach((video) => {
    if (!video.poster) throw new Error(`Video ohne Standbild (poster): ${video.getAttribute('src')}. Bis zur App bliebe seine Stelle leer`);
    const bild = document.createElement('img');
    bild.src = video.getAttribute('poster');
    bild.alt = '';
    bild.className = video.className;
    bild.setAttribute('aria-hidden', 'true');
    video.replaceWith(bild);
  });
  const nimm = (auswahl, feld) => [...document.head.querySelectorAll(auswahl)].map((e) => { e.remove(); return e.getAttribute(feld); });
  const app = () => ({ haupt: nimm('script[type="module"][src]', 'src'), vorladen: nimm('link[rel="modulepreload"]', 'href') });
  const wurzel = document.getElementById('root');
  // Einen Satz mit eingesetzter Zahl zeichnet React aus mehreren Textstücken, im HTML verschmölzen sie zu einem. Eine Zeile, die
  // gerade so passt, bräche dann mit der App anders um (/geschaeftskunden bei 393 px). Ein leerer Kommentar hält sie getrennt.
  const texte = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
  while (texte.nextNode()) if (texte.currentNode.previousSibling?.nodeType === 3 && !texte.currentNode.parentElement.closest('textarea,style,script')) texte.currentNode.before(document.createComment(''));
  const regeln = (liste) => document.head.append(Object.assign(document.createElement('style'), { textContent: liste.join('') }));
  // Die Kartenreihen zeichnet der Prerender für ein Handy, mit Maßen am Element. Am Rechner stünden sie sonst gestaucht da
  // (ExpandingCardAccordion.tsx, Stimmen.tsx).
  const kartenAmRechner = (wo) => [
    '@media(min-width:1024px){',
    `${wo} [data-akk-offen]{height:100%!important}`,
    `${wo} [data-akk-offen=true]{flex-grow:6!important}`,
    `${wo} [data-akk]{height:auto!important;transform:none!important}`,
    `${wo} [data-akk-offen=false] .cc-ki-marke{display:none}`,
  ];

  if (art === 'seite') {
    const foto = wurzel.querySelector('[data-seitenfoto]');
    if (foto?.dataset.seitenfoto === '') throw new Error(`Das Foto hinter der Seite (${foto.getAttribute('src')}) fehlt in data/seitenfotos.ts. Dort eintragen, dann npm run handyfotos`);
    wurzel.querySelectorAll('img').forEach((bild) => bild.setAttribute('loading', 'lazy'));
    // Merkmal für alles, was nur bis zur App gilt. Die Fassung der App trägt es nicht.
    [...wurzel.children].forEach((e) => e.setAttribute('data-vor-der-app', ''));
    // Ein Abschnitt aus der Adresse steht unter der Kopfzeile (`offset`, App.tsx), zusätzlich zu seinem eigenen Abstand.
    wurzel.querySelectorAll('[id]').forEach((e) => { const eigen = parseFloat(getComputedStyle(e).scrollMarginTop); if (eigen) e.style.scrollMarginTop = `${eigen + 88}px`; });
    regeln([
      '[data-vor-der-app] [id]{scroll-margin-top:88px}',
      ...kartenAmRechner('[data-vor-der-app]'),
      '[data-vor-der-app] [data-auftritt=stimmen]>[data-akk-offen=true]{flex-grow:3!important}',
      '[data-vor-der-app] [data-akk=bild] img[style*="--lage-rechner"]{object-position:var(--lage-rechner)!important}',
      '}',
      // Ob der Versand bereit ist (RequestForm.tsx) und welcher Reiter zur Adresse gehört (ContactSection.tsx), weiß erst die App.
      // Kommt sie nicht oder gibt es kein JavaScript, steht beides da. Der richtige Reiter ist höher als der erste. Bis zur App füllt
      // sein Platz das Fenster, sonst sprängen die Kontaktdaten darunter (um 474 px am Rechner, gemessen).
      '@media(scripting:enabled){',
      'html:not([data-ohne-app]) [data-vor-der-app] [data-ohne-versand]{visibility:hidden}',
      'html:not([data-ohne-app]) [data-vor-der-app] [data-reiter]:has(:is(#contact-termin,#contact-business):target){visibility:hidden;min-height:100vh}',
      '}',
    ]);
    return app();
  }

  if (art === 'start') {
    const foto = wurzel.querySelector('picture img[fetchpriority=high]');
    const kopf = foto?.closest('section');
    if (!kopf) throw new Error('Startseite ohne großes Foto im Kopf');
    wurzel.querySelectorAll('img').forEach((bild) => { if (bild !== foto) bild.setAttribute('loading', 'lazy'); });
    // Alles neben dem Weg vom Foto nach oben. Im Kopf nur unsichtbar, er gibt dem Foto seine Höhe; der Rest fällt weg.
    for (let e = foto.closest('picture'); e !== wurzel; e = e.parentElement) {
      // Strukturierte Daten bleiben, wie sie sind: Einfache Leser suchen genau `<script type="application/ld+json">`.
      for (const n of e.parentElement.children) if (n !== e && n.tagName !== 'SCRIPT') n.setAttribute('data-hinter-vorhang', kopf.contains(n) ? 'blind' : 'aus');
    }
    kopf.setAttribute('data-kopf', '');
    foto.closest('picture').parentElement.setAttribute('data-kopf-ebene', '');
    regeln([
      'html.cc-preloading{--cc-kopffoto:none}',
      'html.cc-preloading [data-hinter-vorhang=aus]{display:none}',
      'html.cc-preloading [data-hinter-vorhang=blind]{visibility:hidden}',
      // Ohne Vorhang sieht alles aus wie mit der App. Ein Abschnitt aus der Adresse steht unter der Kopfzeile (`offset`, App.tsx).
      '[data-hinter-vorhang][id],[data-hinter-vorhang] [id]{scroll-margin-top:88px}',
      // Das Kopffoto wandert ab 768 px beim Scrollen mit (`PARALLAX_REISE_PROZENT`, HeroSection.tsx).
      '@media(min-width:768px){[data-kopf]{view-timeline:--kopf}[data-kopf-ebene]{animation:cc-kopf linear both;animation-timeline:--kopf;animation-range:exit-crossing}}',
      '@keyframes cc-kopf{from{transform:translateY(-6.67%)}to{transform:translateY(6.67%)}}',
      ...kartenAmRechner('[data-hinter-vorhang]'),
      '}',
    ]);
    return app();
  }

  // Hinter dem Kopf liegt dasselbe Foto noch einmal groß und durchscheinend (components/wissen/grund/Kulisse.tsx). Es bekommt die
  // Fassungen des Fotos davor, sonst lüde das Telefon eine zweite Datei. `lazy`: Der Browser holt es nicht vor dem vorderen, das
  // Vorrang hat, sondern nimmt danach dessen Datei.
  const vorn = document.querySelector('#root img[fetchpriority=high]');
  const hinten = document.querySelector('#root .wi-kulisse img');
  if (!vorn || !hinten) throw new Error('Wissensseite ohne Foto im Kopf oder dahinter');
  const bild = vorn.closest('picture').cloneNode(true);
  const kopie = bild.querySelector('img');
  ['style', 'fetchpriority'].forEach((angabe) => kopie.removeAttribute(angabe));
  Object.assign(kopie, { alt: '', loading: 'lazy', className: hinten.className });
  hinten.replaceWith(bild);
  return app();
};

/** Das Startskript einer Seite in zwei Teilen: `kopf` gehört vor die Gestaltung im <head>, `ende` ans Ende von <body>. */
export const startskript = async ({ haupt, vorladen }, art) => {
  if (haupt.length !== 1 || !vorladen.length) throw new Error(`${haupt.length} Hauptskripte und ${vorladen.length} Pakete im <head>, erwartet eines und mehrere`);
  const aufruf = `(${erstDerInhalt})(${JSON.stringify(haupt[0])},${JSON.stringify(vorladen)},${SCHRIFT_MS},${FOTO_MS},${REST_MS})`;
  const packe = async (code) => (await transform(code, { minify: true, target: 'es2020', define: { STARTSEITE: String(art === 'start'), SEITE: String(art === 'seite') } })).code.trim();
  return { kopf: `<script data-wartet>${await packe(`(${textWartet})()`)}</script>`, ende: `<script data-inhalt-steht>${await packe(aufruf)}</script>` };
};
