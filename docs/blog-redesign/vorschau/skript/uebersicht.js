// ÜBERSICHT: Suche, Themenfilter mit Mosaik, Werkstattclips, Foto mit Punkten, Fachwörter.

const $ = (s, w = document) => w.querySelector(s);
const $$ = (s, w = document) => [...w.querySelectorAll(s)];

/** Vergleichsform für die Suche: klein, ohne Akzente, ä → ae. */
const schlicht = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u00a0\s]+/g, ' ');

// Kundenworte, die in den Texten anders heißen
const SYNONYME = {
  beule: 'delle', macke: 'delle', parkrempler: 'delle', schramme: 'kratzer', swirls: 'waschspuren', hologramm: 'hologramme',
  keramik: 'versiegelung', pdr: 'druecktechnik', geruch: 'gerueche', rauch: 'gerueche', stinkt: 'gerueche', hagelschaden: 'hagel',
  grundierung: 'ktl', leasing: 'leasingrueckgabe', innenreinigung: 'innenaufbereitung', polieren: 'politur', farbe: 'farbton', preis: 'kosten',
};

/* ------------------------------------------------------------------ SUCHE */
function suchverzeichnis() {
  const liste = [];
  $$('[data-ansicht^="artikel-"]').forEach((a) => {
    const ziel = `#${a.dataset.ansicht}`;
    const karte = $(`#mosaik a[href="${ziel}"]`);
    liste.push({ art: 'Artikel', titel: $('h3', karte).textContent, text: $('.karte-kurz', karte).textContent, voll: a.textContent, ziel, rang: 3 });
    $$('.faq details', a).forEach((d) => liste.push({ art: 'Frage', titel: $('summary', d).textContent.trim(), text: $('p', d).textContent, ziel, rang: 2 }));
  });
  $$('details.stein').forEach((d) => liste.push({ art: 'Fachwort', titel: $('summary', d).textContent, text: $('p', d).textContent, wort: d.id, rang: 2.5 }));
  return liste.map((e) => ({ ...e, sTitel: schlicht(e.titel), sText: schlicht(`${e.text} ${e.voll ?? ''}`) }));
}

function finde(verzeichnis, eingabe) {
  const worte = schlicht(eingabe).split(' ').filter((w) => w.length > 1);
  if (!worte.length) return [];
  return verzeichnis.map((e) => {
    let punkte = 0;
    for (const w of worte) {
      const formen = [w, SYNONYME[w]].filter(Boolean);
      const inTitel = formen.some((f) => e.sTitel.includes(f));
      const inText = formen.some((f) => e.sText.includes(f));
      if (!inTitel && !inText) return null;
      punkte += (inTitel ? 6 : 1) + (formen.some((f) => e.sTitel.startsWith(f)) ? 4 : 0);
    }
    return { e, punkte: punkte + e.rang };
  }).filter(Boolean).sort((a, b) => b.punkte - a.punkte).slice(0, 7).map((x) => x.e);
}

/** Text mit hervorgehobenem Suchwort, als DOM-Knoten (kein HTML aus der Eingabe). */
function hervorheben(text, eingabe, laenge = 110) {
  const worte = eingabe.trim().split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const kurz = text.length > laenge ? `${text.slice(0, text.lastIndexOf(' ', laenge))} …` : text;
  const huelle = document.createDocumentFragment();
  if (!worte.length) { huelle.append(kurz); return huelle; }
  kurz.split(new RegExp(`(${worte.join('|')})`, 'gi')).forEach((teil, i) => {
    if (i % 2) { const m = document.createElement('mark'); m.textContent = teil; huelle.append(m); } else huelle.append(teil);
  });
  return huelle;
}

