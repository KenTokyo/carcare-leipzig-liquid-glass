# Google Search Console: Website im Konto OALAB bestätigen (6.10)

**Auftrag (User, 2027-01-01):** Etappe 1 des Plans „Drei Websites ins SEO-Tool“ (oalab Project): Nachweis für Google auf die
Website, Inhaberschaft bestätigen, Seitenliste einreichen, im SEO-Tool verbinden. · **Status:** erledigt, live seit 01.01.2027, 18:53.

### ✅ Phase 1 — Nachweisdatei
**Ziel:** Google erkennt das Konto OALAB als Inhaber von `https://www.carcare-center.de/`. Besucher sehen davon nichts.
* [x] `public/google280a9090b4af5b3d.html` mit dem von Google vorgegebenen Inhalt. Datei statt Meta-Zeile oder DNS-Eintrag:
      kein Eingriff in `index.html` und Prerender, kein Termin mit KUPPER IT nötig.
* [x] Build grün, die Datei liegt unverändert in `dist/`. Die Wächter lesen nur `index.html` und `404.html`, Suche und
      Sitemap nur die Routen: Sie taucht nirgends auf.
* ⚠️ Datei stehen lassen: Google prüft sie immer wieder. Fehlt sie, erlischt der Zugang zu den Zahlen.

**Referenzen:**
`public/google280a9090b4af5b3d.html`

### ✅ Phase 2 — Bei Google anmelden
**Ziel:** Google kennt alle Unterseiten (6.10), das SEO-Tool zeigt Googles eigene Zahlen.
* [x] Inhaberschaft in der Search Console bestätigt (Methode: HTML-Datei)
* [x] `https://www.carcare-center.de/sitemap.xml` eingereicht: Status erfolgreich, 30 Seiten gelesen
* [x] Projekt „CarCare Center“ im SEO-Tool zugeordnet. Die ersten Zahlen kommen in den nächsten Tagen.
* [x] 6.10 in `docs/backlog/schleife-6.md` nachgetragen
* [x] Live geprüft: Nachweisdatei mit 200 ohne Umleitung, alle 30 Seiten erreichbar und im Text wie im eigenen Build,
      Startseite auf Computer und Handy wie vorher. Die Testseite hat die Datei auch, sie zog von selbst nach.

**Referenzen:**
`docs/backlog/schleife-6.md`

---

## Kommentare
### Phase 1 und 2
**Eingehalten:** Push-Stand vor jedem Push ✅, kein Dev-Server ✅, Build vor dem Push ✅, sichtbarer Text unverändert ✅.
**Auffälligkeiten:** keine Fehler. Die Jahreszahl in der Fußzeile steht im ausgelieferten HTML seit diesem Build auf 2027.
**Jetzt möglich, nicht Teil dieses Auftrags:** 404-Bericht der Search Console
(`docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md`) und Felddaten zu
Layout-Sprüngen (`docs/cls-layoutspruenge/tasks/2026-10-16-cls-layoutspruenge-optimierung-tasks.md`, O3).
