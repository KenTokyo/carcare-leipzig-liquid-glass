// ARTIKEL: Lesestand im Inhaltsverzeichnis und die Bedienung der eigenen Bausteine.

const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];

/** Inhaltsverzeichnis: springt zum Abschnitt und zeigt, wie weit gelesen ist. */
function starteInhalt(ruhig) {
  $$('[data-sprung]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById(a.dataset.sprung).scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
  }));

  let geplant = 0;
  const miss = () => {
    geplant = 0;
    const artikel = $('.artikel:not([hidden])');
    if (!artikel) return;
    const koerper = $('.art-koerper', artikel).getBoundingClientRect();
    const linie = innerHeight * 0.45;
    const gelesen = Math.min(1, Math.max(0, (linie - koerper.top) / koerper.height));
    $('.inhalt ol', artikel).style.setProperty('--gelesen', gelesen.toFixed(4));
    let aktiv = null;
    $$('[data-sprung]', artikel).forEach((a) => {
      if (document.getElementById(a.dataset.sprung).getBoundingClientRect().top <= linie) aktiv = a;
    });
    $$('[data-sprung]', artikel).forEach((a) => { if (a === aktiv) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', () => { geplant ||= requestAnimationFrame(miss); }, { passive: true });
  return miss;
}

/** Vorher und nachher: Trennlinie per Regler, funktioniert mit Finger, Maus und Pfeiltasten. */
function starteGeteilt() {
  const bild = $('#geteilt');
  const regler = $('#geteilt-regler');
  const setze = () => bild.style.setProperty('--teil', `${regler.value}%`);
  regler.addEventListener('input', setze);
  setze();
}

function starteCheckliste() {
  const kaesten = $$('.b-liste input[type="checkbox"]');
  const ring = $('#liste-stand');
  const zaehle = () => {
    const fertig = kaesten.filter((k) => k.checked).length;
    $('strong', ring).textContent = fertig;
    ring.style.setProperty('--fertig', (fertig / kaesten.length) * 100);
  };
  kaesten.forEach((k) => k.addEventListener('change', zaehle));
  zaehle();
}

function starteDellencheck() {
  const block = $('.b-check');
  const feld = $('.check-ergebnis', block);
  const werte = () => {
    const a = Object.fromEntries($$('[data-frage]', block).map((f) => [f.dataset.frage, $('input:checked', f)?.value]));
    const alle = Object.values(a);
    let stand = 'offen';
    if (a.lack === 'nein') stand = 'lack';
    else if (alle.includes('nein')) stand = 'grenze';
    else if (alle.every((x) => x === 'ja')) stand = 'gut';
    feld.dataset.stand = stand;
    $$('[data-ergebnis]', feld).forEach((d) => { d.hidden = d.dataset.ergebnis !== stand; });
  };
  $$('input', block).forEach((i) => i.addEventListener('change', werte));
  werte();
}

/** Umschalter mit zwei Zuständen; `setze` überträgt die Wahl auf den Block. */
function umschalter(block, schluessel, textSchluessel, setze) {
  $$(`[data-${schluessel}]`, block).filter((k) => k.tagName === 'BUTTON').forEach((k) => k.addEventListener('click', () => {
    const wahl = k.dataset[schluessel];
    $$(`button[data-${schluessel}]`, block).forEach((x) => x.setAttribute('aria-pressed', String(x === k)));
    $$(`[data-${textSchluessel}]`, block).forEach((x) => { x.hidden = x.dataset[textSchluessel] !== wahl; });
    setze(wahl);
  }));
}

function starteFarbton() {
  const block = $('#b-farbton-block');
  const regler = $('#winkel');
  const setze = () => {
    const w = regler.value / 100;
    block.style.setProperty('--w', w);
    regler.style.setProperty('--anteil', `${regler.value}%`);
    regler.setAttribute('aria-valuetext', w < 0.34 ? 'von vorn' : w < 0.67 ? 'schräg' : 'flach von der Seite');
  };
  regler.addEventListener('input', setze);
  setze();
  umschalter(block, 'ton', 'tontext', (wahl) => { block.dataset.weg = wahl; });
}

export function starteArtikel({ ruhig }) {
  const miss = starteInhalt(ruhig);
  starteGeteilt();
  starteCheckliste();
  starteDellencheck();
  const flaeche = $('.b-flaeche');
  umschalter(flaeche, 'weg', 'wegtext', (wahl) => { flaeche.dataset.flaeche = wahl; });
  starteFarbton();
  return { miss };
}
