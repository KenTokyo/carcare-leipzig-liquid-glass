# Startseite: das große Foto früher zeigen

Stand 2026-12-29 · Branch `startseite-ladezeit`, abgezweigt von `2026-12-25-blog-redesign` (dort liegen die Bausteine aus dem Wissensbereich, siehe Phase 8d „Nachtrag, Befund 12“ und Fund D16 in `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md`).

**Aufgabe:** Am Handy mit schwachem Netz soll die Startseite ihr größtes Element deutlich früher zeigen. Vorhang, Videos und Aussehen bleiben, wie sie sind. Ziel höchstens 2,5 s (`SEO-GEO-STANDARDS.md` 2.2).

**Messaufbau, für alle Zahlen gleich:** Chrome ohne Fenster, 393 × 780, dpr 2,75, 1,6 MBit/s, 150 ms, Prozessor 4× gebremst, eigener kleiner Server mit Brotli und `Content-Length`. Angegeben sind kleinster und größter Wert, in Klammern die Mitte. „Vorhang weg“ heißt: Die Treppen sind aufgezogen, die Seite lässt sich scrollen.

---

### ✅ Phase 1 — Messen, worauf das Kopffoto wartet
**Ziel:** Die Ursache kennen, bevor etwas geändert wird.
* [x] Alten Stand gebaut und aufgehoben. HTTP/1.1, je drei Läufe: erster Inhalt 1,19–1,69 s (1,41), **größtes Element 11,69–12,03 s (11,80)**, App übernimmt 3,71–4,34 s (4,34), Vorhang weg 5,57–6,30 s (6,24). HTTP/2, so spricht der Live-Server: größtes Element 17,03–17,26 s (17,06), das passt zu den 16,2 s, die live gemessen wurden.
* [x] **Das Foto wartet nicht auf den Vorhang, sondern auf freie Leitung.** Angefragt wird es nach 0,5 s mit hohem Vorrang. Zugleich laden aber fünf App-Dateien (200 KB), das Logo-Video, alle Fotos weiter unten, die nicht `lazy` sind (59 bis 430 KB je Stück), und mit der App noch acht Kartenfotos. Zusammen 3,3 MB auf einer Leitung, die 200 KB je Sekunde schafft.
* [x] **Das fertige Foto wird weggeworfen.** Der Flash-Guard leert `#root` nach dem Einlesen, das Bild im HTML ist damit weg. Erst die App hängt es wieder ein.
* [x] **Der Browser ordnet die ganze Seite einmal umsonst an.** Sobald die Gestaltung da ist, rechnet er alle neun Bereiche durch (am gebremsten Prozessor rund 0,3 s), obwohl der Vorhang davor liegt und der Guard den Inhalt gleich darauf leert.
* [x] Folge für Besucher: Der Vorhang öffnet nach rund 6 s, und dahinter fehlt das Foto noch einmal gut 5 s lang.
**Referenzen:**
`index.html`
`scripts/prerender.mjs`
`components/HeroSection.tsx`

### ✅ Phase 2 — Wege vergleichen
**Ziel:** Den Weg wählen, der das Foto früh bringt, ohne den Vorhang aufzuhalten.
* [x] Sechs Fassungen als Versuchsseiten gebaut und gleich gemessen (HTTP/1.1, je drei Läufe, Weg F sechs):

| Weg | Größtes Element | App übernimmt | Vorhang weg | Urteil |
|---|---|---|---|---|
| Stand heute | 11,69–12,03 (11,80) | 4,34 | 6,24 | |
| A: nur Vorrang für das Foto (`preload`) | 9,68–11,45 (11,32) | 4,24 | 6,11 | bringt fast nichts, der Guard wirft das Bild trotzdem weg |
| B: A, dazu übrige Fotos und Videos später | 6,53–7,45 (7,00) | 3,64 | 5,42 | besser, noch weit weg vom Ziel |
| C: Inhalt steht komplett, wie im Wissensbereich | 3,23–3,36 | 5,21–7,62 | 6,94–8,41 | Foto früher, Vorhang aber später: hinter ihm wird die ganze Seite gezeichnet |
| D: Hinter dem Vorhang nur das Foto, danach die App | 3,22–4,82 (3,26) | 5,44 | 7,36 | wie C, das alte Foto (382 KB) braucht allein 1,9 s |
| E: D mit leichterem Foto (AVIF, 178 KB) | 2,26–2,30 | 4,16 | 6,10 | Ziel erreicht, Vorhang nicht später |
| **F: E, zurückgehalten per CSS-Regel statt per Skript** | **2,14–2,29 (2,27)** | 4,13 | 6,11 | gewählt, HTTP/2: 2,00–2,04 |

