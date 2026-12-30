# Schneller Seitenaufbau am Handy: ohne die neue Wissensseite auf die Live-Seite

Stand 2026-12-30 · Branch `hauptseite-ladezeit`, abgezweigt vom Live-Stand `e3eb802` (`origin/main`). Auftrag des Users vom 2026-12-30: Der Umbau für das schnelle Laden kommt auf die Live-Seite, alles vom neuen Blog auf die eigene Blog-Testseite.

**Ausgangslage:** Der Umbau entstand auf den Branches `startseite-ladezeit` und `leistungsseiten-ladezeit`, und die bauen auf dem Blog-Branch auf. Was dort gemessen und entschieden wurde, steht in `docs/startseite-ladezeit/` und `docs/leistungsseiten-ladezeit/` und gilt unverändert. Hier geht es nur um die Trennung.

## Wege zur Trennung
1. Blog-Branch mitnehmen und die Wissensseite abschalten: brächte Entwürfe, neue Adressen und Weiterleitungen ins Live-Paket. Verworfen.
2. Die Commits einzeln übertragen: Rund 20 Commits mischen beides, jeder zweite bräche. Verworfen.
3. **Gewählt:** Unterschied zwischen Blog-Branch und fertigem Umbau als eine Änderung auf den Live-Stand legen, dazu die wenigen Bausteine, die der Umbau aus dem Blog-Branch braucht, und danach alles neu prüfen.

---

### ✅ Phase 1 — Trennen
**Ziel:** Nur der Seitenaufbau, nichts vom neuen Blog.
* [x] Änderung auf den Live-Stand gelegt, Konflikte in zehn Dateien von Hand gelöst
* [x] Aus dem Blog-Branch übernommen, weil der Umbau es braucht: `lib/erstaufbau.ts`, `lib/seitenwechsel.ts`, `scripts/lib/erst-der-inhalt.mjs`, `scripts/lib/dist-ordner.mjs`, `components/FaqListe.tsx` (geschlossene Antworten bleiben auffindbar), Standbild und kleine Wortmarke für den Seitenkopf, die Vorschau „wie im Netz“ in `vite.config.ts`, die angepassten Messwerkzeuge
* [x] Nicht übernommen: Seiten, Texte, Fotos und Gestaltung des neuen Wissensbereichs, seine Adressen, Weiterleitungen, Entwürfe und Prüfungen
* [x] **Gemeinsame Dateien bleiben gleich.** `lib/erstaufbau.ts`, `lib/seitenwechsel.ts`, `scripts/prerender.mjs` und `scripts/lib/{erst-der-inhalt,dist-ordner,dist-stand}.mjs` stehen hier Zeile für Zeile wie auf dem Blog-Branch, auch wo sie den neuen Wissensbereich nennen. So gibt es beim späteren Zusammenführen kaum Konflikte
* [x] `components/PhotoBackdrop.tsx` ist ebenfalls die Fassung vom Blog-Branch. Dazu gehört eine kleine Berichtigung: Das Foto endet 2 px vor seiner Kante, damit bei 125 oder 150 % Bildschirmgröße keine graue Linie am Rand steht
* [x] Der bisherige Wissensbereich (`/autoaufbereitung-wissen` und sieben Artikel) bekommt den neuen Seitenaufbau ebenso
* [x] Vergleich Bild für Bild als eigene Datei `scripts/lib/tausch-beobachten.mjs`, Prüfung des ausgelieferten HTML als `scripts/check-erster-inhalt.mjs` im `postbuild`. Beides steckte vorher in Prüfungen des Blogs
**Referenzen:**
`scripts/check-erster-inhalt.mjs`
`scripts/lib/tausch-beobachten.mjs`
`App.tsx`

### ✅ Phase 2 — Bauen und prüfen
**Ziel:** Alle Werkzeuge aus `CLAUDE.md` am neuen Build, dazu ihre Gegenproben, und der Live-Stand als Vergleich.
* [x] Build vom 30.12.2026, 01:02 Uhr: 30 Seiten und `404.html`, dieselben Adressen, dieselbe `sitemap.xml` und `robots.txt` wie live. Keine Spur von `/wissen` oder einem Artikelentwurf
* [x] Text, Links, Überschriften, Titel, Beschreibungen und strukturierte Daten Seite für Seite mit dem Live-Stand verglichen: kein Unterschied
* [x] Werkzeuge:

| Werkzeug | Ergebnis |
|---|---|
| `startseite` | ok, größtes Element 2,23 s (Mitte), Gegenprobe 14 von 14. Der Live-Stand fällt mit 22 Funden durch |
| `seiten` | ok auf 29 Seiten, größtes Element 1,66 bis 2,48 s, Gegenprobe 17 von 17, mit `tausch --alles` 555 Stellen. Der Live-Stand fällt mit 58 Funden durch |
| `check-erster-inhalt` (neu, im `postbuild`) | ok, Gegenprobe 14 von 14 |
| `cls` | 30 Seiten × 4 Fenster, keine Befunde, keine Hinweise |
| `leerlauf`, `akkordeon`, `nav` (110 von 110), `faq-mobil`, `zielgruppen`, `aussparung` | ok |
| `mobil` | 0 harte Befunde, Hinweise nur zu Schrift unter 12 px wie bisher |
| `kontrast` | 6654 Textstellen, keine unter WCAG AA |
| `lektorat` | 0 K, 35 H, am Text hat sich nichts geändert |
| `meta`, `nummern`, `weiterleitungen`, `tote-dateien`, `gedankenstriche`, `tsc` | ok |
| `bilder` | ok, alle Bildnummern unverändert |
| `zeichnen` | 30 Seiten × 4 Fenster ohne Befund. Ein Urteil gibt es nur am Mac, Windows zeigt den Fehler nicht |

