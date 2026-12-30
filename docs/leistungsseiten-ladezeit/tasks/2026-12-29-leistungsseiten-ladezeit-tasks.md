# Leistungsseiten und übrige Seiten: Inhalt sofort zeigen

Stand 2026-12-29 · Branch `leistungsseiten-ladezeit`, abgezweigt von `startseite-ladezeit`. Umsetzung von L11 und L12 aus `docs/startseite-ladezeit/tasks/2026-12-29-startseite-ladezeit-optimierung-tasks.md`, freigegeben vom User am 2026-12-29.

**Aufgabe:** 21 Seiten leeren beim Laden noch ihren fertigen Inhalt und warten auf die App. Am Handy mit schwachem Netz steht ihr größtes Element deshalb erst nach 3,4 bis 7,0 s da. Sie sollen ihren Inhalt behalten wie Startseite und Wissensbereich. Ziel höchstens 2,5 s (`SEO-GEO-STANDARDS.md` 2.2), ohne dass sich ihr Aussehen ändert.

**Betroffen:** alle Leistungsseiten (`/…-leipzig`), `/leistungen`, `/privatkunden`, `/geschaeftskunden`, `/kontakt`, `/karriere`, `/ueber-uns`, `/impressum`, `/datenschutz`. Nicht betroffen: Startseite, Wissensbereich, `404.html`.

**Messaufbau, für alle Zahlen gleich:** Chrome ohne Fenster, 393 × 780, dpr 2,75, 1,6 MBit/s, 150 ms, Prozessor 4× gebremst, eigener kleiner Server mit HTTP/2 (so spricht der Live-Server), Brotli und `Content-Length`.

---

### ✅ Phase 1 — Messen und lesen
**Ziel:** Wissen, worauf jede Seite wartet, bevor etwas geändert wird.
* [x] Alle 21 Seiten am alten Stand gemessen, je drei Läufe, Mitte in Sekunden:

| Seite | erster Inhalt | größtes Element | App |
|---|---|---|---|
| /kontakt | 3,06 | 3,56 | 2,78 |
| /unfallinstandsetzung-leipzig | 3,84 | 4,51 | 3,50 |
| /fahrzeugaufbereitung-leipzig | 3,47 | 4,17 | 3,11 |
| /leasingrueckgabe-leipzig | 4,05 | 4,78 | 3,59 |
| /privatkunden | 3,67 | 4,38 | 3,34 |
| /geschaeftskunden | 4,00 | 4,72 | 3,58 |
| /leistungen | 3,28 | 4,02 | 3,51 |
| /aussenaufbereitung-leipzig | 4,38 | 5,18 | 3,65 |
| /innenaufbereitung-leipzig | 3,80 | 4,47 | 3,32 |
| /gutschein-fahrzeugaufbereitung-leipzig | 3,68 | 4,72 | 3,29 |
| /smart-repair-leipzig | 3,54 | 4,13 | 3,05 |
| /autolackierung-leipzig | 3,94 | 4,70 | 3,53 |
| /dellenentfernung-leipzig | 3,49 | 4,29 | 3,15 |
| /hagelschadenreparatur-leipzig | 3,54 | 4,31 | 3,20 |
| /felgenreparatur-leipzig | 3,42 | 4,20 | 3,14 |
| /fuhrparkservice-leipzig | 3,36 | 4,14 | 3,11 |
| /autoglas-leipzig | 3,50 | 4,37 | 3,35 |
| /ueber-uns | 3,16 | 6,96 | 6,24 |
| /karriere | 3,21 | 6,97 | 6,40 |
| /impressum | 3,17 | 4,05 | 2,84 |
| /datenschutz | 3,43 | 3,43 | 2,92 |

* [x] **Als größtes Element zählt mal der Text, mal das Foto.** Das Foto hinter der Seite blendet ein. Was ganz unsichtbar beginnt, lässt Chrome aus, dann bleibt der Absatz unter der Überschrift (`PageHero`) das größte Element. In einem Teil der Läufe zählte es das Foto trotzdem, auf `/autolackierung-leipzig` in drei von drei. Berichtigt in Phase 3, zuerst stand hier nur der Text. Folge für die Reihenfolge: Text und Foto müssen beide früh kommen, und das Foto darf dem Text nicht die Leitung nehmen.
* [x] **Auf `/ueber-uns` und `/karriere` lädt der Browser im geleerten Inhalt schon Fotos und Videos**, bevor die App da ist. Deshalb sind diese beiden doppelt so langsam.
* [x] Das Foto hinter den Seiten wiegt 39 bis 426 KB. Am hochkant gehaltenen Handy sieht man davon nur das mittlere Drittel.
**Referenzen:**
`docs/startseite-ladezeit/tasks/2026-12-29-startseite-ladezeit-tasks.md`
`components/PageBlocks.tsx`