* [x] **Warum F besser ist als E:** Mit einer Regel im Kopf (`html.cc-preloading …`) ordnet der Browser von Anfang an nur Vorhang und Foto an. Das Skript am Ende der Seite kommt dafür zu spät. Der erste Bildaufbau kommt am warmen Browser 0,25 s früher.
* [x] **Schnelle Leitungen geprüft, damit der Vorhang dort nicht länger steht** (warmer Browser, je vier Läufe). Über HTTP/2, wie live: 10 MBit/s am Handy 3,36 statt 3,85 s, 4 MBit/s 4,03 statt 5,15 s, 10 MBit/s am Rechner 2,85 statt 3,16 s. Nur über das alte HTTP/1.1 steht er auf mittleren Leitungen 0,1 bis 0,5 s länger, weil das Foto dort vor der App durch muss. Live spielt das keine Rolle. Ein eigener Weg für schnelle Leitungen (Antwortzeit messen, App sofort laden) wurde gebaut und verworfen: 0,1 bis 0,3 s Gewinn am Vorhang, dafür kommt das Foto 0,3 bis 1 s später.
* [x] **Foto verglichen**, wie es am Handy unter dem Verlauf zu sehen ist (SSIM gegen das Original): heutiges WebP 0,9942, AVIF Stufe 55 0,9936, Stufe 50 0,9914. In der Vergrößerung auf 100 Prozent (Front des Wagens, Hallendecke) sind alle vier nicht zu unterscheiden. Gewählt: AVIF Stufe 50, 178 statt 382 KB. Das WebP bleibt unverändert für Browser ohne AVIF.
**Referenzen:**
`scripts/lib/erst-der-inhalt.mjs`
`lib/erstaufbau.ts`
`components/Preloader.tsx`

### ✅ Phase 3 — Leichteres Kopffoto fürs Handy
**Ziel:** 178 statt 382 KB, eine Datei für Kopf und Vorhang.
* [x] `npm run images` schreibt neben das WebP jetzt auch `hero-leipzig-carcare-mobile.avif` (1744 × 2336, 178 KB, `AUCH_AVIF` in `scripts/convert-images.mjs`). Im `<picture>` steht es vor dem WebP. Browser ohne AVIF nehmen weiter das unveränderte WebP.
* [x] Der Vorhang zeigt dieselbe Datei, die der Browser im Kopf gewählt hat: Das Startskript liest `currentSrc` und setzt `--cc-kopffoto`, `index.html` nimmt es. Eine eigene Angabe im Vorhang hätte das Handy womöglich beide Fassungen laden lassen.
* [x] Herkunft in `data/bildherkunft.ts` eingetragen, `scripts/bilder-inventar.mjs` erkennt das AVIF als zweite Fassung. Die Bildnummern B2 und B8 bleiben.
**Referenzen:**
`components/HeroSection.tsx`
`scripts/convert-images.mjs`
`index.html`