function starteSuche(oeffneWort) {
  const feld = $('#suche');
  const kasten = $('#suchtreffer');
  let verzeichnis;

  const zeige = () => {
    verzeichnis ??= suchverzeichnis();
    const eingabe = feld.value;
    const treffer = finde(verzeichnis, eingabe);
    const offen = eingabe.trim().length > 1;
    kasten.hidden = !offen;
    feld.setAttribute('aria-expanded', String(offen));
    if (!offen) return;
    kasten.replaceChildren(...(treffer.length ? treffer.map((e) => {
      const k = document.createElement('button');
      k.type = 'button';
      const art = document.createElement('small');
      art.textContent = e.art;
      const titel = document.createElement('strong');
      titel.append(hervorheben(e.titel, eingabe, 90));
      const text = document.createElement('span');
      text.append(hervorheben(e.text, eingabe));
      k.append(art, titel, text);
      k.addEventListener('click', () => { schliesse(); if (e.wort) oeffneWort(e.wort); else location.hash = e.ziel; });
      return k;
    }) : [Object.assign(document.createElement('p'), { textContent: 'Dazu gibt es noch keinen Artikel. Versuchen Sie es mit „Kratzer“, „Delle“ oder „Geruch“.' })]));
  };
  const schliesse = () => { kasten.hidden = true; feld.setAttribute('aria-expanded', 'false'); };

  feld.addEventListener('input', zeige);
  feld.addEventListener('focus', zeige);
  $('.suche').addEventListener('keydown', (e) => {
    const knoepfe = $$('button', kasten);
    const stelle = knoepfe.indexOf(document.activeElement);
    if (e.key === 'Escape') { schliesse(); feld.focus(); }
    if (e.key === 'Enter' && document.activeElement === feld) { e.preventDefault(); knoepfe[0]?.click(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); (knoepfe[stelle + 1] ?? knoepfe[0])?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (stelle > 0 ? knoepfe[stelle - 1] : feld).focus(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.suche, .stichworte')) schliesse(); });
  $$('[data-suchwort]').forEach((k) => k.addEventListener('click', () => { feld.value = k.dataset.suchwort; feld.focus(); zeige(); }));
}

/* ------------------------------------------------------- FILTER UND MOSAIK */
/** Spaltenmaße, die jede Reihe von zwölf Spalten genau füllen. */
const FOTO = { 1: [[12, 2]], 2: [[7, 1], [5, 1]], 3: [[7, 2], [5, 1], [5, 1]], 4: [[7, 2], [5, 1], [5, 1], [12, 1]], 5: [[7, 2], [5, 1], [5, 1], [6, 1], [6, 1]], 6: [[7, 2], [5, 1], [5, 1], [4, 1], [4, 1], [4, 1]], 7: [[7, 2], [5, 1], [5, 1], [4, 1], [4, 1], [4, 1], [12, 1]] };
function textreihen(n) {
  const breiten = [];
  let rest = n;
  while (rest > 0) {
    const reihe = rest <= 4 ? rest : rest === 5 ? 2 : rest === 6 ? 3 : 4;
    for (let i = 0; i < reihe; i += 1) breiten.push(12 / reihe);
    rest -= reihe;
  }
  return breiten;
}

function starteFilter(uebergang) {
  const mosaik = $('#mosaik');
  const teil = $('#blog-ansicht');
  const alle = [...mosaik.children];
  const stand = { filter: 'alle', umfang: 'heute' };

  const ordne = () => {
    const passt = (el) => stand.filter === 'alle' || el.dataset.thema === stand.filter || el.dataset.bereich.split(' ').includes(stand.filter);
    const fotos = [];
    const texte = [];
    alle.forEach((el) => {
      const text = el.classList.contains('vorschlag');
      el.hidden = !passt(el) || (text && stand.umfang === 'heute');
      if (!el.hidden) (text ? texte : fotos).push(el);
    });
    fotos.forEach((el, i) => {
      const [sp, ze] = FOTO[fotos.length][i];
      el.style.setProperty('--sp', sp);
      el.style.setProperty('--ze', ze);
      el.classList.toggle('voll', i > 0 && i === fotos.length - 1 && fotos.length % 2 === 0);
    });
    textreihen(texte.length).forEach((sp, i) => texte[i].style.setProperty('--sp', sp));
    mosaik.classList.toggle('kompakt', texte.length > 0);
    teil.dataset.umfang = stand.umfang;
    $$('.filter[data-filter]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.filter === stand.filter)));
    $$('[data-umfang]', $('.ausbau-schalter')).forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.umfang === stand.umfang)));
  };

  const setze = (neu, hinfahren = false) => {
    Object.assign(stand, neu);
    if (hinfahren) {
      ordne();
      $('#artikelteil').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    } else uebergang(ordne);
  };
  $$('.filter[data-filter]').forEach((k) => k.addEventListener('click', () => setze({ filter: stand.filter === k.dataset.filter ? 'alle' : k.dataset.filter })));
  $$('.clip[data-filter]').forEach((k) => k.addEventListener('click', () => setze({ filter: k.dataset.filter }, true)));
  $$('.ausbau-schalter [data-umfang]').forEach((k) => k.addEventListener('click', () => setze({ umfang: k.dataset.umfang, filter: 'alle' })));
  ordne();
}

/* ----------------------------------------------------------------- CLIPS */
/** Die Werkstattclips laden erst im Bild und laufen nur, solange man sie sieht. */
function starteClips(ruhig) {
  if (ruhig || navigator.connection?.saveData) return;
  const halt = $('[data-clip-halt]');
  const imBild = new Set();
  const spiele = (v) => {
    if (!v.src) v.src = v.dataset.film;
    v.play().catch(() => {});
  };
  const auge = new IntersectionObserver((liste) => liste.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) imBild.add(target); else imBild.delete(target);
    if (isIntersecting && halt.getAttribute('aria-pressed') === 'false') spiele(target); else target.pause();
  }), { threshold: 0.35 });
  $$('video[data-film]').forEach((v) => auge.observe(v));
  halt.hidden = false;
  halt.addEventListener('click', () => {
    const steht = halt.getAttribute('aria-pressed') === 'false';
    halt.setAttribute('aria-pressed', String(steht));
    halt.setAttribute('aria-label', steht ? 'Clips abspielen' : 'Clips anhalten');
    imBild.forEach((v) => { if (steht) v.pause(); else spiele(v); });
  });
}

