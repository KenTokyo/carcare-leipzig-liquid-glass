// LACKSCHNITT: maßstäblicher Schnitt durch den Lackaufbau mit verschiebbarem Kratzer.
// Reine Zeichenfunktion (läuft auch beim Bauen in Node, damit das Bild ohne JavaScript da ist) plus Bedienung im Browser.
//
// Schichtdicken: Deutsche Kommission für Lack und Karosserieinstandsetzung, Merkblatt „Gesamtschichtdicke“,
// Stand 2025-03-11, Abbildung 1 (industrielle Serienlackierung). Basislack 10–25 µm und KTL 15–25 µm sind mit ihrer
// Mitte gezeichnet, das Blech (rund 800 µm) ist gekürzt. Alles andere ist im Maßstab.

export const SCHICHTEN = [
  { id: 'klarlack', name: 'Klarlack', wert: 'rund 40 µm', dicke: 40 },
  { id: 'basislack', name: 'Basislack', wert: '10 bis 25 µm', dicke: 18 },
  { id: 'fueller', name: 'Füller', wert: 'rund 35 µm', dicke: 35, farbe: '#a3acb7' },
  { id: 'ktl', name: 'Grundierung', wert: '15 bis 25 µm', dicke: 20, farbe: '#b08a4a' },
  { id: 'blech', name: 'Blech', wert: 'rund 800 µm', dicke: 28, farbe: '#c3ccd6' },
];

export const FARBEN = [
  { id: 'bernstein', name: 'Bernstein', wert: '#c06a16' },
  { id: 'rot', name: 'Rot', wert: '#b3141f' },
  { id: 'blau', name: 'Blau', wert: '#2447a8' },
  { id: 'gruen', name: 'Grün', wert: '#4d9433' },
  { id: 'gelb', name: 'Gelb', wert: '#e3b012' },
];

export const STUFEN = [
  { ab: 0, id: 'klarlack', titel: 'Nur im Klarlack', text: 'Waschspuren und feine Kratzer. Eine Politur kann sie oft deutlich reduzieren. Weil sie selbst etwas Klarlack abträgt, wird der Lack vorher geprüft.', ziel: 'artikel-lackaufbereitung', link: 'Lackaufbereitung lesen' },
  { ab: 40, id: 'basislack', titel: 'Bis in den Farbton', text: 'Der Klarlack ist durchtrennt, Polieren reicht nicht mehr. Auf einer begrenzten Fläche hilft oft Spot-Repair.', ziel: 'artikel-spot-repair', link: 'Spot-Repair lesen' },
  { ab: 58, id: 'fueller', titel: 'Die Farbe ist weg', text: 'Im Kratzer erscheint ein fremder, oft grauer Ton. Der Lack muss neu aufgebaut werden, und der Farbton muss sitzen.', ziel: 'artikel-farbtongenauigkeit', link: 'Farbtongenauigkeit lesen' },
  { ab: 93, id: 'ktl', titel: 'Kurz vor dem Blech', text: 'Nur noch die Grundierung schützt vor Rost. Lassen Sie die Stelle zeitnah reparieren.', ziel: 'artikel-spot-repair', link: 'Spot-Repair lesen' },
  { ab: 113, id: 'blech', titel: 'Blankes Blech', text: 'Hier kann Rost ansetzen und den Lack unterwandern. Warten macht den Schaden größer, das gehört in den Fachbetrieb.', ziel: 'artikel-spot-repair', link: 'Grenzen von Spot-Repair lesen' },
];

export const stufeZu = (tiefe) => STUFEN.reduce((a, s) => (tiefe >= s.ab ? s : a), STUFEN[0]);

const r = (n) => Math.round(n * 10) / 10;
const punkte = (liste) => liste.map(([x, y]) => `${r(x)},${r(y)}`).join(' ');