### ✅ Phase 4 — Mit Vorhang: erst das Foto, dann die App
**Ziel:** Weg F im Build, nicht nur im Versuch.
* [x] `erst-der-inhalt.mjs`: Startskript mit zwei Fällen. Mit Vorhang zeichnet der Browser bis zur App nur das Kopffoto (`data-hinter-vorhang`, Regel im `<head>`), die App lädt danach. Die Wissensseiten bekommen dasselbe Skript ohne den Teil für die Startseite.
* [x] `prerender.mjs`: Die Startseite wird zuletzt geschrieben, denn die übrigen Seiten laden beim Zeichnen `dist/index.html`. Ein zweiter Lauf über dasselbe `dist/` bricht mit einer Meldung ab. Neu ist `stehtStill`: Die Schrittkarten der Abläufe standen bisher mit 67 und 33 Prozent Deckkraft übereinander im HTML, weil sie dem Scrollen nachfedern.
* [x] `erstaufbau.ts`: Mit Vorhang verhält sich die App, als hätte nichts dagestanden. Einblendungen und Knöpfe oben rechts kommen wie bisher.
* [x] Kommt die App nicht an, geht der Vorhang auf, und der Inhalt ist lesbar. Bis dahin blieb er für immer stehen.
**Referenzen:**
`scripts/lib/erst-der-inhalt.mjs`
`scripts/prerender.mjs`
`lib/erstaufbau.ts`

### ✅ Phase 5 — Ohne Vorhang: Der Inhalt steht, man sieht den Tausch nicht
**Ziel:** Zweiter Besuch im selben Tab, Neuladen, Link auf einen Abschnitt (`/#faq`).
* [x] Kopf, Bildkarten, Abläufe und ihre Hintergrundfotos beginnen im Endzustand, wenn sie vor der App schon zu sehen waren (`standSchon`). Weiter unten blendet alles ein wie immer.
* [x] Das Kopffoto wandert am Rechner schon vor der App mit (reines CSS, `view-timeline`), auf den Bildpunkt genau wie mit ihr: 55,317 gegen 55,325 px bei `/#leistungen`. Browser ohne `view-timeline` zeigen es bis zur App in der Ausgangslage.
* [x] Die Bildkarten zeichnet der Prerender für ein Handy, mit Maßen am Element. Vier Regeln geben ihnen ab 1024 px ihre Form, sonst stünden sie bis zur App gestaucht da.
* [x] Zwei Sprünge, die ein Bild lang dauerten, behoben: Die Textkachel der Abläufe stand 25 px zu niedrig (jetzt `useLayoutEffect`, dazu misst das Startskript sie bei der Breite des Besuchers), das Kopffoto bei einem Link auf einen Abschnitt 125 px zu hoch (`useScrollProgress` misst vor dem ersten Bild).
* [x] Abschnitte aus der Adresse stehen vor und mit der App 88 px unter dem oberen Rand (`scroll-margin-top`, nur solange die ausgelieferte Fassung steht). Ein erster Weg per Skript verlor manchmal gegen den Browser, der den Abschnitt danach selbst noch einmal an den Rand stellte.
* [x] Ein Tipp vor der App geht nicht verloren, auch auf „Termin anfragen“ und auf eine geschlossene Karte. Alle anderen Links führen sofort weiter.
* [x] **Acht weitere Fenstergrößen geprüft** (Handy 360 × 640, 412 × 915 und quer 780 × 360, Tablet hoch und quer, Rechner 1024, 1920 und 2560 px breit), dabei zwei Fehler gefunden und behoben:
  * **Hohe Handyfenster** (ab 900 px, etwa 412 × 915 in den Geräteansichten von Chrome): Dort passt die Fußzeile ins Fenster und liegt von Anfang an fest hinter dem Inhalt. Chrome zählte ihr Foto als größtes Element, obwohl es niemand sieht: 5,6 s, vorher 6,2 s. Am Handy wird das Foto jetzt erst drei Fensterhöhen vor dem Seitenende gezeichnet (`components/Footer.tsx`). Ab 768 px bleibt alles wie zuvor, dort ist das Kopffoto ohnehin größer. (Nachtrag: Seit `leistungsseiten-ladezeit` gilt es in jeder Breite, denn auf Seiten ohne großes Kopffoto zählte das der Fußzeile auch am Rechner.)
  * **Tablet quer:** Ein Tipp auf eine geschlossene Karte, bevor die App da ist, öffnete gleich die Unterseite, statt die Karte aufzuklappen. `useAkkordeonGeraet` kennt jetzt schon beim ersten Zeichnen den Unterschied zwischen Maus und Finger.
