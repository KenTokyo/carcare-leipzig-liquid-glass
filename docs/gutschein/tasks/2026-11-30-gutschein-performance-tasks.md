# Gutschein-Pop-up: Seite seitdem langsam (R35)

## Improved prompt
User 2026-11-30: „Pull alle bisherigen Changes. Danach das aktuelle Deployment auf Performance-Probleme checken: Ich habe ein
Gutschein-Pop-up aufgebaut und gepusht, seitdem ist die Performance langsam.“
- **Rolle:** Web-Performance-Ingenieur (Chrome-Rendering, Compositor/GPU, framer-motion, Lenis)
- **Messgegenstand:** Live `https://www.carcare-center.de` und Testseite `carcare-center-test.vercel.app` (beide Bundle `index-CjGS6HoL.js`, Stand `b422626`)
- **Methode:** A/B auf demselben Deployment, Prüfbrowser (`navigator.webdriver` true, Pop-up und Leiste aus, wie jedes `npm run`-Werkzeug) gegen Besucher (`--disable-blink-features=AutomationControlled`, webdriver false); echte GPU (ANGLE Metal, Apple M5); MacBook 1440 × 900 @2 und Handy 393 × 851 @3
- **Rahmen:** Kundenwunsch bleibt (Pop-up bei jedem Startseiten-Aufruf, Leiste mit stupsendem Pfeil, dunkler Hintergrund mit Weichzeichner); nur Kosten senken, Verhalten und Aussehen gleich
- **Nicht:** pushen oder deployen (Live = `main`); Messskripte der Ad-hoc-Messung liegen im Scratchpad, Ergebnisse hier

### ✅ Phase 1: Deployment messen (Live, Stand `b422626`)
**Ziel:** Ursache der Langsamkeit belegen, nicht vermuten
* [x] **Leerlauf, Leiste sichtbar (/karriere, 7,4 s = zwei Pfeil-Perioden):**
  - MacBook: Prüfbrowser 5 Hauptthread-Bilder (0,7/s), 58 ms belegt; **Besucher 306 Bilder (41/s), 555 ms belegt, 131 Stil- und 131 Rasterläufe**
  - Handy: Prüfbrowser 3 Bilder, 29 ms; **Besucher 225 Bilder (30/s), 261 ms**, obwohl die Leiste dort `display: none` ist
  - Quelle jedes rAF-Rückrufs: `motion-C3vOQ_X_.js` (framer-motion-Bildschleife) → Pfeil in `GutscheinSeitenleiste.tsx`, `animate x … repeat: Infinity`
  - Startseite nach Schließen gleich (78 Bilder / 2 s, 173 ms statt 0 / 9 ms)
* [x] **Pop-up offen (Startseite):** Hauptthread ruhig (4 Bilder / 2 s); **GPU-Compositor 188 statt 101 ms je 2 s** (MacBook), weil `backdrop-blur-md` über dem laufenden Video jedes Videobild neu weichzeichnet
  - Versuch: Videos bei offenem Pop-up angehalten → CompositorGpuThread 60–122 → **0 ms**, VizCompositor 57 → 0
