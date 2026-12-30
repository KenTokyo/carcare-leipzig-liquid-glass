# Schneller Seitenaufbau am Handy: ohne die neue Wissensseite auf die Live-Seite

Stand 2026-12-30 · Branch `hauptseite-ladezeit`, abgezweigt vom Live-Stand `e3eb802` (`origin/main`). Auftrag des Users vom 2026-12-30: Der Umbau für das schnelle Laden kommt auf die Live-Seite, alles vom neuen Blog auf die eigene Blog-Testseite.

**Ausgangslage:** Der Umbau entstand auf den Branches `startseite-ladezeit` und `leistungsseiten-ladezeit`, und die bauen auf dem Blog-Branch auf. Was dort gemessen und entschieden wurde, steht in `docs/startseite-ladezeit/` und `docs/leistungsseiten-ladezeit/` und gilt unverändert. Hier geht es nur um die Trennung.

## Wege zur Trennung
1. Blog-Branch mitnehmen und die Wissensseite abschalten: brächte Entwürfe, neue Adressen und Weiterleitungen ins Live-Paket. Verworfen.
2. Die Commits einzeln übertragen: Rund 20 Commits mischen beides, jeder zweite bräche. Verworfen.
3. **Gewählt:** Unterschied zwischen Blog-Branch und fertigem Umbau als eine Änderung auf den Live-Stand legen, dazu die wenigen Bausteine, die der Umbau aus dem Blog-Branch braucht, und danach alles neu prüfen.

---

### Phase 1 — Trennen
**Ziel:** Nur der Seitenaufbau, nichts vom neuen Blog.
* [x] Änderung auf den Live-Stand gelegt, Konflikte in zehn Dateien von Hand gelöst
* [x] Aus dem Blog-Branch übernommen, weil der Umbau es braucht: `lib/erstaufbau.ts`, `lib/seitenwechsel.ts`, `scripts/lib/erst-der-inhalt.mjs`, `scripts/lib/dist-ordner.mjs`, `components/FaqListe.tsx` (geschlossene Antworten bleiben auffindbar), Standbild und kleine Wortmarke für den Seitenkopf, die Vorschau „wie im Netz“ in `vite.config.ts`, die angepassten Messwerkzeuge
* [x] Nicht übernommen: Seiten, Texte, Fotos und Gestaltung des neuen Wissensbereichs, seine Adressen, Weiterleitungen, Entwürfe und Prüfungen
* [x] Der bisherige Wissensbereich (`/autoaufbereitung-wissen` und sieben Artikel) bekommt den neuen Seitenaufbau ebenso
* [x] Vergleich Bild für Bild als eigene Datei `scripts/lib/tausch-beobachten.mjs`, Prüfung des ausgelieferten HTML als `scripts/check-erster-inhalt.mjs` im `postbuild`. Beides steckte vorher in Prüfungen des Blogs
**Referenzen:**
`scripts/check-erster-inhalt.mjs`
`scripts/lib/tausch-beobachten.mjs`
`App.tsx`

### Phase 2 — Bauen und prüfen
**Ziel:** Alle Werkzeuge aus `CLAUDE.md` am neuen Build, dazu ihre Gegenproben, und der Live-Stand als Vergleich.
* [ ] Build ohne Fehler, keine Spur von `/wissen` darin
* [ ] `npm run startseite`, `npm run seiten`, beide mit Gegenprobe und am Live-Stand
* [ ] übrige Werkzeuge
* [ ] Bildnummern unverändert

### Phase 3 — Vorher und nachher
* [ ] Zeiten am nachgestellten Handy, Live-Stand gegen neuen Stand
* [ ] Aussehen Punkt für Punkt verglichen

### Phase 4 — Hochladen und nachsehen
* [ ] Übersicht `docs/push-stand/`, dann auf `main`
* [ ] Live nachgesehen: Dateien, Adressen, Fehlerseite, Verhalten im Browser