### ✅ Phase 2 — Leichtere Fotos fürs Handy (L12)
**Ziel:** Das Foto hinter der Seite kommt am Handy früh, ohne die App aufzuhalten, und zeigt genau denselben Ausschnitt.
* [x] **17 Hochkant-Ausschnitte als AVIF**, zusammen 757 statt 2.728 KB, je Foto 13 bis 101 statt 39 bis 426 KB. Liste und Regel in `data/seitenfotos.ts`, erzeugt von `npm run handyfotos` (`scripts/build-handyfotos.mjs`). `<picture>` in `PhotoBackdrop`, nur hinter ganzen Seiten und nur in Fenstern, die höchstens 7 zu 10 breit sind. Alle anderen und Browser ohne AVIF nehmen das WebP wie bisher.
* [x] Unter den weißen Schleiern, wie man das Foto auf der Seite sieht, weicht der Ausschnitt im Mittel um 0,05 bis 0,24 von 255 Stufen vom WebP ab.
* [x] Die beiden Seiten mit einem Video im Hintergrund (`/ueber-uns`, `/autolackierung-leipzig`) zeigen ihr Standbild jetzt als Foto unter dem Video statt als `poster`. Nur so kann der Browser die leichte Fassung wählen.
* [x] Herkunft (`data/bildherkunft.ts`), Bildinventar und Metadaten (Urheber, Vermerk zur KI-Bearbeitung) kennen die neuen Dateien.
**Referenzen:**
`data/seitenfotos.ts`
`scripts/build-handyfotos.mjs`
`components/PhotoBackdrop.tsx`

### ✅ Phase 3 — Der Inhalt bleibt stehen
**Ziel:** Text zuerst, dann das Foto dahinter, dann die App, dann der Rest.
* [x] `prerender.mjs`: Alle echten Seiten stehen im Endzustand im HTML (`artVon`, `stehtStill`), nur `404.html` wird noch geleert.
* [x] `erst-der-inhalt.mjs`: dritte Art `seite`. Das Foto beginnt erst, wenn die Schrift da ist, und blendet ein wie heute. Danach kommt die App, danach die Fotos weiter unten. Auf Seiten ohne Foto kommt die App mit dem Text, und wer die App schon im Zwischenspeicher hat, wartet nicht auf das Foto.
* [x] **Frühe Tipps gehen nicht verloren:** Knöpfe, geschlossene Karten und „Auch als Gutschein“ wirken, sobald die App da ist. „Termin anfragen“ führt ohne App auf `/kontakt`. Ein Formular schickt vor der App nichts ab.
**Referenzen:**
`scripts/lib/erst-der-inhalt.mjs`
`scripts/prerender.mjs`
`lib/erstaufbau.ts`

### ✅ Phase 4 — Den Tausch nicht sehen
**Ziel:** Was beim Laden zu sehen war, blendet mit der App nicht noch einmal ein. Weiter unten bleibt alles wie bisher.
* [x] Bausteine: Seitenkopf, Karten, Abläufe, Preise, Zeitstrahl, Stimmen, Jobbereiche und Fragen tragen `data-auftritt` und stehen sofort da, wenn sie vor der App schon zu sehen waren. Das Foto hinter der Seite macht genau dort weiter, wo die ausgelieferte Fassung mit dem Einblenden war (`fotoStand`).
* [x] Eingetragenes in Formularen, angehängte Dateien, der gewählte Reiter, die Stelle auf der Seite und der Tastaturfokus bleiben erhalten (`uebertrage`, `lib/erstaufbau.ts`).
* [x] Rechner: Kartenreihen und Fußzeile haben schon vor der App ihre Maße. Der Prerender zeichnet für ein schmales Fenster, die Maße dafür stehen als Regeln im HTML.
* [x] Verglichen auf allen 21 Seiten in jeder Fensterhöhe, Handy (283 Stellen) und Rechner (165 Stellen), Lage und Deckkraft Bild für Bild und dazu Punkt für Punkt.
**Referenzen:**
`components/PageBlocks.tsx`
`lib/erstaufbau.ts`
`components/Footer.tsx`