/** Mischt zwei Hex-Farben; `anteil` 0 = a, 1 = b. */
const mische = (a, b, anteil) => {
  const zahl = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [zahl(a), zahl(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * anteil).toString(16).padStart(2, '0')).join('')}`;
};

/** Fester Zufall: Die Effektpigmente liegen bei jedem Zeichnen gleich. */
const FLITTER = Array.from({ length: 90 }, (_, i) => {
  const z = (n) => { const s = Math.sin((i + 1) * n) * 43758.5453; return s - Math.floor(s); };
  return [z(12.9898), z(78.233), 0.5 + z(39.425) * 0.9, 0.25 + z(94.673) * 0.6];
});

/**
 * Inhalt des SVG. b/h in px, tiefe in µm (0–125), farbe als Hex, haar = Vergleichskreis zeigen,
 * marke = eindeutiger Zusatz für die ids (mehrere Schnitte auf einer Seite).
 */
export function zeichne({ b, h, tiefe, farbe, haar = false, marke = 'a' }) {
  const eng = b < 430;
  const beschriftung = eng ? 100 : 128;
  const [tx, ty] = eng ? [36, -27] : [66, -48];
  const x0 = 1;
  const x1 = b - beschriftung - tx - 10;
  const y0 = -ty + 6;
  const gesamt = SCHICHTEN.reduce((s, l) => s + l.dicke, 0);
  const m = (h - y0 - 4) / gesamt; // px je µm
  const mitte = x0 + (x1 - x0) * (eng ? 0.56 : 0.6);
  const d = Math.max(0, tiefe) * m;
  const halb = d > 0 ? 3 + d * 0.24 : 0;
  const breiteBei = (z) => (d > 0 && z < d ? halb * (1 - z / d) : 0);
  const aktiv = stufeZu(tiefe).id;

  let z = 0;
  const lagen = SCHICHTEN.map((s) => {
    const l = { ...s, z0: z, z1: z + s.dicke * m, farbe: s.farbe ?? farbe };
    z = l.z1;
    return l;
  });
  const unten = z;

  // Vorderseite je Schicht, mit Kerbe
  const vorn = lagen.map((l) => {
    const oben = breiteBei(l.z0);
    let p;
    if (d <= l.z0 || oben === 0) p = [[x0, l.z0], [x1, l.z0], [x1, l.z1], [x0, l.z1]];
    else if (d >= l.z1) {
      const u = breiteBei(l.z1);
      return [
        [[x0, l.z0], [mitte - oben, l.z0], [mitte - u, l.z1], [x0, l.z1]],
        [[mitte + oben, l.z0], [x1, l.z0], [x1, l.z1], [mitte + u, l.z1]],
      ];
    } else p = [[x0, l.z0], [mitte - oben, l.z0], [mitte, d], [mitte + oben, l.z0], [x1, l.z0], [x1, l.z1], [x0, l.z1]];
    return [p];
  });
  const y = (liste) => liste.map(([px, py]) => [px, py + y0]);

  const flaeche = (l, seite) => {
    if (l.id === 'klarlack') return seite ? `url(#glas-s-${marke})` : `url(#glas-${marke})`;
    if (l.id === 'blech') return seite ? '#8f9aa7' : `url(#blech-${marke})`;
    return seite ? mische(l.farbe, '#0a0f16', 0.42) : l.farbe;
  };

  const front = lagen.map((l, i) => vorn[i].map((p) => `<polygon points="${punkte(y(p))}" fill="${flaeche(l)}"/>`).join('')).join('');
  const seite = lagen.map((l) => `<polygon points="${punkte(y([[x1, l.z0], [x1 + tx, l.z0 + ty], [x1 + tx, l.z1 + ty], [x1, l.z1]]))}" fill="${flaeche(l, true)}"/>`).join('');
  const fugen = lagen.slice(1).map((l) => {
    const k = breiteBei(l.z0);
    const linie = k > 0 ? `M${r(x0)} ${r(l.z0 + y0)}H${r(mitte - k)}M${r(mitte + k)} ${r(l.z0 + y0)}H${r(x1)}` : `M${r(x0)} ${r(l.z0 + y0)}H${r(x1)}`;
    return `${linie}M${r(x1)} ${r(l.z0 + y0)}l${tx} ${ty}`;
  }).join('');

  // Oberseite: Man sieht durch den Klarlack auf den Farbton.
  const deckel = [[x0, 0], [x1, 0], [x1 + tx, ty], [x0 + tx, ty]];
  const flitter = FLITTER.map(([u, v, g, o]) => {
    const fx = x0 + u * (x1 - x0) + v * tx;
    const fy = y0 + v * ty;
    return `<circle cx="${r(fx)}" cy="${r(fy)}" r="${r(g)}" opacity="${r(o)}"/>`;
  }).join('');

  // Innenwand der Kerbe: Jede angeschnittene Schicht zeigt dort ihre Farbe.
  let kerbe = '';
  if (d > 0) {
    const wand = lagen.filter((l) => l.z0 < d).map((l) => {
      const bis = Math.min(l.z1, d);
      const [a, c] = [mitte - breiteBei(l.z0), mitte - breiteBei(bis)];
      const ton = l.id === 'klarlack' ? mische(farbe, '#dfeaff', 0.55) : l.id === 'blech' ? '#eef3f8' : mische(l.farbe, '#0a0f16', 0.16);
      return `<polygon points="${punkte(y([[a, l.z0], [c, bis], [c + tx, bis + ty], [a + tx, l.z0 + ty]]))}" fill="${ton}"/>`;
    }).join('');
    kerbe = `<clipPath id="kerbe-${marke}"><polygon points="${punkte(y([[mitte - halb, 0], [mitte, d], [mitte + halb, 0]]))}"/><polygon points="${punkte(y([[mitte - halb, 0], [mitte + halb, 0], [mitte + halb + tx, ty], [mitte - halb + tx, ty]]))}"/></clipPath>
<g clip-path="url(#kerbe-${marke})"><rect width="${b}" height="${h}" fill="#141b23"/>${wand}</g>
<path d="M${r(mitte - halb)} ${r(y0)}l${tx} ${ty}M${r(mitte + halb)} ${r(y0)}l${tx} ${ty}" stroke="#fff" stroke-opacity=".55" fill="none"/>
<path d="M${r(mitte - halb)} ${r(y0)}L${r(mitte)} ${r(d + y0)}L${r(mitte + halb)} ${r(y0)}" stroke="#fff" stroke-opacity=".5" fill="none" stroke-linejoin="round"/>`;
  }

  const text = lagen.map((l) => {
    const cy = (l.z0 + l.z1) / 2 + y0 + ty / 2;
    const sx = x1 + tx + 10;
    const an = l.id === aktiv;
    return `<g class="lage${an ? ' lage--an' : ''}"><path d="M${r(x1 + tx / 2)} ${r(cy)}H${r(sx - 3)}"/><text x="${r(sx)}" y="${r(cy - 2)}">${l.name}</text><text class="wert" x="${r(sx)}" y="${r(cy + 12)}">${l.wert.replace(' µm', '\u00a0µm')}</text></g>`;
  }).join('');

  let haarkreis = '';
  if (haar) {
    const rad = 35 * m;
    const hx = x0 + rad + 6;
    haarkreis = `<g class="haar"><circle cx="${r(hx)}" cy="${r(y0 + rad)}" r="${r(rad)}"/><text x="${r(hx)}" y="${r(y0 + rad - 3)}">Haar</text><text x="${r(hx)}" y="${r(y0 + rad + 13)}">70\u00a0µm</text></g>`;
  }

  return `<defs>
<linearGradient id="glas-${marke}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff" stop-opacity=".62"/><stop offset=".25" stop-color="#cfe2ff" stop-opacity=".34"/><stop offset="1" stop-color="#a9c8f5" stop-opacity=".3"/></linearGradient>
<linearGradient id="glas-s-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe2ff" stop-opacity=".3"/><stop offset="1" stop-color="#8fb3e6" stop-opacity=".22"/></linearGradient>
<linearGradient id="blech-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9e1e9"/><stop offset=".35" stop-color="#a7b3c0"/><stop offset=".6" stop-color="#d4dce5"/><stop offset="1" stop-color="#94a1b0"/></linearGradient>
<linearGradient id="lack-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mische(farbe, '#ffffff', 0.16)}"/><stop offset=".55" stop-color="${farbe}"/><stop offset="1" stop-color="${mische(farbe, '#0a0f16', 0.34)}"/></linearGradient>
<linearGradient id="glanz-${marke}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="deckel-${marke}"><polygon points="${punkte(y(deckel))}"/></clipPath>
</defs>
${seite}${front}
<path d="${fugen}" stroke="#fff" stroke-opacity=".22" fill="none"/>
<g clip-path="url(#deckel-${marke})"><polygon points="${punkte(y(deckel))}" fill="url(#lack-${marke})"/><g fill="#fff">${flitter}</g><polygon points="${punkte(y([[x0 + (x1 - x0) * 0.08, 0], [x0 + (x1 - x0) * 0.34, 0], [x0 + (x1 - x0) * 0.34 + tx, ty], [x0 + (x1 - x0) * 0.08 + tx, ty]]))}" fill="url(#glanz-${marke})"/></g>
<path d="M${r(x0)} ${r(y0)}l${tx} ${ty}H${r(x1 + tx)}L${r(x1)} ${r(y0)}Z" stroke="#fff" stroke-opacity=".5" fill="none" stroke-linejoin="round"/>
${kerbe}
<path d="M${r(x0)} ${r(unten + y0)}H${r(x1)}l${tx} ${ty}" stroke="#fff" stroke-opacity=".3" stroke-dasharray="5 4" fill="none"/>
${haarkreis}${text}`;
}

