/**
 * Videos hinter einem offenen Fenster anhalten (R35, 2026-11-30).
 *
 * WARUM: Gutschein-Anfrage und Anfrage-Dialog (bis 2026-12-25 auch das Gutschein-Pop-up) legen einen seitenfuellenden Hintergrund mit
 * `backdrop-filter: blur()` ueber die Seite. Laeuft darunter ein Video (Startseite: zwei), muss der Compositor jedes
 * Videobild neu weichzeichnen. Gemessen live, MacBook 1440 × 900 @2, Pop-up offen: GPU-Compositor 188 statt 101 ms je
 * 2 s; mit angehaltenen Videos 0 ms. Zu sehen ist das Video hinter dem dunklen Schleier ohnehin kaum.
 *
 * ZAEHLER statt An/Aus je Fenster: Wechselt ein Fenster im selben Render in ein anderes (bis 2026-12-25 Gutschein-Pop-up →
 * Anfrage), startete sonst das Aufraeumen des ersten die Videos, waehrend das zweite schon offen ist.
 * Wieder gestartet werden nur die Videos, die hier angehalten wurden, und erst nach der Ausblendung (NACHLAUF_MS), damit
 * der ausblendende Weichzeichner nicht nochmals Videobilder rechnet.
 *
 * NUR `autoplay`-VIDEOS (Hero, Navbar, Fusszeile, Betriebsvideo): Sie sollen laufen, solange sie da sind. Kartenvideos
 * (`ExpandingCardAccordion`, `LeistungsKarten`) steuern Start und Halt selbst ueber ihren Zustand (`aktiv && imBild`);
 * ein Neustart von hier liefe weiter, wenn die Karte inzwischen zu ist. Sie bleiben unberuehrt.
 */
const NACHLAUF_MS = 450;

let offen = 0;
let angehalten: HTMLVideoElement[] = [];
let zeitgeber = 0;

export function hintergrundVideosAnhalten(): void {
  if (typeof document === 'undefined') return;
  window.clearTimeout(zeitgeber);
  offen += 1;
  const laufend = Array.from(document.querySelectorAll('video')).filter((v) => v.autoplay && !v.paused && !v.ended);
  for (const v of laufend) {
    v.pause();
    if (!angehalten.includes(v)) angehalten.push(v);
  }
}

export function hintergrundVideosFreigeben(): void {
  if (typeof document === 'undefined') return;
  offen = Math.max(0, offen - 1);
  if (offen > 0) return;
  window.clearTimeout(zeitgeber);
  zeitgeber = window.setTimeout(() => {
    if (offen > 0) return;
    const liste = angehalten;
    angehalten = [];
    for (const v of liste) if (v.isConnected && v.paused) void v.play().catch(() => { /* Autoplay verweigert: bleibt stehen */ });
  }, NACHLAUF_MS);
}
