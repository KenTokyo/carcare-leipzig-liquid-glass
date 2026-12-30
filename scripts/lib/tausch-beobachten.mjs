// Vergleicht den Wechsel vom ausgelieferten Inhalt zur App Bild für Bild. Beides läuft in der geprüften Seite, für `npm run startseite`
// und `npm run seiten`.
//
// Verglichen wird alles, was vor der App im Fenster steht: jeder Text, jedes Bild, jedes Symbol. Die Liste nennt die Prüfung selbst
// nirgends, sonst fehlte darin genau das, woran niemand gedacht hat (so am 2026-12-29 die drei Knöpfe oben rechts, die beim
// Tausch noch einmal verschwanden und neu eintraten).
//
// WAS DIESE PRÜFUNG BESTEHT, OHNE DASS DIE SACHE IN ORDNUNG IST: Sie misst Lage und Deckkraft in jedem Bild, nicht die Bildpunkte.
// Ein Foto, das für ein Bild leer bliebe, weil es noch nicht entpackt ist, fiele nur auf Aufnahmen auf (`bildpunkte`, scripts/lib/seiten/).
// Zum größten Element (LCP) sieht sie nur, dass die App keines nachliefert, nicht nach wie vielen Sekunden es da ist.

/**
 * Läuft in der Seite, kurz bevor die App übernimmt, und vergleicht ab dann jedes Bild mit dem, was vorher da stand.
 * `ausser`: Auswahl der Teile, die mit der App anders aussehen dürfen.
 */
export const BEOBACHTE = (ausser = '') => {
  const text = (e) => ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) ? e.textContent.trim().slice(0, 60) : '');
  // Teile ohne Text, an denen man einen Neubeginn sähe: gezeichnete Striche, Schieberegler.
  const TEILE = 'path[pathLength], input[type=range]';
  const name = (e) => {
    const t = text(e);
    if (t) return `„${t}“`;
    if (e.matches(TEILE)) return `Teil ${e.tagName.toLowerCase()} ${e.getAttribute('class') ?? e.getAttribute('aria-label') ?? ''}`;
    if (!/^(img|video|svg)$/i.test(e.tagName)) return '';
    return e.tagName.toLowerCase() === 'svg' ? `Symbol ${e.getAttribute('class') ?? ''}` : `Bild ${(e.getAttribute('poster') ?? e.getAttribute('src') ?? '').split('/').pop()}`;
  };
  /** Alles, was gezeichnet wird, mit Namen. Gleiche Namen bekommen eine Nummer, in der ausgelieferten und in der neuen Fassung dieselbe. */
  const karte = () => { const m = new Map(), n = {}; for (const e of document.querySelectorAll('#root *')) { const k = !e.checkVisibility() || (ausser && e.matches(ausser)) ? '' : name(e); if (k) { n[k] = (n[k] ?? 0) + 1; m.set(`${k}${n[k] > 1 ? ` (${n[k]}.)` : ''}`, e); } } return m; };
  const lage = (e) => { const r = e.getBoundingClientRect(); let d = 1; for (let x = e; x; x = x.parentElement) d *= +getComputedStyle(x).opacity; return [r.left, r.top, r.width, r.height, d]; };
  /** Wie weit ein Teil gezeichnet ist, 0 bis 1: Strichlänge, Stellung des Reglers. */
  const fuelle = (e) => {
    if (!e.matches(TEILE)) return null;
    const s = getComputedStyle(e);
    if (e.type === 'range') return e.value / 100;
    return s.strokeDasharray === 'none' ? 1 : Math.min(1, parseFloat(s.strokeDasharray)) * (1 - Math.abs(parseFloat(s.strokeDashoffset) || 0));
  };
  let da = karte();
  const erste = da.values().next().value;
  const soll = [...da].map(([k, e]) => [k, lage(e), e.checkVisibility({ visibilityProperty: true }), fuelle(e)]).filter(([k, l, sichtbar]) => sichtbar && (l[4] > 0.9 || k.startsWith('Teil')) && (l[2] || l[3]) && l[1] < innerHeight && l[1] + l[3] > 0 && l[0] < innerWidth && l[0] + l[2] > 0);
  window.tausch = { stellen: soll.length, bilder: 0, danach: 0, fehler: {} };
  const f = window.tausch.fehler;
  // Gelesen wird nach dem Bild, nicht im Rückruf davor (Grund: scripts/lib/bahn.mjs): Was die App erst beim Anordnen misst, etwa die
  // Höhe einer Kachel, steht dann schon da. Kam der Tausch erst nach dem Bild, hat ihn noch niemand gesehen, und es zählt das nächste.
  let seit = 0, imBild = true;
  const kanal = new MessageChannel();
  const naechstes = () => requestAnimationFrame(() => { imBild = erste.isConnected; kanal.port2.postMessage(0); });
  const sieh = () => {
    if (erste.isConnected !== imBild) { naechstes(); return; }
    if (!seit && !erste.isConnected) { da = karte(); seit = performance.now(); }
    for (const [k, alt, , voll] of soll) {
      const e = da.get(k);
      if (!e?.isConnected) { f[k] ??= 'ist weg'; continue; }
      const frisch = performance.now() - (seit || performance.now()) < 220;
      const neu = lage(e), weg = Math.max(...[0, 1, 2, 3].map((i) => Math.abs(neu[i] - alt[i])));
      if (weg > 1) f[k] ??= `springt um ${Math.round(weg)} px`;
      if (neu[4] < alt[4] - 0.02) f[k] ??= `verblasst auf ${Math.round(neu[4] * 100)} %`;
      // Danach darf sich bewegen, was sich von selbst bewegt, aber aus der Stellung heraus, in der es stand.
      if (voll !== null && frisch && Math.abs(fuelle(e) - voll) > 0.02) f[k] ??= `beginnt neu (${fuelle(e).toFixed(2)} statt ${voll.toFixed(2)})`;
    }
    window.tausch.bilder += 1;
    window.tausch.seit = seit;
    if (seit) window.tausch.danach += 1;
    // 850 ms lang und mindestens 15 Bilder: Auf einem beschäftigten Rechner kommen in der Zeit sonst zu wenige.
    const vorbei = seit ? performance.now() - seit : 0;
    if (vorbei < 850 || (window.tausch.danach < 15 && vorbei < 5000)) naechstes(); else window.tausch.fertig = true;
  };
  kanal.port1.onmessage = sieh;
  naechstes();
};

/** Google zählt, wann das größte Element im Fenster steht. Liefert die App ein größeres nach, zählt deren Ankunft. */
export const NACHZUEGLER = () => new Promise((fertig) => {
  const liste = [];
  new PerformanceObserver((l) => liste.push(...l.getEntries())).observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => { const letztes = liste.at(-1); fertig(!letztes ? 'nicht gemessen' : letztes.startTime < window.tausch.seit ? '' : `kommt erst mit der App: ${(letztes.url || letztes.element?.textContent || '').split('/').pop().slice(0, 60)}`); }, 100);
});