* [x] **Beim Nachmessen fielen einzelne Ausreißer auf. Dahinter steckten drei Fehler im Startskript**, die es auch im Wissensbereich gab. Alle behoben:
  * **Der Browser zeichnete manchmal vor dem Startskript.** Beide warten auf die Gestaltung, und wer danach zuerst dran ist, ist Zufall. In jedem achten Lauf holte er so alle Fotos auf einmal, neben dem großen: Es kam nach 3,0 bis 3,4 s, die App erst nach 7,5 bis 12 s. Jetzt verbirgt ein kurzes Skript im `<head>` den Text, bis das Startskript an der Reihe ist (`textWartet`). Liegt alles im Zwischenspeicher, tut es nichts, dann ist der Browser allein schneller. (Nachtrag: Seit `leistungsseiten-ladezeit` verbirgt es dann die Fußzeile, bis sie hinter der Seite liegt. Sonst zählte Chrome am Rechner einen Sprung, den niemand sieht, S16 in `docs/leistungsseiten-ladezeit/`.)
  * **Der Text wartete zu kurz auf die Schrift.** Sie braucht bis zu 0,41 s, gewartet wurde 0,3 s. In jedem dritten Lauf über HTTP/1.1 stand er erst in der Ersatzschrift da und sprang dann um, bei `/#faq` mit CLS 0,24 (erlaubt 0,1). Jetzt wartet er bis zu 1 s, CLS überall 0.
  * **Bei einem Link auf einen Abschnitt wartete die App auf das Kopffoto**, das dort niemand sieht. Jetzt lädt sie zusammen mit dem Text.
* [x] **Unbekannte Adressen:** Manche Server antworten darauf mit der Startseite, zum Beispiel `vite preview`. Ihr Inhalt stand dort kurz da, bevor die Fehlerseite kam (gefunden von `npm run wissen`). Jetzt weicht er sofort. Live kommt dort ohnehin die `404.html`.
* [x] Die drei Logo-Videos bei den Zielgruppen hatten kein Standbild. Bis zum Start des Videos war ihre Stelle leer, jetzt steht dort dasselbe Bild wie in Kopf- und Fußzeile.
**Referenzen:**
`scripts/lib/erst-der-inhalt.mjs`
`components/ScrollPinnedProcess.tsx`
`components/Footer.tsx`

### ✅ Phase 6 — Prüfung `npm run startseite`
**Ziel:** Was hier gewonnen wird, bleibt. Die Prüfung schlägt am alten Stand an.
* [x] `scripts/check-startseite.mjs` mit fünf Teilen: Ladezeit (Handy, schwaches Netz, größtes Element höchstens 2,5 s, Reihenfolge im Netz), Foto (AVIF und WebP zeigen dasselbe Motiv), Vorhang (deckt, richtiges Foto, gleiche Dauer, geht auch ohne App auf), Tausch (acht Stellen, Bild für Bild), Bedienung (frühe Tipps, Neuladen, Schrift, Foto oder Seitenende kommt spät oder nie). Dazu ein hohes Handyfenster (Fußzeile) und ein Tablet quer (Karten). Rund 25 s.
* [x] Die App bleibt auf dem kleinen Messserver liegen, bis die Prüfung sie freigibt (`scripts/lib/messserver.mjs`, `starteBuehne`). Mit einer festen Verspätung war sie auf einem beschäftigten Rechner manchmal schon da, bevor der frühe Tipp kam.
* [x] **Am alten Stand gemessen:** 44 Funde, darunter „Das größte Element steht nach 11,89 s da, erlaubt sind 2,50 s“, „Er bleibt für immer zu, wenn die App nicht ankommt“ und an jeder Stelle „Der Inhalt steht nicht da, solange die App lädt“.
* [x] **Gegenprobe:** 14 eingebaute Fehler, alle gemeldet. Die Fehler der anderen Fenstergrößen und das zu frühe Zeichnen meldet die Prüfung auch an den Builds vor ihrer Behebung.
* [x] Die Prüfung hat vier echte Fehler im eigenen Umbau gefunden, alle behoben: Kachel der Abläufe ein Bild lang 25 px zu niedrig, Kopffoto bei `/#leistungen` 125 px versetzt (erst nach dem zweiten Anlauf richtig, `useTransform` verpasste den ersten Wert), Abschnitte am Rechner manchmal bei 0 statt 88 px, und mitten im Ablauf neu geladen stand Foto und Fortschritt bei Schritt 1.
* [x] Angeglichen: `check-wissen-html.mjs` (Startseite gehört zu den Seiten mit stehendem Inhalt, drei neue Gegenproben, alle gemeldet), `verify-preloader.mjs` (lässt die App hängen, statt sie abzubrechen), `scripts/lib/wissen/dienst.mjs` und `uebernahme.mjs` (der Bild-für-Bild-Vergleich gilt jetzt auch für die Startseite), `CLAUDE.md`, `docs/messwerkzeuge.md`.
**Referenzen:**
`scripts/check-startseite.mjs`
`scripts/lib/startseite/tausch.mjs`
`scripts/lib/wissen/uebernahme.mjs`

