# Google Search Console: Website im Konto OALAB bestätigen (6.10)

**Auftrag (User, 2027-01-01):** Etappe 1 des Plans „Drei Websites ins SEO-Tool“ (oalab Project): Nachweis für Google auf die
Website, Inhaberschaft bestätigen, Seitenliste einreichen, im SEO-Tool verbinden. · **Status:** Phase 1 umgesetzt, Phase 2 offen.

### ✅ Phase 1 — Nachweisdatei
**Ziel:** Google erkennt das Konto OALAB als Inhaber von `https://www.carcare-center.de/`. Besucher sehen davon nichts.
* [x] `public/google280a9090b4af5b3d.html` mit dem von Google vorgegebenen Inhalt. Datei statt Meta-Zeile oder DNS-Eintrag:
      kein Eingriff in `index.html` und Prerender, kein Termin mit KUPPER IT nötig.
* [x] Build grün, die Datei liegt unverändert in `dist/`. Die Wächter lesen nur `index.html` und `404.html`, Suche und
      Sitemap nur die Routen: Sie taucht nirgends auf.
* ⚠️ Datei stehen lassen: Google prüft sie immer wieder. Fehlt sie, erlischt der Zugang zu den Zahlen.

**Referenzen:**
`public/google280a9090b4af5b3d.html`

### ⬜ Phase 2 — Bei Google anmelden
**Ziel:** Google kennt alle Unterseiten (6.10), das SEO-Tool zeigt Googles eigene Zahlen.
* [ ] Inhaberschaft in der Search Console bestätigt
* [ ] `https://www.carcare-center.de/sitemap.xml` eingereicht
* [ ] Projekt „CarCare Center“ im SEO-Tool zugeordnet
* [ ] 6.10 in `docs/backlog/schleife-6.md` nachgetragen