### ✅ Phase 5 — Prüfung
**Ziel:** Ein Befehl misst alle 21 Seiten und schlägt am alten Stand an.
* [x] **`npm run seiten`**, knapp zwei Minuten, fünf Teile: Ladezeit, Fotos, Tausch, Bildpunkte, Bedienung vor der App. Welche Seiten es gibt, liest sie aus der Sitemap, neue sind von selbst dabei. `-- tausch --alles` geht jede Fensterhöhe jeder Seite durch.
* [x] 17 Gegenproben, alle gemeldet. Der alte Stand fällt in jedem Teil durch.
* [x] `check-wissen-html.mjs`: Der Leerer steht nur noch in `404.html`, und jedes Foto hinter einer Seite hat seinen Ausschnitt fürs Handy.
* [x] Die Prüfung hat beim ersten Lauf drei Fehler gefunden, die vorher niemand gesehen hatte (S9 bis S11 in der Optimierungsdatei). Alle behoben.
* [x] Beschrieben in `docs/messwerkzeuge.md` und in der Tabelle in `CLAUDE.md`.
**Referenzen:**
`scripts/check-seiten.mjs`
`scripts/lib/seiten/tausch.mjs`
`scripts/lib/seiten/bedienung.mjs`

### ✅ Phase 6 — Nachweis
**Ziel:** Belegen, dass alles früher kommt und gleich aussieht. Zeiten und Aufnahmen vom Build vom 29.12.2026, 21:44 Uhr. Danach änderte sich nur noch das kurze Skript im `<head>` für Wiederkehrer (S16). Die Messwerkzeuge liefen am Build danach, 23:16 Uhr. Dort steht das größte Element aller 21 Seiten nach 1,67 bis 2,28 s da (`npm run seiten`, ein Lauf je Seite).
* [x] **Sechs Läufe je Seite**, alter und neuer Stand im Wechsel, 252 Läufe bis 22:06 Uhr. Mitte in Sekunden, alt → neu. Der alte Stand war in diesem Durchgang etwas langsamer als in Phase 1, deshalb zählt nur der Vergleich innerhalb der Tabelle. „Spätester Lauf“ gilt für das größte Element.

| Seite | erster Inhalt | größtes Element | spätester Lauf | Foto ganz da | App |
|---|---|---|---|---|---|
| /leistungen | 4,43 → 1,94 | 5,34 → **2,17** | 5,52 → 2,28 | 5,39 → 2,73 | 4,02 → 3,82 |
| /unfallinstandsetzung-leipzig | 4,43 → 1,93 | 5,58 → **2,16** | 6,07 → 2,33 | 5,51 → 2,73 | 4,01 → 3,88 |
| /fahrzeugaufbereitung-leipzig | 4,04 → 2,03 | 4,95 → **2,23** | 6,33 → 2,60 | 4,97 → 2,82 | 3,52 → 4,22 |
| /leasingrueckgabe-leipzig | 4,55 → 1,92 | 5,32 → **2,13** | 6,01 → 2,23 | 5,39 → 2,69 | 4,00 → 3,87 |
| /aussenaufbereitung-leipzig | 4,29 → 1,97 | 5,17 → **2,21** | 5,37 → 2,71 | 5,08 → 2,74 | 3,69 → 4,00 |
| /innenaufbereitung-leipzig | 4,16 → 1,93 | 4,85 → **2,16** | 5,27 → 2,36 | 5,19 → 2,68 | 3,56 → 4,00 |
| /gutschein-fahrzeugaufbereitung-leipzig | 4,22 → 1,92 | 5,32 → **2,14** | 5,67 → 2,56 | 5,24 → 2,71 | 3,70 → 3,96 |
| /smart-repair-leipzig | 3,94 → 1,86 | 4,65 → **2,05** | 4,76 → 2,25 | 4,66 → 2,62 | 3,36 → 3,63 |
| /autolackierung-leipzig | 4,21 → 1,91 | 4,84 → **2,10** | 5,10 → 2,21 | 4,84 → 2,66 | 3,60 → 3,65 |
| /dellenentfernung-leipzig | 3,97 → 1,80 | 4,88 → **2,00** | 5,26 → 2,14 | 4,88 → 2,57 | 3,43 → 3,65 |
| /hagelschadenreparatur-leipzig | 3,97 → 1,96 | 5,02 → **2,15** | 5,30 → 2,36 | 4,77 → 2,71 | 3,49 → 3,77 |
| /felgenreparatur-leipzig | 3,98 → 1,93 | 4,93 → **2,12** | 5,15 → 2,51 | 4,83 → 2,68 | 3,45 → 3,70 |
| /fuhrparkservice-leipzig | 3,92 → 1,75 | 4,89 → **1,95** | 5,14 → 2,16 | 4,59 → 2,50 | 3,38 → 3,54 |
| /autoglas-leipzig | 3,98 → 1,87 | 4,89 → **2,07** | 5,02 → 2,11 | 4,82 → 2,63 | 3,45 → 3,69 |
| /privatkunden | 4,11 → 1,92 | 5,02 → **2,12** | 5,28 → 2,20 | 4,84 → 2,69 | 3,69 → 3,83 |
| /geschaeftskunden | 4,61 → 1,73 | 5,21 → **2,03** | 5,50 → 2,23 | 5,34 → 2,58 | 3,99 → 3,84 |
| /ueber-uns | 3,73 → 1,85 | 7,73 → **2,05** | 8,44 → 2,35 | 7,80 → 2,60 | 6,67 → 3,86 |
| /kontakt | 3,48 → 1,71 | 4,07 → **1,71** | 4,50 → 1,76 | – | 2,85 → 2,67 |
| /karriere | 3,58 → 1,94 | 7,35 → **1,94** | 7,82 → 2,00 | – | 6,47 → 2,99 |
| /impressum | 3,34 → 1,60 | 4,20 → **1,60** | 4,35 → 1,65 | – | 2,81 → 2,71 |
| /datenschutz | 3,38 → 1,60 | 3,38 → **1,60** | 3,61 → 1,68 | – | 2,85 → 2,67 |