/* --------------------------------------------------------------- AM AUTO */
function starteOrte() {
  const lage = $('.amauto-lage');
  const waehle = (nr) => {
    $$('[data-punkt]').forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.punkt === nr)));
    $$('[data-ortskarte]').forEach((k) => { k.hidden = k.dataset.ortskarte !== nr; });
    const punkt = $(`.ort[data-punkt="${nr}"]`);
    lage.style.setProperty('--ox', punkt.style.left);
    lage.style.setProperty('--oy', punkt.style.top);
    lage.style.setProperty('--zoom', 1.12);
  };
  $$('[data-punkt]').forEach((k) => k.addEventListener('click', () => waehle(k.dataset.punkt)));
}

/* ------------------------------------------------------ KURZ BEANTWORTET */
/** Auf dem Handy ist die Reihe ein seitlicher Lauf; Knöpfe und Pfeiltasten blättern karteweise. */
function starteBlaettern(ruhig) {
  const reihe = $('#kurz-reihe');
  const blaettere = (richtung) => {
    const schritt = reihe.children[1].offsetLeft - reihe.children[0].offsetLeft;
    reihe.scrollBy({ left: richtung * schritt, behavior: ruhig ? 'instant' : 'smooth' });
  };
  $$('[data-blaettern]').forEach((k) => {
    k.addEventListener('click', () => blaettere(Number(k.dataset.blaettern)));
    k.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') blaettere(-1);
      if (e.key === 'ArrowRight') blaettere(1);
    });
  });
}

/* ------------------------------------------------------------ FACHWÖRTER */
function starteWoerter() {
  $$('details.stein').forEach((d) => d.addEventListener('toggle', () => {
    if ('spalt' in d.dataset) $('.fach').classList.toggle('zeigt-spalt', d.open);
  }));
  return (id) => {
    const d = document.getElementById(id);
    d.open = true;
    d.scrollIntoView({ block: 'center' });
    $('summary', d).focus({ preventScroll: true });
  };
}

export function starteUebersicht({ ruhig, uebergang }) {
  starteSuche(starteWoerter());
  starteFilter(uebergang);
  starteClips(ruhig);
  starteOrte();
  starteBlaettern(ruhig);
}