**Referenzen:**
`scripts/check-seiten.mjs`
`scripts/check-startseite.mjs`
`docs/messwerkzeuge.md`

### ✅ Phase 3 — Vorher und nachher
**Ziel:** Zahlen für genau diesen Stand gegen den, der bis dahin live war.
* [x] Nachgestelltes Handy (393 × 780, dpr 2,75, 1,6 MBit/s, 150 ms, CPU 4×, HTTP/2, leerer Zwischenspeicher), je sechs Läufe, Mitte in Sekunden:

| Seite | erster Inhalt | größtes Element | App |
|---|---|---|---|
| `/` | 3,9 → 1,8 | 16,1 → 2,2 | 10,4 → 5,4 |
| `/unfallinstandsetzung-leipzig` | 5,3 → 1,9 | 6,5 → 2,1 | 5,0 → 3,8 |
| `/fahrzeugaufbereitung-leipzig` | 4,5 → 2,1 | 5,6 → 2,3 | 4,0 → 4,1 |
| `/ueber-uns` | 3,3 → 1,9 | 7,7 → 2,1 | 7,0 → 3,8 |
| `/kontakt` | 3,7 → 1,7 | 4,9 → 1,7 | 3,3 → 2,8 |
| `/autoaufbereitung-wissen` | 3,8 → 1,8 | 4,9 → 1,8 | 3,3 → 2,9 |
| `/autoaufbereitung-wissen/spot-repair` | 3,7 → 1,7 | 3,7 → 1,7 | 3,3 → 2,8 |

* [x] Einzelne Läufe liegen darüber: auf `/unfallinstandsetzung-leipzig` einer von zwölf bei 2,59 s
* [x] Aussehen der fertigen Seiten, alt gegen neu in jeder Fensterhöhe, Punkt für Punkt: Handy 374 Stellen, Rechner 224. Keine Seite ändert ihre Höhe. Abweichungen nur in einem bewegten Symbol oben rechts (höchstens 45 Punkte) und in der Körnung einiger Fotos. Das große Foto hinter den Seiten ist rundum 2 px kleiner (siehe Phase 1), beim Vergleich war es ausgeblendet und wurde an Aufnahmen angesehen
**Referenzen:**
`lib/erstaufbau.ts`
`components/PhotoBackdrop.tsx`

### Phase 4 — Hochladen und nachsehen
* [x] Übersicht `docs/push-stand/`, dann auf `main` (`739222e`, seit 30.12.2026, 02:25 Uhr live)
* [x] Jede Seite und jede neue Datei live mit dem geprüften Build verglichen: 28 Unterseiten gleich, `/karriere` ohne sichtbaren Unterschied, **die Startseite nicht**
* [x] **Startseite war im HTML so festgehalten, wie sie ganz unten aussieht:** Knopfleiste am Handy weg und Abläufe beim letzten Schritt, bis die App da ist. Ursache: Die Baumaschine zeichnet so langsam, dass der Prerender ihre Pause nach dem Zurückscrollen für Ruhe hielt. Mit verlangsamten Bildern hier nachgestellt, `stehtStill` wartet jetzt auf gezeichnete Bilder, und `check-erster-inhalt.mjs` hält den Bau an, falls es wieder passiert
* [x] **`npm run smoke` fand auf der Startseite keine strukturierten Daten.** Sie waren da, trugen aber ein zusätzliches Merkmal am `<script>`. Google liest das, einfache Leser nicht unbedingt. Das Merkmal ist weg, die Prüfung achtet darauf
* [x] Neu gebaut: Unterseiten Byte für Byte wie vorher, nur `/` und `404.html` anders. `startseite` (Gegenprobe 14 von 14), `check-erster-inhalt` (Gegenprobe jetzt 16 von 16), `cls -- /`, `meta` und `tsc` noch einmal ok
* [ ] Zweite Fassung live nachgesehen
**Referenzen:**
`scripts/prerender.mjs`
`scripts/check-erster-inhalt.mjs`

---

## Kommentare
### Phase 1 bis 3
**Eingehalten**: nichts vom neuen Blog im Build ✅, sichtbarer Text unverändert ✅, unter 700 Zeilen je Datei ✅, neue Prüfung mit Gegenprobe und Pflichtfrage ✅, Prüfungen schlagen am Live-Stand an ✅, Bildnummern unverändert ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel:** Ein eingebauter Fehler der neuen Prüfung blieb zuerst stumm (Startskript mit falscher App), weil die Probe nach der falschen Schreibweise suchte. Berichtigt, jetzt 14 von 14.
2. 🟢 **Niedrig, für später:** `scripts/check-erster-inhalt.mjs` und `scripts/lib/tausch-beobachten.mjs` haben auf dem Blog-Branch ein Gegenstück (`check-wissen-html.mjs`, `scripts/lib/wissen/uebernahme.mjs`). Beim Zusammenführen bleibt je eines.
3. 🟠 **Hoch, behoben:** Der Bau bei Vercel kann ein anderes HTML ergeben als der Bau am eigenen Rechner. Beide Funde aus Phase 4 fielen erst durch den Vergleich nach dem Hochladen auf. Nach jedem Hochladen deshalb `npm run smoke -- --seit HEAD`.
4. 🟢 **Niedrig:** Alle Sekunden sind nachgestellt. Was Besucher erleben, zeigt PageSpeed Insights gegen die Live-Adresse.