* [x] **Größtes Element: 3,38 bis 7,73 s (Mitte 4,95) → 1,60 bis 2,23 s (Mitte 2,10).** Auf jeder Seite liegt der langsamste neue Lauf vor dem schnellsten alten. Vier von 126 neuen Läufen lagen über 2,5 s, höchstens bei 2,71. Layout-Sprünge in allen Läufen 0.
* [x] **Was die Zahl beim Foto heißt:** Chrome zählt es, sobald es zu erscheinen beginnt. Ganz eingeblendet ist es 0,6 s später („Foto ganz da“), auf jeder Seite zwei bis fünf Sekunden früher als bisher.
* [x] **Der Preis:** Das Foto lädt jetzt vor der App. Auf zwölf Seiten ist sie deshalb 0,05 bis 0,7 s später da, am meisten auf `/fahrzeugaufbereitung-leipzig`. Auf neun Seiten kommt sie früher, auf `/ueber-uns` und `/karriere` rund 3 s. Bis dahin war die Seite bisher leer, jetzt kann man lesen, scrollen und tippen.
* [x] **Hohes Handy** (412 × 915), acht Seiten, je zwei Läufe: größtes Element 4,95 → 2,12 s.
* [x] **Rechner** (1440 × 900, 10 MBit/s, 40 ms), acht Seiten, je drei Läufe in einem laufenden Browser: größtes Element 1,19 → 0,98 s, Foto ganz da 1,73 → 1,56 s, App 0,93 → 1,06 s. In einem eben gestarteten Browser ohne Fenster (alle 21 Seiten, je drei Läufe): größtes Element 1,98 → 1,85 s, Foto ganz da aber 1,90 → 2,37 s. So ein Browser zeichnet sein erstes Bild erst nach rund einer Sekunde, das trifft den neuen Stand stärker.
* [x] **Aussehen:** Die fertigen Seiten alt gegen neu, in jeder Fensterhöhe, Punkt für Punkt: Handy 284 Stellen, Rechner 166. Keine Seite ändert ihre Höhe. Am Handy weichen 8 Stellen ab, am Rechner 57, davon 46 nur in einem kleinen Symbol oben rechts (höchstens 45 Punkte), die übrigen in der Körnung großer Fotos und im Text der Fußzeile um den Bruchteil eines Punkts. Abweichungen derselben Art hat der alte Stand, wenn man ihn zweimal aufruft und mit sich selbst vergleicht (Rechner 32 von 54 Stellen): Chrome zeichnet dasselbe Foto mal so, mal so. In neun Aufrufen je Stand kamen dieselben Fassungen etwa gleich oft vor.
* [x] `npx tsc --noEmit` und `npm run build` ohne Fehler (31 von 31 Seiten, Suchindex 30 Seiten, 197 Abschnitte, 129 Fragen, `check-faq-html` 30 von 30, 0 Gedankenstriche).
* [x] **Messwerkzeuge aus `CLAUDE.md`**, alle gegen denselben Build von 23:16 Uhr, bis 30.12.2026, 0:30 Uhr:

| Werkzeug | Ergebnis |
|---|---|
| `seiten` | ok (99 s), Gegenprobe 17 von 17, der alte Stand fällt durch. Mit `tausch --alles` 450 Stellen, keine Funde |
| `startseite` | ok, größtes Element 2,16 bis 2,20 s, Gegenprobe 14 von 14 |
| `wissen` | 30 von 30 Läufen, 8940 Messstellen, keine Funde. Mit den acht Artikelentwürfen gebaut (30.12., 0:40 Uhr) 8 von 8 Läufen für Tausch, Übernahme, Adressen und Rückkehr |
| `cls` | 30 Seiten × 4 Fenster, 0 harte Befunde, 0 Hinweise. Am Build davor gab es zwei Hinweise, sie führten zu S16 |
| `leerlauf`, `akkordeon`, `nav` (110 von 110), `faq-mobil`, `zielgruppen`, `aussparung` | ok |
| `mobil` | 0 harte Befunde, Hinweise nur zu Schrift unter 12 px |
| `kontrast` | 6472 Textstellen, keine unter WCAG AA |
| `lektorat` | 0 K, 37 H wie vorher, am sichtbaren Text hat sich nichts geändert |
| `meta`, `nummern`, `weiterleitungen`, `tote-dateien`, `gedankenstriche` | ok |
| `bilder` | ok, alle Bildnummern unverändert |
| `check-wissen-html`, `check-dummies` | ok, Gegenprobe 28 von 28. Ein eingebauter Platzhalter mit eingesetzter Zahl wird wieder gemeldet |
| `verify-preloader` | ok, ein Kopffoto, Vorhang nur beim ersten Aufruf |
| `zeichnen` | keine Masken. Wie bekannt kein Urteil auf Windows, das geht nur am Mac. Die eine Meldung auf `/wissen/innenaufbereitung` ist der bekannte Fehlalarm (L17 in `docs/startseite-ladezeit/`) |

**Referenzen:**
`scripts/check-seiten.mjs`
`scripts/lib/erst-der-inhalt.mjs`
`docs/messwerkzeuge.md`

---

## Kommentare
Alle Funde mit Messung und Stand: `2026-12-29-leistungsseiten-ladezeit-optimierung-tasks.md` (S1 bis S18).

### Phase 1 und 2
**Eingehalten**: erst gemessen, dann geplant ✅, alter und neuer Stand mit demselben Aufbau ✅, Herkunft und Vermerk zur KI-Bearbeitung auch in den neuen Bilddateien ✅, Bildnummern unverändert ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, berichtigt:** Als größtes Element stand hier zuerst nur der Text. Chrome zählt mal ihn, mal das Foto.
2. 🟢 **Niedrig, hingenommen:** Wer das Foto hinter einer Seite tauscht, braucht danach `npm run handyfotos`. Vergisst man es, bricht der Build ab oder `npm run seiten` meldet es.

### Phase 3 und 4
**Eingehalten**: unter 700 Zeilen je Datei ✅, keine Abschaltung über `prefers-reduced-motion` ✅, keine Endlos-Animation mit framer-motion ✅, ohne JavaScript steht alles da ✅, sichtbarer Text unverändert ✅, Eingetragenes geht nicht verloren ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch, behoben:** Zwei Fehler aus dem Umbau sah man nicht, sie fielen erst durch Prüfungen auf: verlorene Felder in der Bewerbung (S9) und der gezählte Sprung der Fußzeile (S16).
2. 🟡 **Mittel, hingenommen:** Weil das Foto jetzt vor der App lädt, ist die App auf zwölf Seiten bis zu 0,7 s später da. Auf neun kommt sie früher.
3. 🟢 **Niedrig, hingenommen:** Erst mit der App laufen Videos an, haben Videos zum Anklicken ihre Bedienleiste, gleitet die Knopfleiste am Handy am Seitenende hinaus und öffnet sich auf `/karriere` der Hinweis auf offene Stellen. Lädt man mitten in einem Ablauf neu, steht dort bis zur App Schritt 1. Bis 2026-12-29 war die Seite in dieser Zeit leer.

### Phase 5 und 6
**Eingehalten**: Prüfung schlägt am alten Stand an ✅, Gegenproben ✅, Pflichtfrage im Kopf der Prüfung beantwortet ✅, Zahlen mit Build und Uhrzeit ✅, nach der letzten Korrektur liefen alle Werkzeuge noch einmal ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, angeglichen:** Vier Prüfungen anderer Bereiche rechneten noch mit dem alten Aufbau der Seiten (S13 bis S15).
2. 🟢 **Niedrig:** Alle Sekunden sind nachgestellt, in Chrome und an diesem Rechner. Nach dem Hochladen zählt PageSpeed Insights gegen die Live-Adresse.