/** Bedienung eines Lackschnitts. `wurzel` trägt data-schnitt. */
export function starteLackschnitt(wurzel, { ruhig = false } = {}) {
  const svg = wurzel.querySelector('.schnitt-svg');
  const regler = wurzel.querySelector('input[type=range]');
  const wert = wurzel.querySelector('[data-wert]');
  const titel = wurzel.querySelector('[data-titel]');
  const text = wurzel.querySelector('[data-text]');
  const link = wurzel.querySelector('[data-link]');
  const haarKnopf = wurzel.querySelector('[data-haar]');
  const stand = { tiefe: Number(regler.value), farbe: FARBEN[0].wert, haar: false, stufe: '' };
  let b = 0;
  let geplant = 0;

  const male = () => {
    geplant = 0;
    if (!b) return;
    const h = b < 430 ? 268 : Math.min(400, Math.max(300, Math.round(b * 0.58)));
    svg.setAttribute('viewBox', `0 0 ${b} ${h}`);
    svg.innerHTML = zeichne({ b, h, tiefe: stand.tiefe, farbe: stand.farbe, haar: stand.haar, marke: wurzel.id });
    const s = stufeZu(stand.tiefe);
    wert.textContent = `${stand.tiefe >= 113 ? 'über 113' : stand.tiefe}\u00a0µm`;
    regler.style.setProperty('--anteil', `${(stand.tiefe / regler.max) * 100}%`);
    regler.setAttribute('aria-valuetext', `${stand.tiefe} Mikrometer, ${s.titel}`);
    if (s.id !== stand.stufe) {
      stand.stufe = s.id;
      titel.textContent = s.titel;
      text.textContent = s.text;
      link.firstChild.textContent = s.link;
      link.setAttribute('href', `#${s.ziel}`);
      link.hidden = s.ziel === wurzel.closest('[data-ansicht]')?.dataset.ansicht;
      wurzel.querySelectorAll('[data-tiefe]').forEach((k) => k.setAttribute('aria-pressed', String(stufeZu(Number(k.dataset.tiefe)).id === s.id)));
    }
  };
  const plane = () => { geplant ||= requestAnimationFrame(male); };

  const messer = new ResizeObserver(([e]) => {
    const neu = Math.round(e.contentRect.width);
    if (neu && neu !== b) { b = neu; plane(); }
  });
  messer.observe(svg.parentElement);

  let fahrt = 0;
  const fahre = (ziel, dauer = 700) => {
    cancelAnimationFrame(fahrt);
    if (ruhig) { stand.tiefe = ziel; regler.value = ziel; plane(); return; }
    const von = stand.tiefe;
    const start = performance.now();
    const schritt = (jetzt) => {
      const p = Math.min(1, (jetzt - start) / dauer);
      const e = 1 - (1 - p) ** 3;
      stand.tiefe = Math.round(von + (ziel - von) * e);
      regler.value = stand.tiefe;
      male();
      if (p < 1) fahrt = requestAnimationFrame(schritt);
    };
    fahrt = requestAnimationFrame(schritt);
  };

  regler.addEventListener('input', () => { cancelAnimationFrame(fahrt); stand.tiefe = Number(regler.value); plane(); });
  wurzel.querySelectorAll('[data-tiefe]').forEach((k) => k.addEventListener('click', () => fahre(Number(k.dataset.tiefe))));
  wurzel.querySelectorAll('[data-farbe]').forEach((k) => k.addEventListener('click', () => {
    stand.farbe = k.dataset.farbe;
    wurzel.querySelectorAll('[data-farbe]').forEach((a) => a.setAttribute('aria-pressed', String(a === k)));
    plane();
  }));
  haarKnopf?.addEventListener('click', () => {
    stand.haar = !stand.haar;
    haarKnopf.setAttribute('aria-pressed', String(stand.haar));
    plane();
  });

  // Auftakt: Beim ersten Blick zieht sich der Kratzer einmal bis zur Starttiefe.
  const ziel = stand.tiefe;
  if (!ruhig) {
    const auge = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      auge.disconnect();
      if (Number(regler.value) === ziel) { stand.tiefe = 0; fahre(ziel, 1300); }
    }, { threshold: 0.35 });
    auge.observe(svg);
  }
}
