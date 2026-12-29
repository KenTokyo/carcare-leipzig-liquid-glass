# Optimierung zu R32 (Zeichenlücken am MacBook)

**Bezug:** `docs/mac-zeichenluecken/tasks/2026-10-19-mac-zeichenluecken-tasks.md`
**Stand:** 2026-10-19. Nummern sind Repo-Befunde (`R32-a` …), keine Kundennummern.

| Nr. | Schwere | Befund | Beleg | Stand |
|---|---|---|---|---|
| **R32-a** | 🟠 | **Safari ist nicht gemessen.** Der Fehler ist in Chrome belegt (alle Versionen 143–155 auf dem Mac). WebKits eigene Aufnahmen zeichnen die Seite neu und zeigen Compositor-Lücken nicht; ein echtes Fensterfoto braucht die Bildschirmaufnahme-Freigabe von macOS, WebDriver für Safari die Einstellung „Entfernte Automatisierung erlauben“. Beides sind Sicherheitseinstellungen des Users. | `safaridriver`: „You must enable 'Allow remote automation'“; Fensterliste ohne Freigabe leer | ✅ Sichtprüfung durch den User am MacBook, 2026-10-19 nach dem Deploy: Chrome und Safari sauber. Gemessen ist Safari weiterhin nicht. |
| **R32-b** | 🟡 | **Warum Windows sauber war, ist nicht gemessen.** Auf dem Mac zeigt jedes Chromium den Fehler, auch headless, ohne GPU und bei Windows-typischen Fenstern (1920 × 945, 1536 × 730 bei 125 %). Vermutung: größeres Kachelbudget unter Windows/DirectX oder ein anderer Browser dort. | Phase 1 der Planung | ✅ gemessen 2026-12-29 (Windows 11, Chrome 150): Der eingespielte Fehler zeigt dort weder Lücke noch Masken, nur 14 Glasebenen mehr. Chrome legt die Ebenen unter Windows also anders an. Folge: `npm run zeichnen` urteilt nur am Mac, das Werkzeug sagt das jetzt selbst. |
| **R32-c** | 🟢 | **Volllauf dauert lange** (29 Routen × 4 Fenster, Retina-Aufnahmen, rund 30 min). | Lauf 2026-10-19 | ⬜ bei Bedarf: `--schnell` (nur 1440 × 790 Retina und 390 × 844, doppelte Schrittweite) für den Alltag; der Volllauf vor dem Livegang. |
| **R32-d** | 🟢 | **Werkzeug: Scheinbefunde im Bau** (Ausschnitt außerhalb des Bildes, Handy-Aufnahmen in CSS-Pixeln, Hintergrund-Tab mit falscher Bildgröße, ausbleibender Ebenenbaum). | Phase 2 | ✅ behoben (eigener Browser je Messstrang, Maßstab aus dem Bild, Fühler im Fenster) |
| **R32-f** | 🟡 | **Live-Messung blockiert:** Vercel schaltete nach vielen automatischen Abrufen eine Sicherheitsprüfung vor (403, Checkpoint). Das Werkzeug maß zuerst die Prüfseite („0 Befunde“). | Phase 7 | ✅ Werkzeug meldet Seiten ohne `main` als Messfehler (Exit 2); Sichtprüfung des Users am MacBook sauber. Optional: `--url` später erneut, wenn die Prüfung wieder weg ist. |
| **R32-e** | 🟢 | **In-App-Browser zeigte die Lücken auch, lief aber verborgen** (11 Bilder/s). Hätte als Beleg getäuscht, wäre der Fehler dort ein Darstellungsartefakt gewesen. | Phase 1 | ✅ als Hinweis in der Planung; Memory `layoutpruefung-headless-statt-pane` deckt es ab |

## Vorschläge für später (nicht beauftragt)

- **Glas-Budget als Regel im Werkzeug:** Neben „seitengroße Ebenen“ auch „sichtbare Weichzeichner-Ebenen je Fenster“
  begrenzen (heute höchstens 6 mobil, 4 am Desktop). Jedes neue Liquid-Glass-Element kostet eine Ebene samt
  Weichzeichner-Durchgang je Bild; auf schwachen Android-Geräten ist das spürbar, bevor es zu Lücken kommt.
- **`npm run zeichnen` in die Livegang-Liste** (`docs/deployment/`), zusammen mit `cls` und `weiterleitungen --live`.