### ✅ Phase 7 — Nachmessen und alles gegenprüfen
**Ziel:** Mindestens sechs Messungen, Aufnahmen vorher und nachher, alle Messwerkzeuge ohne neue Befunde.
* [x] **Endstand gegen alten Stand**, in derselben Viertelstunde gemessen, je sechs Läufe (mit ³ drei). Build vom 29.12.2026, 16:58 Uhr, also mit dem geholten Blog-Branch:

| Fall | Erster Inhalt | Größtes Element | App übernimmt | Vorhang weg |
|---|---|---|---|---|
| Erster Aufruf, HTTP/2 wie live, **neu** | 1,41–1,50 (1,49) | **2,04–2,06 (2,05)** | 4,30 | 6,10–6,93 (6,20) |
| dasselbe, alt | 3,65–4,56 (3,85) | 17,06–17,34 (17,08) | 9,71 | 7,73–11,50 (11,43) |
| Erster Aufruf, HTTP/1.1, **neu** | 1,23–1,33 (1,30) | **2,18–2,30 (2,29)** | 4,54 | 6,30–6,46 (6,35) |
| dasselbe, alt | 1,42–1,63 (1,44) | 11,80–11,99 (11,86) | 4,61 | 6,04–8,80 (6,70) |
| Hohes Handy (412 × 915), HTTP/1.1, **neu** | 1,22–1,31 (1,30) | **2,26–2,32 (2,30)** | 4,38 | 6,28–6,49 (6,40) |
| dasselbe, alt | 1,19–1,89 (1,44) | 5,78–8,23 (6,30) | 4,50 | 5,87–6,70 (6,63) |
| Ohne Vorhang, leerer Zwischenspeicher, HTTP/2, **neu** | 1,86–2,09 (2,00) | **2,04–2,27 (2,20)** | 4,00 | |
| dasselbe, alt | 3,32–4,28 (3,59) | 16,90–17,19 (16,95) | 9,54 | |
| Ohne Vorhang, leerer Zwischenspeicher, HTTP/1.1, **neu** | 1,93–2,34 (2,20) | **2,09–2,53 (2,33)** | 4,20 | |
| dasselbe, alt ³ | 5,44–5,89 (5,53) | 11,84–12,36 (12,00) | 4,61 | |
| Link auf `/#faq`, leerer Zwischenspeicher, HTTP/2, **neu** | 1,79–1,88 (1,87) | **1,79–1,88 (1,87)** | 5,11 | |
| dasselbe, alt ³ | 3,38–4,22 (3,52) | 6,59–10,67 (10,55) | 9,41 | |
| Zweiter Aufruf im selben Tab, **neu** ³ | 0,40–0,66 (0,52) | **0,40–0,66 (0,52)** | 1,26 | |
| dasselbe, alt ³ | 0,52–0,59 (0,59) | 1,30–1,44 (1,32) | 1,23 | |
| Rechner 1440 × 900, 10 MBit/s, 40 ms, HTTP/2, **neu** | 0,85–0,94 (0,91) | **0,88–1,37 (0,94)** | 1,12 | 2,89–3,97 (3,08) |
| dasselbe, alt | 0,86–2,57 (0,90) | 3,12–4,23 (3,17) | 1,43 | 3,19–4,27 (3,41) |

