# Startseite früher zeigen: Funde aus dem Umbau

**Angelegt:** 2026-12-29 · **Bezug:** `docs/startseite-ladezeit/tasks/2026-12-29-startseite-ladezeit-tasks.md`
**Nummern:** `L<n>` gelten nur in dieser Datei. Es sind keine Kundenpunkte und keine Repo-Befunde `R<n>`.

### ✅ Phase 1 — Gefunden und gleich behoben
**Ziel:** Nichts aus dem Umbau bleibt liegen.

| Nr. | Schwere | Befund | Messung | Stand |
|---|---|---|---|---|
| L1 | 🔴 | Kam die App nicht an, blieb der Vorhang für immer zu, die Seite war nicht zu lesen (bestand schon vorher) | `npm run startseite` am alten Stand: „Er bleibt für immer zu, wenn die App nicht ankommt“ | ✅ behoben, er geht auf, und der Inhalt steht da |
| L2 | 🟠 | Der Browser zeichnete manchmal vor dem Startskript und lud dann alle Fotos neben dem großen, auch im Wissensbereich | 4 von 30 Läufen: Foto nach 3,0 bis 3,4 s, App nach 7,5 bis 12 s | ✅ behoben (`textWartet`): Seitdem lädt das große Foto in jedem Lauf vor allen anderen |
| L3 | 🟠 | Der Text wartete zu kurz auf die Schrift und sprang dann um, auch im Wissensbereich | jeder dritte Lauf über HTTP/1.1, bei `/#faq` CLS 0,24 | ✅ behoben, CLS 0 in allen Läufen |
| L4 | 🟠 | In hohen Handyfenstern zählte Chrome das verdeckte Foto der Fußzeile als größtes Element | 5,6 s statt 2,2 s | ✅ behoben (`FussFoto`, `components/Footer.tsx`) |
| L5 | 🟡 | Tablet quer: Ein Tipp auf eine geschlossene Karte vor der App öffnete gleich die Unterseite | `npm run startseite -- bedienung` | ✅ behoben (`useAkkordeonGeraet`) |
| L6 | 🟡 | Kurze Sprünge beim Übernehmen: Textkachel der Abläufe 25 px, Kopffoto 125 px, Abschnitt am Rechner bei 0 statt 88 px, mitten im Ablauf neu geladen Schritt 1 statt des richtigen | Vergleich Bild für Bild | ✅ behoben |
| L7 | 🟡 | Bei einem Link auf einen Abschnitt wartete die App auf das Kopffoto, das dort niemand sieht | App nach 5,2 bis 5,7 s, jetzt 4,1 bis 4,5 s (HTTP/1.1) | ✅ behoben |
| L8 | 🟡 | Auf unbekannte Adressen antwortet `vite preview` mit der Startseite, deren Inhalt stand dort kurz da | `npm run wissen`, Teil `adressen` | ✅ behoben |
| L9 | 🟡 | Nach dem Holen des neueren Blog-Branch passten zwei Prüfungen nicht zusammen, ohne dass Git etwas meldete | Build mit Entwürfen, `npm run startseite` | ✅ angeglichen |
| L10 | 🟢 | Ohne Vorhang und in einem nie benutzten Browser stockt das erste Freilegen der Fußzeile rund 0,15 s länger | Spur: Die Grafikkarte bereitet einmalig ihre Zeichenprogramme vor. Mit Vorhang kein Unterschied | ✅ geklärt, nichts zu tun |

* [x] Alle Zeilen behoben oder geklärt, geprüft mit dem Endstand (Build vom 29.12.2026, 16:58 Uhr).
**Referenzen:**
`scripts/lib/erst-der-inhalt.mjs`
`scripts/lib/wissen/uebernahme.mjs`
`components/Footer.tsx`

### Phase 2 — Vorschläge, nicht Teil des Auftrags
**Ziel:** Festhalten, was als Nächstes am meisten bringt. Nichts davon ist umgesetzt.

