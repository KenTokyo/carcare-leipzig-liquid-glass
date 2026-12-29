// Rahmen um die Ansicht: Gerät umschalten, einpassen, zwischen allen Zuständen springen. Die Ansicht meldet ihre Liste selbst.
(() => {
  const $ = (id) => document.getElementById(id);
  const rahmen = $('ansicht'), geraet = $('geraet'), buehne = $('buehne'), auswahl = $('auswahl'), neues = $('neues');
  const HANDY = { b: 390, h: 844 };
  const COMPUTER = 1280; // schmaler wird die Ansicht nie: Im Fenster am Rand steht sonst die Tabletfassung
  let liste = [], hier = null, art = 'computer';
  const eigenesHandy = () => innerWidth <= 720;

  const einpassen = () => {
    const b = buehne.clientWidth, h = buehne.clientHeight;
    let breite = b, hoehe = h, mass = 1, x = 0, y = 0;
    if (!eigenesHandy() && art === 'handy') {
      mass = Math.min(1, (h - 56) / HANDY.h);
      breite = HANDY.b; hoehe = HANDY.h;
      x = (b - breite * mass) / 2; y = (h - hoehe * mass) / 2;
    } else if (!eigenesHandy()) {
      mass = Math.min(1, b / COMPUTER);
      breite = b / mass; hoehe = h / mass;
    }
    geraet.style.width = `${breite}px`; geraet.style.height = `${hoehe}px`;
    geraet.style.transform = `translate(${x}px,${y}px) scale(${mass})`;
  };
  new ResizeObserver(einpassen).observe(buehne);

  const merken = () => { try { history.replaceState(null, '', `#${art === 'handy' ? 'handy/' : ''}${hier ?? ''}`); } catch { /* als Datei in einem Rahmen gesperrt */ } };
  const senden = (was) => rahmen.contentWindow?.postMessage({ cc: 1, ...was }, '*');
  // Ansichten nur fürs Handy schalten das Gerät mit um.
  const gehe = (id, sofort = false) => {
    zu();
    if (art !== 'handy' && !eigenesHandy() && liste.find((s) => s.id === id)?.geraet === 'handy') { geraetWaehlen('handy', id); return; }
    senden({ gehe: id, sofort });
  };

  const pille = document.querySelector('.schalter i');
  const geraetWaehlen = (neu, ziel = hier) => {
    art = neu;
    document.body.dataset.geraet = eigenesHandy() ? 'computer' : neu;
    document.querySelectorAll('.schalter button').forEach((k) => {
      const an = k.dataset.geraet === neu;
      k.setAttribute('aria-pressed', an);
      if (an) { pille.style.width = `${k.offsetWidth}px`; pille.style.transform = `translateX(${k.offsetLeft}px)`; }
    });
    einpassen();
    merken();
    if (ziel) setTimeout(() => senden({ gehe: ziel, sofort: true }), 60);
  };
  document.querySelectorAll('.schalter button').forEach((k) => k.addEventListener('click', () => geraetWaehlen(k.dataset.geraet)));

  const zeigen = () => {
    const nr = liste.findIndex((s) => s.id === hier);
    if (nr < 0) return;
    $('wahl-name').textContent = `${liste[nr].gruppe}: ${liste[nr].name}`;
    $('wahl-zahl').textContent = `${nr + 1} von ${liste.length}`;
    auswahl.querySelectorAll('button').forEach((k) => k.setAttribute('aria-current', k.dataset.id === hier));
  };
  const aufbauen = () => {
    const gruppen = [...new Set(liste.map((s) => s.gruppe))];
    $('gruppen').replaceChildren(...gruppen.map((g) => {
      const kasten = document.createElement('div');
      kasten.className = 'gruppe';
      const titel = document.createElement('h2');
      titel.textContent = g;
      kasten.append(titel, ...liste.filter((s) => s.gruppe === g).map((s) => {
        const k = document.createElement('button');
        k.dataset.id = s.id; k.textContent = s.name;
        k.addEventListener('click', () => gehe(s.id));
        return k;
      }));
      return kasten;
    }));
  };

  const schalte = (knopf, kasten, an) => { kasten.hidden = !an; knopf.setAttribute('aria-expanded', an); };
  const zu = () => { schalte($('wahl'), auswahl, false); schalte($('neu'), neues, false); };
  $('wahl').addEventListener('click', () => { const an = auswahl.hidden; zu(); schalte($('wahl'), auswahl, an); });
  $('neu').addEventListener('click', () => { const an = neues.hidden; zu(); schalte($('neu'), neues, an); });
  buehne.addEventListener('pointerdown', zu);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') zu(); });
  const schritt = (n) => { if (!liste.length) return; const nr = Math.max(0, liste.findIndex((s) => s.id === hier)); gehe(liste[(nr + n + liste.length) % liste.length].id); };
  $('zurueck').addEventListener('click', () => schritt(-1));
  $('vor').addEventListener('click', () => schritt(1));

  addEventListener('message', (e) => {
    const m = e.data;
    if (!m || m.cc !== 1) return;
    if (m.liste) { liste = m.liste; aufbauen(); const wunsch = start.id; if (liste.some((s) => s.id === wunsch)) gehe(wunsch, true); }
    if (m.bei) { hier = m.bei; zeigen(); merken(); }
    if (m.beruehrt) zu();
  });

  const [erst, ...rest] = decodeURIComponent(location.hash.slice(1)).split('/');
  const start = erst === 'handy' ? { art: 'handy', id: rest.join('/') } : { art: 'computer', id: [erst, ...rest].join('/') };
  rahmen.srcdoc = JSON.parse($('inhalt').textContent);
  geraetWaehlen(start.art);
  document.fonts?.ready.then(() => geraetWaehlen(art));
})();