* [x] **Ein Fall liegt nah an der Grenze:** ohne Vorhang, leerer Zwischenspeicher, altes HTTP/1.1. 42 weitere Läufe ergaben als Mitte 2,40 s, fünf davon lagen über 2,55 s (höchstens 3,20 s). In diesen Augenblicken war der Messrechner nebenher zu 50 bis 90 Prozent beschäftigt. Live spielt der Fall kaum eine Rolle: Der Server spricht HTTP/2 (Mitte 2,20 s), und wer keinen Vorhang sieht, hat das Foto fast immer schon geladen.
* [x] Layout-Sprünge in allen Läufen 0. Das Kopffoto lädt einmal und in einer Fassung.
* [x] **Aussehen verglichen**, 65 Aufnahmen vorher und nachher, am Endstand wiederholt. Handy: alle 23 Fensterstellungen gleich (höchstens 5 von 255 Stufen), das Kopffoto weicht im Mittel um 1 Stufe ab (AVIF statt WebP, nicht zu sehen). Rechner: alle 20 Stellungen gleich bis auf die Kantenglättung eines Symbols in der Kopfzeile (10 × 11 px, nicht zu sehen). Seitenhöhen und Anker unverändert.
* [x] **Vorhang:** `Preloader.tsx` und `usePreloader.ts` sind nicht angefasst. Von der App bis zum offenen Vorhang vergeht dieselbe Zeit. Ob er dabei ruckelt, mit echter Grafikkarte am vierfach gebremsten Handy gemessen (je acht Läufe): Lücken über 34 ms zusammen 570 statt 475 ms, größte Lücke 184 statt 194 ms. Die Spannen liegen weit übereinander (160 bis 988 gegen 239 bis 891 ms), ein Unterschied ist nicht zu belegen. Am Endstand wiederholt, je zehn Läufe: größte Lücke, während die Treppen aufgehen, vierfach gebremst 171 statt 173 ms, ungebremst 133 statt 126 ms. Auch die Arbeit der Grafikkarte dahinter ist gleich groß. Die Treppen in zehn Augenblicken fotografiert, Handy und Rechner: dieselbe Folge.
* [x] **Ganze Seite durchgescrollt**, ebenfalls mit Grafikkarte: Lücken über 50 ms zusammen am Handy 1003 statt 1220 ms, am Tablet 893 statt 947 ms, am Rechner 605 statt 414 ms. Auch hier überlappen die Spannen.
* [x] **Freilegen der Fußzeile:** Ohne Vorhang und in einem nie benutzten Browser stockte es rund 0,15 s länger als vorher. Der Grund: Die Grafikkarte bereitet ihre Zeichenprogramme einmal vor, bisher nebenbei während der Einblendungen. Ohne die geschieht es beim ersten Freilegen, danach merkt sich der Browser das Ergebnis. Beim ersten Besuch, also mit Vorhang, ist es nicht länger als früher (Mitte aus je fünf Läufen: Handy 105 statt 256 ms, Tablet 111 statt 132 ms). Nichts zu tun.
* [x] **Neueren Blog-Branch geholt** (`a62976b`: acht Artikelentwürfe, `main` vom 29.12.), ohne Konflikte. Zwei Stellen passten danach nicht zusammen und sind angeglichen: Der Build mit Entwürfen verlangte `noindex` auch auf der Startseite, und `npm run startseite` braucht jetzt `tsx`. Beides hätte Git nicht gemeldet. Auch der Build mit Entwürfen läuft (39 von 39 Seiten), Übernahme und Adressen sind dort geprüft. Um 18:45 Uhr kam noch `7cc7d91` dazu (Entwürfe auf der Blog-Testseite, `npm run wissen` wartet auf das erste Bild), auch ohne Konflikte. Der Build danach (18:58 Uhr) hat dieselben Skripte, Stile und Bilder, Byte für Byte. Darum gelten die Ergebnisse unten weiter, und nur `startseite`, `wissen`, die HTML-Prüfung und die schnellen Prüfungen liefen noch einmal.
* [x] `npx tsc --noEmit` und `npm run build` ohne Fehler (31 von 31 Seiten, Suchindex 30 Seiten, 197 Abschnitte, 129 Fragen, `check-faq-html` 30 von 30, 0 Gedankenstriche).
* [x] **Die übrigen 30 Seiten** sind bis auf Dateinamen, einen Kommentar im Kopf und den Zeitpunkt, zu dem der Prerender eine Einblendung festhielt, unverändert. Der Suchindex ist gleich. Verglichen vor dem Holen des neueren Blog-Branch, der eigene Inhalte mitbringt.
* [x] **Messwerkzeuge aus `CLAUDE.md`**, alle gegen denselben Build von 16:58 Uhr:

