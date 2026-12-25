// PLAN: Bedienung der Ansichten „Konzept“ (Probierfeld), „Themen“ (Filter nach Welle) und „Texte“ (Kopieren).

const $$ = (s, w = document) => [...w.querySelectorAll(s)];

export function startePlan(uebergang) {
  // Probierfeld: zeigt dieselbe Bewegung wie das Filtern der Artikel
  const brett = document.querySelector('.probe');
  document.querySelector('[data-probe]').addEventListener('click', () => uebergang(() => { brett.dataset.lage = brett.dataset.lage === 'a' ? 'b' : 'a'; }));

  const knoepfe = $$('[data-welle-filter]');
  const setze = (welle) => {
    knoepfe.forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.welleFilter === welle)));
    $$('[data-themengruppe]').forEach((g) => {
      let sichtbar = 0;
      $$('[data-welle]', g).forEach((el) => {
        el.hidden = welle !== 'alle' && el.dataset.welle !== welle;
        if (!el.hidden) sichtbar += 1;
      });
      g.hidden = sichtbar === 0;
    });
  };
  knoepfe.forEach((k) => k.addEventListener('click', () => setze(k.dataset.welleFilter)));

  // Kopieren: reiner Text mit Überschriften und Aufzählungszeichen, ohne Knopfbeschriftung
  const alsText = (el) => $$('h2, h3, h4, p, li, dt, dd', el).filter((x) => !x.closest('[data-kopierhilfe]') && !(x.tagName === 'P' && x.closest('li'))).map((x) => {
    const inhalt = x.textContent.trim();
    if (/^H\d$/.test(x.tagName)) return `\n${inhalt}`;
    return x.tagName === 'LI' ? `- ${inhalt}` : inhalt;
  }).join('\n').trim();
  $$('[data-kopiere]').forEach((k) => k.addEventListener('click', async () => {
    const wort = k.querySelector('span');
    const vorher = wort.textContent;
    try {
      await navigator.clipboard.writeText(alsText(document.getElementById(k.dataset.kopiere)));
      wort.textContent = 'Kopiert';
    } catch {
      wort.textContent = 'Bitte von Hand markieren';
    }
    setTimeout(() => { wort.textContent = vorher; }, 2200);
  }));
}