| Nr. | Schwere | Vorschlag | Was es bringt | Stand |
|---|---|---|---|---|
| L11 | 🟠 | **Leistungsseiten auf denselben Weg umstellen** | größtes Element am Handy etwa halb so spät: 1,7 bis 2,5 statt 3,9 bis 5,3 s (Phase 8 der Aufgabendatei) | ✅ umgesetzt am 2026-12-29, Branch `leistungsseiten-ladezeit`, `docs/leistungsseiten-ladezeit/` |
| L12 | 🟡 | Leichtere Fassung fürs Handy bei drei schweren Kopffotos: Innenaufbereitung 426, Geschäftskunden 391, Außenaufbereitung 308 KB | dort sonst 3,1 s statt unter 2,5 s | ✅ mit L11, für alle 17 Fotos hinter ganzen Seiten |
| L13 | 🟡 | Startseite: Sobald die App da ist, lädt sie alle Fotos der Seite auf einmal (rund 1,9 MB), auch die ganz unten | weniger Datenverbrauch am Handy, für das größte Element ohne Wirkung | ⬜ |
| L14 | 🟡 | Die App kommt als ein Paket für alle Seiten (820 KB, komprimiert rund 220 KB) | sie wäre früher bedienbar, größerer Umbau | ⬜ |
| L15 | 🟢 | Kopffoto am Rechner ebenfalls als AVIF (heute WebP, 291 KB) | wenig, der Rechner liegt mit 0,9 s schon gut | ⬜ |
| L16 | 🟢 | Eigener Server statt Vercel: Er muss `.avif` als `image/avif` ausliefern, Texte mit Brotli packen und HTTP/2 sprechen | sonst gelten die gemessenen Zeiten dort nicht | ⬜ vor dem Umzug prüfen |
| L17 | 🟢 | `npm run zeichnen` meldet auf `/wissen/innenaufbereitung` am Handy eine Lücke von 0,7 %, wo keine ist: Der türkise Handschuh auf dem Foto hat die Suchfarbe. Vergleichen, ob die Stelle auch ohne eingefärbten Grund türkis ist | ein Fehlalarm weniger | ⬜ schon am alten Stand so |

#### L11 im Einzelnen (umgesetzt)
**Ziel:** 21 Seiten leeren beim Laden noch ihren fertigen Inhalt. Sie sollen ihn behalten wie Startseite und Wissensbereich, ohne dass sich ihr Aussehen ändert. Zahlen: Phase 8 der Aufgabendatei.

**Betroffen:** alle Leistungsseiten (`/…-leipzig`), `/leistungen`, `/privatkunden`, `/geschaeftskunden`, `/kontakt`, `/karriere`, `/ueber-uns`, `/impressum`, `/datenschutz`.

**Wo ansetzen:**
- `scripts/prerender.mjs`: `bleibtStehen` entscheidet je Seite, `stehtStill` und `allesSichtbar` bringen sie vor dem Festhalten in den Endzustand
- `scripts/lib/erst-der-inhalt.mjs`: `HERAUSLOESEN` und `startskript` bestimmen die Reihenfolge im Netz. Das große Foto ist `img[fetchpriority=high]`. Videos brauchen ein Standbild
- `components/PageBlocks.tsx`: `PageHero` und die Karten blenden ein, `BackdropLayout` nutzt `PhotoBackdrop`. Was beim Laden im Fenster ist, muss im Endzustand beginnen (`lib/erstaufbau.ts`), alles darunter blendet ein wie bisher
- ebenso durchsehen: `ServiceLayout`, `Stimmen`, `SchadenUebergabe`, `RequestForm`, `MobileStickyCTA`. Im HTML stehen heute Elemente mit `opacity: 0`, am meisten auf `/fahrzeugaufbereitung-leipzig` (25) und `/karriere` (15)
- L12 gehört dazu. Am Rechner kann auf Seiten ohne großes Foto das der Fußzeile als größtes Element zählen (Lösung der Startseite: `FussFoto`)

**Reihenfolge:** `/kontakt` als einfachste Seite, dann die fünf Säulenseiten, dann der Rest. Ein sauberer Teilstand ist besser als alle Seiten halb.

**Prüfungen:** die vorhandenen erweitern (`scripts/lib/startseite/tausch.mjs`, `scripts/lib/wissen/uebernahme.mjs`, `scripts/check-wissen-html.mjs`, `scripts/check-startseite.mjs`), jede muss am alten Stand anschlagen.