| Werkzeug | Ergebnis |
|---|---|
| `startseite` | ok (28 s), Gegenprobe 14 von 14, am alten Stand 44 Funde |
| `wissen` | 30 von 30 Läufen, 8940 Messstellen, keine Funde. Am Build mit Entwürfen die Teile Tausch, Übernahme, Adressen und Rückkehr: 8 von 8 |
| `cls` | 30 Seiten × 4 Fenster, 0 harte Befunde. Ein Hinweis auf `/datenschutz` (0,010, erlaubt 0,1), nicht in jedem Lauf. Die Seite ist unverändert |
| `leerlauf`, `akkordeon`, `nav` (110 von 110), `faq-mobil`, `zielgruppen`, `aussparung` | ok |
| `mobil` | 0 harte Befunde, Hinweise nur zu Schrift unter 12 px |
| `kontrast` | kein Text unter WCAG AA |
| `lektorat` | 0 K, 37 H. Am sichtbaren Text hat dieser Umbau nichts geändert |
| `meta`, `nummern`, `weiterleitungen`, `tote-dateien`, `gedankenstriche`, `bilder` | ok |
| `check-wissen-html` | ok, Gegenprobe 24 von 24 |
| `verify-preloader` | ok, ein Kopffoto, Vorhang nur beim ersten Aufruf |
| `zeichnen` | keine Lücke, keine Masken. Wie bekannt kein Urteil auf Windows (Exit 2), das geht nur am Mac. Eine Meldung auf `/wissen/innenaufbereitung` ist ein Fehlalarm und steht auch am alten Stand: Der türkise Handschuh auf dem Foto hat die Farbe, an der das Werkzeug Lücken erkennt (L17) |
| `shots` | 593 Aufnahmen von 30 Seiten. Angesehen: die Startseite ganz, von den übrigen Kopf und Seitenende. Nichts Auffälliges |

**Referenzen:**
`scripts/check-startseite.mjs`
`scripts/lib/erst-der-inhalt.mjs`
`docs/messwerkzeuge.md`

### ✅ Phase 8 — Leistungsseiten
**Ziel:** Prüfen, ob derselbe Weg dort hilft, und ihn als eigenen Schritt vorschlagen. Nicht umsetzen.
* [x] **Ja, der Weg hilft dort genauso.** Vier Versuchsseiten aus dem fertigen Build, auf denen der Inhalt steht, bis die App ihn übernimmt. HTTP/2 wie live, sonst derselbe Messaufbau, je sechs Läufe im Wechsel mit der heutigen Seite, 17:53 bis 17:59 Uhr:

| Seite | Erster Inhalt heute | mit stehendem Inhalt | Größtes Element heute | mit stehendem Inhalt |
|---|---|---|---|---|
| `/kontakt` (ohne großes Foto) | 3,06–3,37 (3,31) | 1,52–1,79 (1,65) | 3,58–4,21 (3,87) | **1,52–1,79 (1,65)** |
| `/felgenreparatur-leipzig` (Foto 98 KB) | 3,64–4,20 (3,95) | 2,07–2,37 (2,18) | 4,27–5,09 (4,90) | **2,21–2,53 (2,30)** |
| `/unfallinstandsetzung-leipzig` (243 KB) | 3,89–4,33 (4,26) | 2,16–2,72 (2,35) | 4,41–5,64 (5,28) | **2,28–2,95 (2,50)** |
| `/innenaufbereitung-leipzig` (426 KB) | 3,82–4,07 (3,94) | 2,10–2,54 (2,34) | 4,40–4,80 (4,57) | **3,11–3,14 (3,13)** |

