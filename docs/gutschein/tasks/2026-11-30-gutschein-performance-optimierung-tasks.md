# Optimierung zu „Gutschein-Pop-up: Seite seitdem langsam“ (R35)

**Angelegt:** 2026-11-30 · **Bezug:** `docs/gutschein/tasks/2026-11-30-gutschein-performance-tasks.md`
**Nummern:** Unterpunkte von R35 (`O<n>` nur in dieser Datei), keine Kundennummern.

| Nr. | Schwere | Befund | Messung | Stand |
|---|---|---|---|---|
| O1 | – | ~~Handy (CPU 4×): Öffnen des Pop-ups bringt ein langes Bild (150–190 ms)~~ | Spur ab Seitenstart, Drossel vor dem Einhängen: 0 Bilder über 25 ms, keine Aufgabe über 20 ms auf Haupt-, Raster- oder GPU-Thread (je zweimal lokal und live) | ✅ **kein Befund:** Messartefakt, die erste Messung schaltete die CPU-Drossel mitten in der Öffnung ein |
| O2 | 🟢 | Handy (CPU 4×): Schließen läuft mit rund 30 fps (15–17 von ~55 Bildern über 25 ms), alt wie neu; Ausblendung über `y`/`scale` rechnet framer-motion im Hauptthread | dto. | offen |
| O3 | 🟡 | Desktop: endlos stupsender Pfeil kostet trotz CSS rund 66 leere Hauptthread-Bilder je Stupser (Chrome rechnet Intersection Observer nach). Null nur, wenn der Pfeil irgendwann ruht | `npm run leerlauf` (Spalte „Hauptthread-Bilder“ der Besucherzeilen) | **Entscheidung Kunde:** z. B. drei Stupser je Seitenaufruf |
| O4 | 🟢 | Pop-up erscheint auch nach gezielten Sprüngen auf Startseiten-Abschnitte (Navbar „FAQ“, Suche → `/#faq`); landet jetzt richtig, unterbricht aber die Absicht | Anker-Messung Phase 4 | **Entscheidung Kunde:** Pop-up nur ohne Sprungziel |
| O5 | 🟢 | Nur `npm run leerlauf` misst als Besucher; `zeichnen`, `mobil`, `cls` sehen Pop-up und Leiste weiter nicht | Werkzeugvergleich | offen: gemeinsamer Besucher-Start in `scripts/lib/` |
| O6 | 🟢 | `useGutschein` exportiert, nirgends benutzt; Kontextwert je Render neu | Codelesen | offen (ohne Wirkung, solange niemand ihn nutzt) |
| O7 | 🟢 | Haupt-Bundle 470 KB / 132 KB gzip trägt den Code aller 29 Seiten; jede Seite lädt alles | Bundle-Größen Phase 5 | Vorschlag: Seiten per `React.lazy` aufteilen (größter Hebel für LCP/TBT am Handy), Prerender bleibt |

**Nachtrag 2026-12-25:** Pop-up und Seitenleiste sind auf Wunsch des Users entfernt (`2026-12-25-gutschein-knopf-aussparung-tasks.md`)
- O2, O3, O4: ✅ gegenstandslos (kein Pop-up, kein Pfeil, keine Unterbrechung nach Anker-Sprüngen)
- O5: ✅ gegenstandslos für den Gutschein; Knopf und Menüeintrag stehen im ausgelieferten HTML, jedes Werkzeug sieht sie
- O6: ✅ erledigt, `useGutschein` wird von Knopf und Menü benutzt, Kontextwert gemerkt
- O7: offen, unverändert

## O1 im Einzelnen
Erste Messung: Drossel per CDP erst gesetzt, als das Pop-up schon sichtbar war; das Umschalten selbst gab das lange Bild,
deshalb alt wie neu an derselben Stelle. Mit Drossel vor dem Einhängen (`oeffnen-erst.mjs`, Scratchpad) bleibt jedes Bild
unter 25 ms. Lehre für eigene Messungen: CPU-Drossel nie während des gemessenen Vorgangs umschalten.

## Kommentare
**Eingehalten:** gemessen statt geschätzt ✅, Kundenwünsche nicht still geändert (O3, O4 als Entscheidung) ✅, eigener Messfehler (O1) offen ausgewiesen statt behoben ✅