* [x] **Navbar-Sprung auf Startseiten-Anker (/karriere → /#…):** Pop-up öffnet nach ~910 ms, `useModal` hält Lenis mitten im Gleiten an, Seite bleibt stehen, auch nach dem Schließen
  - `#leistungen` 94 statt 88 px (Nachjustieren entfällt), `#gutschein` 184 px, **`#faq` 222 px** Oberkante (Soll 88)
* [x] **Laden:** unauffällig. LCP Hero-Bild 272–576 ms in beiden Modi, CLS 0, TBT Handy (CPU 4×) 127–142 ms in beiden Modi; Pop-up erscheint nach 3,8–4,1 s
* [x] **Scrollen (/karriere, Mausrad, CPU 1× und 6×):** am M5 bei 60 Hz kein Unterschied (Median 16,6 ms, p95 ≤ 17,6 ms); belastet wird Akku und Hauptthread, nicht die Bildrate dieses Rechners
* [x] **Bundle:** Formular (`GutscheinFormular.tsx` samt Importen) 26 KB min / 9,4 KB gzip im Haupt-Bundle jeder Seite (Haupt-Bundle 482 KB / 134,6 KB gzip), gebraucht erst beim Öffnen des Anfragefensters
* [x] **Warum kein Werkzeug es sah:** Pop-up und Leiste schalten sich bei `navigator.webdriver` ab (gegen Prerender und Suchindex). Jedes `npm run`-Werkzeug läuft mit Puppeteer, also webdriver true → Phase 4/8 der OA-14-Planung meldeten `zeichnen` und `mobil` grün, ohne das Pop-up je gesehen zu haben
**Referenzen:**
`components/gutschein/GutscheinSeitenleiste.tsx`
`components/gutschein/GutscheinDialog.tsx`
`docs/gutschein/tasks/gutschein-aktion-2026-11-23-tasks.md`

### ✅ Phase 2: Pfeil der Leiste ohne Bildschleife
**Ziel:** Stupsen bleibt (Kundenwunsch r2), kostet den Hauptthread so wenig wie möglich
* [x] framer-motion `animate x repeat: Infinity` → CSS-Keyframes `cc-gutschein-stupser` auf `transform` (`styles/gutschein.css`), gleicher Takt: 1,1 s Stupser (0 → −7 → 0 → −7 → 0 px, je Abschnitt ease-in-out), 2,6 s Ruhe, 1,2 s Verzögerung; `repeatDelay:2.6` nicht mehr im Bundle
* [x] unter `lg` (`display: none`) läuft eine CSS-Animation nicht → **Handy: 225 → 3 Bilder in 7,4 s, 261 → 21 ms**
* [x] `prefers-reduced-motion: reduce` → kein Stupsen
* [x] Chrome meldet `compositeFailed: 0` (Animation läuft im Compositor). **Rest am Desktop:** 132–137 leere Hauptthread-Bilder in 7,4 s (`MainFrameAborted`, kein JavaScript, kein Malen), nur während der Stupser. Ursache isoliert nachgestellt: Chrome rechnet bei jeder laufenden Compositor-Animation die Intersection Observer der Seite nach (Testseite: Pfeil allein 0 Bilder, mit einem Observer 65, mit einem Video 69). Nicht zu beheben, solange der Pfeil endlos stupst → O3
* [x] Desktop Full HD, CPU 4×, /karriere: **307 → 132 Bilder, 357 → 125 ms belegt, 129 → 0 Rasterläufe** (Basis ohne Pop-up-Code 7 Bilder, 27 ms)
**Referenzen:**
`components/gutschein/GutscheinSeitenleiste.tsx`
`styles/gutschein.css`

### ✅ Phase 3: Videos hinter Pop-up und Anfragefenster anhalten
**Ziel:** Weichzeichner rechnet nur einmal, Aussehen unverändert
* [x] `lib/hintergrundVideos.ts`: beim ersten offenen Fenster laufende `autoplay`-Videos anhalten, nach dem letzten (450 ms Nachlauf, nach der Ausblendung) nur diese wieder starten; Zähler, damit Pop-up → Anfragefenster die Videos nicht zwischendurch startet
  - nur `autoplay` (Hero, Navbar, Fußzeile, Betriebsvideo): Kartenvideos (`ExpandingCardAccordion`, `LeistungsKarten`) steuern sich über ihren Zustand; ein Neustart von hier liefe weiter, wenn die Karte inzwischen zu ist (beim Lesen gefunden, vor dem zweiten Build eingebaut)
* [x] eingehängt in `GutscheinDialog.tsx` (`useModal`) und, gleicher Mechanismus, im Anfrage-Dialog (`AnfrageDialog.tsx`, Bestand, `backdrop-blur-sm`)
* [x] Gemessen (Build 2, MacBook, Pop-up offen): GPU-Compositor **0 ms** je 2 s (live 60–188 ms); Schließen am MacBook 0–1 statt 3–4 Bilder über 25 ms
**Referenzen:**
`lib/hintergrundVideos.ts`
`components/gutschein/GutscheinDialog.tsx`
`components/AnfrageDialog.tsx`

### ✅ Phase 4: Pop-up wartet, bis Lenis angekommen ist
**Ziel:** Navbar-Sprung auf Startseiten-Anker landet, Pop-up kommt trotzdem
* [x] `zeigen()` in `GutscheinDialog.tsx`: solange `getLenis()?.isScrolling` (Gleiten oder Wischen), alle 200 ms erneut; danach Pop-up
* [x] Gemessen (MacBook, /karriere → /#…): `#leistungen`, `#gutschein`, `#faq` je **88 px** (live 94 / 184 / 222 px); Pop-up nach 1,3–1,9 s statt nach 0,9 s mitten im Gleiten
**Referenzen:**
`components/gutschein/GutscheinDialog.tsx`

### ✅ Phase 5: Formular erst bei Bedarf laden
**Ziel:** weniger JavaScript im Haupt-Bundle jeder Seite
* [x] `GutscheinFormular` per `React.lazy` + `Suspense` (Platzhalter `flex-1` in der festen Fensterhöhe, kein Sprung); `GutscheinKopf` in den Dialog verschoben, damit Kopf und Schließen-Knopf sofort stehen
* [x] vorladen erst nach `load` und im Leerlauf (`requestIdleCallback`, Safari 1,5 s), sobald Pop-up oder Leiste erscheint; `oeffnen()` lädt ebenfalls. Gemessen: Chunk ab 100–105 ms, `load` endet bei 47–53 ms (lokal); erste Fassung lud schon während des Seitenaufbaus
* [x] **`FormularGrenze`** (Fehlergrenze um `Suspense`): Scheitert das Nachladen (offener Tab nach neuem Deployment, alter Chunk-Name 404), stand ohne sie die ganze Seite weiß, weil `lazy` beim Rendern wirft. Jetzt Hinweis „Das Formular lässt sich gerade nicht laden …“ mit Knopf „Seite neu laden“. Geprüft mit blockiertem Chunk: Fenster 800 px hoch, Hinweis da, Seite lebt, keine Konsolenfehler (Vorladen fängt die Ablehnung ab)
* [x] Gemessen (Build 4): Haupt-Bundle **481.834 → 471.040 B** (−10,8 KB zu parsen), gzip 134.314 → 131.976 B; eigener Chunk `GutscheinFormular-*.js` 14,3 KB / 5,0 KB gzip. Weniger als geschätzt (9,4 KB gzip), weil Felder, Prüfregeln und Paketdaten auch anderswo gebraucht werden und im Haupt-Bundle bleiben
**Referenzen:**
`components/gutschein/GutscheinDialog.tsx`
`components/gutschein/GutscheinFormular.tsx`

### ✅ Phase 6: Messwerkzeug sieht, was Besucher sehen
**Ziel:** Rückfall wie diesen meldet `npm run leerlauf` künftig selbst
* [x] Besucherdurchgang in `check-leerlauf.mjs` (Chrome ohne Automatisierungskennung): Leerlauf mit Leiste (/, /karriere × Desktop, Smartphone, 4 s) und Anker /karriere → /#faq; läuft bei `npm run leerlauf` mit, einzeln `-- --besucher`; `-- --basis <url>` misst ein Deployment
* [x] hart (A) ≤ 10 rAF-Rückrufe mit allem, was läuft; hart (B) ≤ 10 Bilder mit angehaltenen gewollten Animationen (`GEWOLLT`: Pfeil, mit Grund; nicht die Grenze hochgesetzt)
* [x] Messfehler (Exit 2), wenn webdriver doch true ist, das Pop-up nicht erscheint oder die Leiste am Desktop fehlt
* [x] **Gegen live vor R35:** 9 Befunde (4 × JavaScript-Bildschleife 123–173 rAF, 4 × Bilder, `#faq` bei 215 px) ✅; **Gegenprobe:** Dauerschleife als Besucher 4 von 4, Dialog im Anker-Sprung gemeldet ✅
* [x] `docs/messwerkzeuge.md`, `CLAUDE.md` (Werkzeugzeile, drei Umsetzungsprinzipien), R-Register (`docs/mobil-startseite/tasks/2026-10-16-mobil-startseite-optimierung-tasks.md`, nächste freie R36)
**Referenzen:**
`scripts/check-leerlauf.mjs`
`docs/messwerkzeuge.md`

### ✅ Phase 7: Build, Vorher/Nachher, alle Werkzeuge
* [x] `npm run build` (Build 4, 30.11.2026 19:58): 30/30 vorgerendert, Suchindex 29 Seiten, FAQ-HTML 29/29, Gedankenstriche 0, Typprüfung ✅
* [x] Ad-hoc-Messung live gegen lokal (Zahlen in Phasen 2 bis 5); Öffnen/Schließen des Pop-ups: MacBook ohne Ruckler; Handy CPU 4× Öffnen ohne Bild über 25 ms (erste Messung mit 150–190 ms war ein Messartefakt, O1), Schließen rund 30 fps wie live (O2)
* [x] gegen Build 4 grün: `leerlauf` (29 Routen × 2 Fenster, Gleiten, **Besucherdurchgang**), `mobil`, `nav` 76/76, `faq-mobil` 26 Routen, `akkordeon`, `aussparung`, `zielgruppen`, `kontrast` 6344 Stellen ohne AA-Fehler, `meta` 0 außerhalb
* [x] `zeichnen` und `cls` im Gesamtlauf ohne Urteil: Mess-Chrome brach weg („Connection closed“ nach bestandener Eichung, bzw. Navigations-Timeout 90 s), Rechner mit 16 GB und vielen offenen Programmen (~300 MB frei). In Stapeln wiederholt: `/`, `/karriere`, `/kontakt` je 0 Befunde (zeichnen 12 Stellen, Eichung 90,5 % Lücke erkannt; cls 12 Messungen CPU 4×); übrige 26 Routen in vier Stapeln: `zeichnen` 104 Stellen, `cls` 104 Messungen, je 0 Befunde → **alle 29 Routen grün**
* [x] Fehlergrenze und Vorladen geprüft (Phase 5)

## Kommentare
### Phasen 2 bis 7
**Eingehalten:** unter 700 Zeilen (Dialog 314, Leerlauf-Skript 586) ✅, Kundenverhalten unverändert (Pop-up bei jedem Startseiten-Aufruf, endloser Pfeil, Weichzeichner) ✅, CSS vor JavaScript ✅, Pflichtfrage „was besteht, ohne in Ordnung zu sein“ im Skriptkopf ✅, Gegenprobe gegen alten Stand und eingespielte Fehler ✅, Textregeln (kein Gedankenstrich, Sie) im neuen Hinweistext ✅, UTF-8 ohne Mojibake ✅, nicht gepusht ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch (behoben):** Nachladen per `lazy` ohne Fehlergrenze hätte bei einem alten Tab nach dem Deployment die ganze Seite weiß gemacht → `FormularGrenze`
2. 🟠 **Hoch (behoben):** erste Fassung des Video-Helfers startete auch zustandsgesteuerte Kartenvideos neu → nur `autoplay`
3. 🟡 **Mittel (offen, O3):** Chrome erzeugt für jede Compositor-Animation leere Hauptthread-Bilder, sobald die Seite einen Intersection Observer hat; Null nur mit ruhendem Pfeil
4. 🟡 **Mittel (offen):** `zeichnen` und `cls` brechen auf diesem Rechner im Gesamtlauf weg (Speicher); in Stapeln messbar. Vorschlag: Werkzeuge mit weniger parallelen Tabs, wenn wenig Speicher frei ist
5. 🟢 **Gering (behoben):** Vorladen lief während des Seitenaufbaus und meldete Ablehnungen in der Konsole

### Phase 1
**Eingehalten:** gemessen statt geschätzt ✅, A/B auf demselben Deployment ✅, echte GPU ✅, nichts live geändert ✅
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch:** Dauer-Bildschleife des Pfeils auf jeder Seite und jedem Gerät (R26-Rückfall: 30 bis 41 Hauptthread-Bilder je Sekunde ohne Eingabe)
2. 🟠 **Hoch:** Pop-up hält Lenis mitten im Anker-Sprung an → Seite steht bis 134 px vor dem Ziel
3. 🟠 **Hoch:** Messwerkzeuge blind für Pop-up und Leiste (`navigator.webdriver`); OA-14-Prüfungen grün ohne Prüfgegenstand
4. 🟡 **Mittel:** Weichzeichner über laufendem Video verdoppelt die GPU-Compositor-Last, solange ein Gutscheinfenster offen ist
5. 🟢 **Gering:** Formular im Haupt-Bundle jeder Seite (9,4 KB gzip)