* [x] **Wo die Grenze liegt:** Mit einem Foto von 243 KB liegt die Mitte genau bei 2,5 s, einzelne Läufe darüber. Drei Seiten haben schwerere Fotos: Innenaufbereitung 426, Geschäftskunden 391, Außenaufbereitung 308 KB. Sie brauchen dazu eine leichtere Fassung fürs Handy wie das Kopffoto hier.
* [x] **Warum es kein Schalter ist, sondern ein eigener Schritt:** Damit man den Tausch nicht sieht, muss alles, was beim Laden im Fenster ist, im Endzustand beginnen. Das betrifft `PageHero` (blendet ein), `PhotoBackdrop`, die Abläufe und Akkordeons, auf 21 Seiten und in mehreren Fenstergrößen. Videos brauchen ein Standbild, sonst bricht der Prerender ab. Prüfungen gibt es schon (`tausch` und `uebernahme`), sie müssen die Seiten dazubekommen.
* [x] Vorschlag ausgearbeitet (L11 in der Optimierungsdatei): mit Kontakt als einfachster Seite beginnen, dann die fünf Säulenseiten, danach die übrigen.
**Referenzen:**
`scripts/prerender.mjs`
`components/PageBlocks.tsx`
`scripts/lib/wissen/uebernahme.mjs`

---

## Kommentare
Alle Funde mit Messung und Stand: `2026-12-29-startseite-ladezeit-optimierung-tasks.md` (L1 bis L17).

### Phase 1 und 2
**Eingehalten**: erst gemessen, dann geplant ✅, sechs Wege mit demselben Aufbau verglichen ✅, Preis des Umbaus auf schnellen Leitungen mitgemessen ✅
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch, behoben:** Kam die App nicht an, blieb der Vorhang für immer zu (L1).

### Phase 3 bis 5
**Eingehalten**: unter 700 Zeilen je Datei ✅, keine Abschaltung über `prefers-reduced-motion` ✅, keine Endlos-Animation mit framer-motion ✅, `Preloader.tsx` und `usePreloader.ts` nicht angefasst ✅, ohne JavaScript steht alles da ✅, sichtbarer Text unverändert ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch, behoben:** Drei Fehler im Startskript gab es auch im Wissensbereich (L2, L3, L7). Einzelne Messungen hatten sie nicht gezeigt, erst viele Läufe hintereinander.
2. 🟡 **Mittel, hingenommen:** Wer mitten in einem Ablauf neu lädt, sieht bis zur App Schritt 1, dann den richtigen. Vorher war der Bildschirm so lange weiß.
3. 🟢 **Niedrig, hingenommen:** Browser ohne AVIF laden weiter das WebP mit 382 KB. Browser ohne `view-timeline` zeigen das Kopffoto am Rechner bis zur App in der Ausgangslage. Braucht die Schrift länger als 1 s, erscheint der Text erst in der Ersatzschrift. Lädt jemand ganz am Seitenende neu, ist die Fußzeile bis zur App 7 bis 14 px niedriger (behoben mit `leistungsseiten-ladezeit`).

### Phase 6 und 7
**Eingehalten**: Prüfung schlägt am alten Stand an ✅, Gegenproben ✅, Pflichtfrage im Kopf der Prüfung beantwortet ✅, Zahlen mit Build und Uhrzeit ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, angeglichen:** Nach dem Holen des neueren Blog-Branch passten zwei Prüfungen nicht zusammen, ohne dass Git etwas meldete (L9).
2. 🟢 **Niedrig:** Alle Sekunden sind nachgestellt, in Chrome und an diesem Rechner. Nach dem Hochladen zählt PageSpeed Insights gegen die Live-Adresse.
