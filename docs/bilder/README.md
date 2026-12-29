# Bilder der Website: jede Stelle mit fester Nummer

> **Erzeugt** von `npm run bilder` am 29.12.2026, 11:28 Uhr, gemessen an `dist/` vom 29.12.2026, 11:15 Uhr (Branch `2026-12-25-blog-redesign`). 30 Seiten, je Desktop (1440 px) und Smartphone (390 px).
> **Nicht von Hand bearbeiten**, der nächste Lauf überschreibt die Datei. Motiv, Herkunft und offene Punkte stehen in [`motive.json`](motive.json), die Nummern in [`nummern.json`](nummern.json).

## So benutzt du die Liste

- **Jede Bildstelle hat eine feste Nummer** (B1, B2 …). Sie bleibt, wenn das Bild getauscht wird, und wird nie neu vergeben. Es genügt: „B14 und B27 tauschen“.
- **Eine Datei steht oft an mehreren Stellen.** Wer die Datei ersetzt, ändert alle ihre Stellen. Welche das sind, zeigt [Nach Datei](#nach-datei). Soll nur eine Stelle ein anderes Bild bekommen, braucht sie eine eigene Datei.
- **Tag** = Kennzeichnung auf der Seite (KI-generiert · KI-bearbeitet · echt), gelesen aus `data/bildherkunft.ts`. Er gilt **je Datei**: Ein Tag für eine Nummer gilt für alle Stellen derselben Datei. „Vorgabe, ungeklärt“ = noch niemand hat die Herkunft bestätigt (Backlog R15), die Seite zeigt vorsorglich „KI-generiert“.
- **Datum der Anpassung** = seit wann genau dieses Bild im Repository liegt (Git, erster Commit mit diesem Inhalt). Umbenennen zählt nicht als Anpassung. Nach einem Tausch `npm run build` und `npm run bilder`, dann stimmt es wieder.
- **Mit Vorschaubildern** zum Durchsehen: `output/bilder/bilder-uebersicht.html` (entsteht beim selben Lauf, nur lokal).

## Überblick

- **213 Bildstellen** aus **80 Dateien** auf 27 Seiten, dazu 0 Platzhalter ohne Foto oder Video.
- **Am häufigsten verwendet:** `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` (13×), `kacheln/hagelschadenreparatur-leipzig-carcare.webp` (12×), `kacheln/lackaufbereitung-leipzig-carcare.webp` (12×), `kacheln/smart-repair-leipzig-carcare.webp` (11×), `kacheln/dellenentfernung-leipzig-carcare.webp` (8×).
- **Tag je Datei:** echt 67 · echt (Stockfoto) 1 · KI-bearbeitet 12.
- **Seiten ohne eigene Fotos** (nur die Stellen „auf allen Seiten“): Kontakt · Impressum · Datenschutz.
- 🟠 **Anzupassen (4):** B18, B20, B73, B107
- 🕓 **Später einfügen (3):** B4, B5, B6 — Echtes Vorschaubild statt Unsplash-Stockfoto einsetzen (Backlog R7)
- ✅ **Angepasst (79):** B10, B11, B12, B13, B14, B23, B24, B26, B27, B28, B29, B32, B33, B34, B35, B36, B37, B38, B39, B40, B41, B45, B46, B48, B49, B50, B51, B52, B53, B54, B55, B56, B57, B58, B60, B61, B64, B66, B67, B68, B69, B70, B71, B75, B77, B78, B79, B80, B81, B85, B86, B87, B88, B89, B95, B96, B97, B98, B103, B105, B106, B108, B112, B113, B114, B115, B116, B117, B118, B131, B132, B133, B134, B142, B143, B144, B145, B146, B153
- 🟢 **In Ordnung (4):** B31, B47, B84, B104

## Nach Seite

### Auf allen Seiten

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B1** |  | Ladebildschirm beim ersten Aufruf der Startseite · Desktop | `hero-leipzig-carcare-desktop.webp` | echt | 20.07.2026 |
| **B2** |  | Ladebildschirm beim ersten Aufruf der Startseite · Smartphone | `hero-leipzig-carcare-mobile.webp` | echt | 20.07.2026 |
| **B3** |  | Fußzeile › Hintergrundbild | `footer-leipzig-carcare.webp` | echt | 23.07.2026 |
| **B4** | 🕓 **Später einfügen**<br>Echtes Vorschaubild statt Unsplash-Stockfoto einsetzen (Backlog R7) | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image), wo eine Seite kein eigenes hat | `Unsplash-Stockfoto (extern)` | echt (Stockfoto) | externes Bild |
| **B5** | 🕓 **Später einfügen**<br>Echtes Vorschaubild statt Unsplash-Stockfoto einsetzen (Backlog R7) | Strukturierte Daten für Google (LocalBusiness.image), unsichtbar im Seitenquelltext | `Unsplash-Stockfoto (extern)` | echt (Stockfoto) | externes Bild |
| **B6** | 🕓 **Später einfügen**<br>Echtes Vorschaubild statt Unsplash-Stockfoto einsetzen (Backlog R7) | Strukturierte Daten für Google (AutoRepair.image), unsichtbar im Seitenquelltext | `Unsplash-Stockfoto (extern)` | echt (Stockfoto) | externes Bild |

### Startseite · `/`

> Der große Hintergrund von „Unsere Leistungen rund ums Fahrzeug“, „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“, „Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt“, „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ zeigt am Desktop das Bild der gerade aktiven Karte. Keine eigene Datei, er wechselt mit der Karte.

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B7** |  | Titelbild (Hero) · Desktop | `hero-leipzig-carcare-desktop.webp` | echt | 20.07.2026 |
| **B8** |  | Titelbild (Hero) · Smartphone | `hero-leipzig-carcare-mobile.webp` | echt | 20.07.2026 |
| **B9** |  | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Fahrzeugaufbereitung•“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B10** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Unfallinstandsetzung•“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B11** | ✅ **Angepasst**<br>Video statt Foto, nur auf der Startseite (Lieferung 21.09.2026); die Nummer steht jetzt am Standbild | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Neu- und Reparaturlackierung•“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B112** | ✅ **Angepasst**<br>Neu: das Lackiervideo selbst (21.09.2026), lädt erst beim Aufklappen der Karte | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Neu- und Reparaturlackierung•“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B12** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Smart Repair•“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B13** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Dellenentfernung•“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B14** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Hagelschadenreparatur•“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B15** |  | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Felgenreparatur•“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B16** |  | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Autoglas & Scheibenfolien•“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B17** |  | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Leasingrückgabe•“ | `kacheln/leasingrueckgabe-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B18** | 🟠 **Anzupassen**<br>5.11: Originalfoto ohne die generierte Person, als neue Datei (B106 behält dieses Bild) (Schleife 5, 25.09.2026) | „Unsere Leistungen rund ums Fahrzeug“ › Karte „Fuhrparkservice•“ | `kacheln/autohaus-fuhrpark-service-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B19** |  | „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“ › Karte „Schaden melden“ | `kacheln/schaden-melden-leipzig-carcare.webp` | KI-bearbeitet | 22.07.2026 |
| **B20** | 🟠 **Anzupassen**<br>5.12: André fotografiert eine echte Schadenaufnahme; bis dahin bleibt das Zwischenmotiv (Schleife 5, 25.09.2026) | „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“ › Karte „Schadenaufnahme“ | `kacheln/versicherung-schadenabwicklung-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B21** |  | „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“ › Karte „Gutachten & Kalkulation“ | `kacheln/kalkulation-leipzig-carcare.webp` | KI-bearbeitet | 22.07.2026 |
| **B22** |  | „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“ › Karte „Versicherungsabwicklung“ | `kacheln/versicherungsabwicklung-leipzig-carcare.webp` | KI-bearbeitet | 22.07.2026 |
| **B23** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Unfallschaden? Wir übernehmen Reparatur, Kalkulation und …“ › Karte „Ersatzwagen nach Verfügbarkeit“ | `kacheln/ersatzwagen-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B24** | ✅ **Angepasst**<br>14.10.2026: neues Empfangsfoto (Kunde übergibt am Tresen den Schlüssel), eigene Datei kundenempfang-schluesseluebergabe-…, KI-bearbeitet laut User; an B24, B32 und B75 zugleich („überall“) | „Der richtige Ansprechpartner für Ihr Fahrzeug“ › Karte „Privatkunden•“ | `kacheln/kundenempfang-schluesseluebergabe-leipzig-carcare.webp` | KI-bearbeitet | 14.10.2026 |
| **B25** |  | „Der richtige Ansprechpartner für Ihr Fahrzeug“ › Karte „Versicherungen & Agenturen•“ | `kacheln/versicherungen-und-agenturen-leipzig-carcare.webp` | KI-bearbeitet | 22.07.2026 |
| **B26** | ✅ **Angepasst**<br>14.10.2026: neues Transporterfoto (Fahrzeugtransport für Autohaus-Partner), eigene Datei autohaus-partner-fahrzeugtransport-…, KI-bearbeitet laut User; nur hier. Vorher 03.10.2026: Anhängerfoto (5.14/5.15) | „Der richtige Ansprechpartner für Ihr Fahrzeug“ › Karte „Autohäuser & Fuhrparks•“ | `kacheln/autohaus-partner-fahrzeugtransport-leipzig-carcare.webp` | KI-bearbeitet | 14.10.2026 |
| **B27** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt“ › Karte „Innenaufbereitung•“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B28** | ✅ **Angepasst**<br>Lackaufbereitungs-Foto (Lieferung 21.09.2026), wie B46 und B66 | „Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt“ › Karte „Außenaufbereitung•“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B29** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt“ › Karte „Leasingrückgabe vorbereiten•“ | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B31** | 🟢 **In Ordnung**<br>Bleibt, wie es ist (Kunde, 21.09.2026) | „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ › Karte „Leistung auswählen“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B32** | ✅ **Angepasst**<br>14.10.2026: Bürofoto der Karriere-Karte Serviceberater (B106 bleibt dort unverändert), hier als eigener Ausschnitt terminanfrage-buero-laptop-… mit dem Laptop oben über dem Textkasten (User: „weniger Kopf, mehr Laptop“) | „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ › Karte „Termin anfragen“ | `kacheln/terminanfrage-buero-laptop-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B33** | ✅ **Angepasst**<br>14.10.2026: Empfangsfoto (vorher in Schritt 02), auf Wunsch des Users; das frühere Motiv fahrzeugabgabe-… ist archiviert | „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ › Karte „Fahrzeug abgeben“ | `kacheln/kundenempfang-schluesseluebergabe-leipzig-carcare.webp` | KI-bearbeitet | 14.10.2026 |
| **B34** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ › Karte „Professionelle Aufbereitung“ | `kacheln/aufbereitung-aktiv-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B35** | ✅ **Angepasst**<br>14.10.2026: eigenes Rückgabefoto nur hier (fahrzeugrueckgabe-kundenannahme-…, KI-bearbeitet laut User); leasingrueckgabe-… bleibt an B17, B59, B129 | „Fahrzeug aufbereiten lassen? Wir übernehmen Innenraum …“ › Karte „Gepflegt zurückerhalten“ | `kacheln/fahrzeugrueckgabe-kundenannahme-leipzig-carcare.webp` | KI-bearbeitet | 14.10.2026 |

### Leistungen (Übersicht) · `/leistungen`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B125** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `carcare-betriebsrundgang-standbild.webp` | echt | 22.09.2026 |
| **B126** |  | „Pflege, die den Fahrzeugwert sichtbar hält“ › Karte „Fahrzeugaufbereitung Leipzig“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B127** |  | „Pflege, die den Fahrzeugwert sichtbar hält“ › Karte „Innenaufbereitung Leipzig“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B128** |  | „Pflege, die den Fahrzeugwert sichtbar hält“ › Karte „Außenaufbereitung Leipzig“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B129** |  | „Pflege, die den Fahrzeugwert sichtbar hält“ › Karte „Leasingrückgabe Leipzig“ | `kacheln/leasingrueckgabe-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B130** |  | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Unfallinstandsetzung Leipzig“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B131** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Neu- und Reparaturlackierung Leipzig“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B147** |  | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Neu- und Reparaturlackierung Leipzig“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B132** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Smart Repair Leipzig“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B133** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Dellenentfernung Leipzig“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B134** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Von der Schadenaufnahme bis zur fertigen Lackierung“ › Karte „Hagelschadenreparatur Leipzig“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B135** |  | „Felgen und Fahrzeugglas im eigenen Haus“ › Karte „Felgenreparatur Leipzig“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B136** |  | „Felgen und Fahrzeugglas im eigenen Haus“ › Karte „Autoglas & Scheibenfolien Leipzig“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B137** |  | „Planbare Fahrzeugdienstleistungen für Unternehmen“ › Karte „Fuhrparkservice Leipzig“ | `kacheln/autohaus-fuhrpark-service-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B138** |  | „Planbare Fahrzeugdienstleistungen für Unternehmen“ › Karte „Geschäftskundenbetreuung Leipzig“ | `kacheln/autohaeuser-und-fuhrparks-leipzig-carcare.webp` | echt | 22.09.2026 |

### Unfallinstandsetzung · `/unfallinstandsetzung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B36** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026), als Hintergrund-Ausschnitt: Schweißer rechts der Mitte | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/unfallinstandsetzung-hintergrund-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B37** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Unfallinstandsetzung“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B38** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Neu- und Reparaturlackierung“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B148** |  | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Neu- und Reparaturlackierung“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B39** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Smart Repair“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B40** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Dellenentfernung“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B41** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Hagelschadenreparatur“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B42** |  | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Felgenreparatur“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B43** |  | „Welche Reparatur Ihr Fahrzeug braucht und was dahintersteckt“ › Karte „Autoglas & Scheibenfolien“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |

### Fahrzeugaufbereitung · `/fahrzeugaufbereitung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B44** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B45** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Die drei Bereiche Innen, Außen und Lack im Überblick“ › Karte „Innenaufbereitung“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B46** | ✅ **Angepasst**<br>14.10.2026: eigenes Foto „gelber Ferrari bei der Wäsche“ (aussenaufbereitung-fahrzeugwaesche-…), nur hier; Backlog 5.36 damit auch im Code erledigt. Das Politurfoto bleibt an B28, B47, B66, B128 | „Die drei Bereiche Innen, Außen und Lack im Überblick“ › Karte „Außenaufbereitung“ | `kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B47** | 🟢 **In Ordnung**<br>Behält das Politurfoto – passt laut André zur Lackaufbereitung (5.36) (Schleife 5, 25.09.2026) | „Die drei Bereiche Innen, Außen und Lack im Überblick“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B48** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Fußraum nach der Innenaufbereitung (galerie/innenaufbereitung-fussraum-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Innenaufbereitung“ | `galerie/innenaufbereitung-fussraum-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B49** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Außenreinigung (galerie/aussenreinigung-sportwagen-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Außenreinigung“ | `galerie/aussenreinigung-sportwagen-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B50** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Lackpolitur (galerie/lackpolitur-poliermaschine-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Lackpolitur“ | `galerie/lackpolitur-poliermaschine-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B51** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Cockpit-Detail mit Pinsel (galerie/cockpit-detailpinsel-…), Backlog 5.38 | „Ergebnisse, die man sieht“ › Karte „Cockpit-Detail“ | `galerie/cockpit-detailpinsel-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B52** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Cabriodach-Versiegelung (galerie/versiegelung-cabriodach-…); „Versiegelung“ bleibt als eigene Kachel neben „Keramikschutz“ (B56) | „Ergebnisse, die man sieht“ › Karte „Versiegelung“ | `galerie/versiegelung-cabriodach-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B53** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Felgenreinigung (galerie/felgenreinigung-buerste-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Felgenreinigung“ | `galerie/felgenreinigung-buerste-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B54** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Lederpflege beim Auftragen (galerie/lederpflege-sportsitz-…), Backlog 5.40 | „Ergebnisse, die man sieht“ › Karte „Lederpflege“ | `galerie/lederpflege-sportsitz-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B55** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Motorraumpflege (galerie/motorraumpflege-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Motorraumpflege“ | `galerie/motorraumpflege-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B56** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Keramik beim Auftragen (galerie/keramikversiegelung-auftragen-…), Backlog 5.39; „Versiegelung“ (B52) hat ein eigenes Foto bekommen, die Kacheln bleiben getrennt | „Ergebnisse, die man sieht“ › Karte „Keramikschutz“ | `galerie/keramikversiegelung-auftragen-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B57** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Politur-Finish (galerie/politur-finish-lackglanz-…), Backlog 5.37 | „Ergebnisse, die man sieht“ › Karte „Politur-Finish“ | `galerie/politur-finish-lackglanz-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B58** | ✅ **Angepasst**<br>14.10.2026: echtes Foto Endkontrolle (galerie/endkontrolle-lackpruefung-…), Backlog 5.42; dasselbe Foto wie die Karriere-Karte Kfz-Aufbereiter (B103/B108), eigener Ausschnitt | „Ergebnisse, die man sieht“ › Karte „Endkontrolle“ | `galerie/endkontrolle-lackpruefung-leipzig-carcare.webp` | echt | 14.10.2026 |

### Leasingrückgabe · `/leasingrueckgabe-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B59** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/leasingrueckgabe-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B60** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Dellen ohne Lackieren“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B61** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Spot-Repair bei Lackschäden“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B62** |  | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Felgen mit Bordsteinschäden“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B63** |  | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Steinschlag und Scheibenschäden“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B64** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Größere Lack- und Karosserieschäden“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B149** |  | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Größere Lack- und Karosserieschäden“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B65** |  | „Von der Parkplatzdelle bis zur Innenraumaufbereitung“ › Karte „Aufbereitung innen und außen“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |

### Außenaufbereitung · `/aussenaufbereitung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B66** | ✅ **Angepasst**<br>Lackaufbereitungs-Foto (21.09.2026), wie die Startseitenkarte B28 | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |

### Innenaufbereitung · `/innenaufbereitung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B67** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B139** |  | „Alcantara-Lenkrad und Schaum-/Tornador-Verfahren“ › Karte „Alcantara-Lenkrad aufarbeiten“ | `kacheln/alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp` | echt | 29.09.2026 |
| **B140** |  | „Alcantara-Lenkrad und Schaum-/Tornador-Verfahren“ › Karte „Schaum-/Tornador-Verfahren“ | `kacheln/alcantara-schaumreinigung-leipzig-carcare.webp` | echt | 29.09.2026 |

### Gutschein · `/gutschein-fahrzeugaufbereitung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B154** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/aufbereitung-aktiv-hintergrund-leipzig-carcare.webp` | echt | 25.12.2026 |

### Smart Repair · `/smart-repair-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B68** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/smart-repair-hintergrund-leipzig-carcare.webp` | echt | 03.10.2026 |

### Neu- und Reparaturlackierung · `/autolackierung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B69** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026), als Hintergrund-Ausschnitt: Pistole rechts der Mitte | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) › Standbild des Videos | `carcare-autolackierung-hintergrund-standbild.webp` | echt | 29.09.2026 |
| **B141** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) › Video | `carcare-autolackierung-hintergrund.mp4` | echt | 29.09.2026 |

### Dellenentfernung · `/dellenentfernung-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B70** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |

### Hagelschadenreparatur · `/hagelschadenreparatur-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B71** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |

### Felgenreparatur · `/felgenreparatur-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B72** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |

### Fuhrparkservice · `/fuhrparkservice-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B73** | 🟠 **Anzupassen**<br>5.11: Originalfoto ohne die generierte Person, als neue Datei (B106 behält dieses Bild) (Schleife 5, 25.09.2026) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/autohaus-fuhrpark-service-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |

### Autoglas & Scheibenfolien · `/autoglas-leipzig`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B74** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |

### Privatkunden · `/privatkunden`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B75** | ✅ **Angepasst**<br>14.10.2026: neues Empfangsfoto (Kunde übergibt am Tresen den Schlüssel), eigene Datei kundenempfang-schluesseluebergabe-…, KI-bearbeitet laut User; an B24, B32 und B75 zugleich („überall“) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/kundenempfang-schluesseluebergabe-hintergrund-leipzig-carcare.webp` | KI-bearbeitet | 14.10.2026 |
| **B76** |  | „Was wir für Ihr Fahrzeug tun können“ › Karte „Fahrzeugaufbereitung“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B77** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Was wir für Ihr Fahrzeug tun können“ › Karte „Unfallschaden & Reparatur“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B78** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Was wir für Ihr Fahrzeug tun können“ › Karte „Smart Repair“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B79** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Was wir für Ihr Fahrzeug tun können“ › Karte „Dellen ohne Lackieren“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B80** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Was wir für Ihr Fahrzeug tun können“ › Karte „Neu- und Reparaturlackierung“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B150** |  | „Was wir für Ihr Fahrzeug tun können“ › Karte „Neu- und Reparaturlackierung“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B81** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Was wir für Ihr Fahrzeug tun können“ › Karte „Hagelschaden“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B82** |  | „Was wir für Ihr Fahrzeug tun können“ › Karte „Felgenreparatur“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B83** |  | „Was wir für Ihr Fahrzeug tun können“ › Karte „Autoglas & Scheibenfolien“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |

### Geschäftskunden · `/geschaeftskunden`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B84** | 🟢 **In Ordnung**<br>Bleibt – auf der Geschäftskundenseite „als Kontrast richtig schön“ (Schleife 5, 25.09.2026) | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) | `kacheln/autohaeuser-und-fuhrparks-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B85** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Unfallinstandsetzung“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B86** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Neu- und Reparaturlackierung“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B151** |  | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Neu- und Reparaturlackierung“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B87** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Smart Repair“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B88** | ✅ **Angepasst**<br>03.10.2026: neues Dellenfoto (User, 5.10) | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Dellenentfernung“ | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B89** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Hagelschadenreparatur“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B90** |  | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Felgenreparatur“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B91** |  | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Autoglas & Scheibenfolien“ | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B92** |  | „Das komplette Spektrum, auch für gewerbliche Auftraggeber“ › Karte „Fahrzeugaufbereitung“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |

### Über uns · `/ueber-uns`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B93** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) › Standbild des Videos | `carcare-ueber-uns-hero-standbild.webp` | echt | 07.09.2026 |
| **B94** |  | Titelbild und Seitenhintergrund (bleibt beim Scrollen stehen) › Video | `carcare-ueber-uns-hero.mp4` | echt | 07.09.2026 |
| **B95** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Karosserie & Unfallinstandsetzung“ | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B96** | ✅ **Angepasst**<br>03.10.2026: Lackiervideo statt Foto (User: überall) | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Neu- und Reparaturlackierung“ › Standbild des Videos | `carcare-autolackierung-standbild.webp` | echt | 22.09.2026 |
| **B152** |  | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Neu- und Reparaturlackierung“ › Video | `carcare-autolackierung.mp4` | echt | 22.09.2026 |
| **B97** | ✅ **Angepasst**<br>03.10.2026: Lackierfoto als Smart-Repair-Motiv (User) | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Smart Repair & Dellenentfernung“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B98** | ✅ **Angepasst**<br>03.10.2026: echtes Hagelfoto (User, 5.7) | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Hagelschadenreparatur“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B99** |  | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Felgen & Autoglas“ | `kacheln/felgenreparatur-leipzig-carcare.webp` | KI-bearbeitet | 16.07.2026 |
| **B100** |  | „Alles im eigenen Haus, vom Kratzer bis zum Totalschaden“ › Karte „Fahrzeugaufbereitung“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B101** |  | „Ein Rundgang durch die Hallen“ › Standbild des Videos | `carcare-betriebsrundgang-standbild.webp` | echt | 22.09.2026 |
| **B102** |  | „Ein Rundgang durch die Hallen“ › Video | `carcare-betriebsrundgang.mp4` | echt | 22.09.2026 |
| **B113** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Karosserie- und Mechanikbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „Ein Rundgang durch die Hallen“ › Karte „Karosserie- und Mechanikbereich“ › Standbild des Videos | `carcare-bereich-karosserie-standbild.webp` | echt | 24.09.2026 |
| **B119** |  | „Ein Rundgang durch die Hallen“ › Karte „Karosserie- und Mechanikbereich“ › Video | `carcare-bereich-karosserie.mp4` | echt | 24.09.2026 |
| **B114** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Lackierbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „Ein Rundgang durch die Hallen“ › Karte „Lackierbereich“ › Standbild des Videos | `carcare-bereich-lack-standbild.webp` | echt | 24.09.2026 |
| **B120** |  | „Ein Rundgang durch die Hallen“ › Karte „Lackierbereich“ › Video | `carcare-bereich-lack.mp4` | echt | 24.09.2026 |
| **B115** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Aufbereitungsbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „Ein Rundgang durch die Hallen“ › Karte „Aufbereitungsbereich“ › Standbild des Videos | `carcare-bereich-aufbereitung-standbild.webp` | echt | 24.09.2026 |
| **B121** |  | „Ein Rundgang durch die Hallen“ › Karte „Aufbereitungsbereich“ › Video | `carcare-bereich-aufbereitung.mp4` | echt | 24.09.2026 |

### Karriere · `/karriere`

> Der große Hintergrund von „Vier Gewerke unter einem Dach“ zeigt am Desktop das Bild der gerade aktiven Karte. Keine eigene Datei, er wechselt mit der Karte.

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B103** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Vier Gewerke unter einem Dach“ › Karte „Kfz-Aufbereiter (m/w/d)•“ | `kacheln/karriere-aufbereiter-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B104** | 🟢 **In Ordnung**<br>„So lassen“ (Kunde, 21.09.2026) | „Vier Gewerke unter einem Dach“ › Karte „Fahrzeuglackierer (m/w/d)•“ | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B105** | ✅ **Angepasst**<br>Echtes Foto (Lieferung 21.09.2026) | „Vier Gewerke unter einem Dach“ › Karte „Karosserie- und Fahrzeugbaumechaniker (m/w/d)•“ | `kacheln/karriere-fahrzeugbau-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B106** | ✅ **Angepasst**<br>05.10.2026: echtes Foto aus unserem Büro, eigene Datei karriere-serviceberater-…; vorher „Erstmal stehen lassen“ (Kunde, 21.09.2026) | „Vier Gewerke unter einem Dach“ › Karte „Serviceberater (m/w/d)•“ | `kacheln/karriere-serviceberater-leipzig-carcare.webp` | echt | 05.10.2026 |
| **B107** | 🟠 **Anzupassen**<br>5.27: Foto einer jungen Lackiererin (Azubi), nach ihrer Berufsschulzeit (Schleife 5, 25.09.2026) | „Vier Gewerke unter einem Dach“ › „Ausbildung im Betrieb“ › Karte „Fahrzeuglackierer (m/w/d)•“ | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B108** | ✅ **Angepasst**<br>Karosseriebau-Foto wie B105 (21.09.2026, nach Rückfrage) | „Vier Gewerke unter einem Dach“ › „Ausbildung im Betrieb“ › Karte „Karosserie- und Fahrzeugbaumechaniker (m/w/d)•“ | `kacheln/karriere-fahrzeugbau-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B153** | ✅ **Angepasst**<br>05.10.2026: echtes Foto der Auszubildenden zur Bürokauffrau (6.16), eigene Datei karriere-buerokauffrau-…; vorher „Erstmal stehen lassen“ (Kunde, 21.09.2026) | „Vier Gewerke unter einem Dach“ › „Ausbildung im Betrieb“ › Karte „Bürokaufmann (m/w/d)•“ | `kacheln/karriere-buerokauffrau-leipzig-carcare.webp` | echt | 05.10.2026 |
| **B110** |  | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Standbild des Videos | `carcare-arbeitsplatz-standbild.webp` | echt | 22.09.2026 |
| **B111** |  | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Video | `carcare-arbeitsplatz.mp4` | echt | 22.09.2026 |
| **B116** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Karosserie- und Mechanikbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Karosserie- und Mechanikbereich“ › Standbild des Videos | `carcare-bereich-karosserie-standbild.webp` | echt | 24.09.2026 |
| **B122** |  | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Karosserie- und Mechanikbereich“ › Video | `carcare-bereich-karosserie.mp4` | echt | 24.09.2026 |
| **B117** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Lackierbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Lackierbereich“ › Standbild des Videos | `carcare-bereich-lack-standbild.webp` | echt | 24.09.2026 |
| **B123** |  | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Lackierbereich“ › Video | `carcare-bereich-lack.mp4` | echt | 24.09.2026 |
| **B118** | ✅ **Angepasst**<br>R18 erledigt 23.09.2026: Aufbereitungsbereich zeigt jetzt den vom User zugeordneten Drohnenclip | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Aufbereitungsbereich“ › Standbild des Videos | `carcare-bereich-aufbereitung-standbild.webp` | echt | 24.09.2026 |
| **B124** |  | „So sieht der Betrieb aus, in dem Sie arbeiten würden“ › Karte „Aufbereitungsbereich“ › Video | `carcare-bereich-aufbereitung.mp4` | echt | 24.09.2026 |
| **B142** | ✅ **Angepasst**<br>03.10.2026: Porträt geliefert (5.28), Karte mit Vorname und Aussage (User) | „Was Kolleginnen und Kollegen über die Arbeit sagen“ › Karte „Porträt Fahrzeuglackiererin“ | `team/stimme-fahrzeuglackiererin-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B143** | ✅ **Angepasst**<br>03.10.2026: Porträt geliefert (5.28), Karte mit Vorname und Aussage (User) | „Was Kolleginnen und Kollegen über die Arbeit sagen“ › Karte „Porträt Serviceberater“ | `team/stimme-serviceberater-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B144** | ✅ **Angepasst**<br>03.10.2026: Porträt geliefert (5.28), Karte mit Vorname und Aussage (User) | „Was Kolleginnen und Kollegen über die Arbeit sagen“ › Karte „Porträt Fahrzeuglackierer“ | `team/stimme-fahrzeuglackierer-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B145** | ✅ **Angepasst**<br>03.10.2026: Porträt geliefert (5.28), Karte mit Vorname und Aussage (User) | „Was Kolleginnen und Kollegen über die Arbeit sagen“ › Karte „Porträt Kfz-Aufbereiter“ | `team/stimme-kfz-aufbereiter-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B146** | ✅ **Angepasst**<br>03.10.2026: Porträt geliefert (5.28), Karte mit Vorname und Aussage (User) | „Was Kolleginnen und Kollegen über die Arbeit sagen“ › Karte „Porträt Karosserie- und Fahrzeugbaumechaniker“ | `team/stimme-karosserie-fahrzeugbaumechaniker-leipzig-carcare.webp` | echt | 03.10.2026 |

### Wissen (Übersicht) · `/wissen`

> Der große Hintergrund von „Aufbereitung“ zeigt am Desktop das Bild der gerade aktiven Karte. Keine eigene Datei, er wechselt mit der Karte.

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B155** |  | Titelbild (Hero) | `galerie/politur-finish-lackglanz-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B156** |  | „Aufbereitung“ › Karte „Was ist Autoaufbereitung?“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B157** |  | „Aufbereitung“ › „Was ist Autoaufbereitung?“ › Karte „Innenaufbereitung“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B158** |  | „Aufbereitung“ › „Was ist Autoaufbereitung?“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B159** |  | „Aufbereitung“ › „Was ist Autoaufbereitung?“ › Karte „Leasingrückgabe vorbereiten“ | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B160** |  | „Karosserie“ › Karte „Dellen ohne Lackieren entfernen“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B161** |  | „Lack“ › Karte „Was ist Spot-Repair?“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B162** |  | „Lack“ › Karte „Farbtongenauigkeit beim Lackieren“ | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B163** |  | „Wo sitzt das Problem?“ › Bild | `kacheln/leasingrueckgabe-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B164** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-uebersicht.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Was ist Autoaufbereitung? · `/wissen/was-ist-autoaufbereitung`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B165** |  | Titelbild (Hero) | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B166** |  | „Ablauf: Wie läuft eine Autoaufbereitung ab?“ › Bild | `kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B167** |  | „Profi-Tipps: Worauf kommt es bei einer Autoaufbereitung an?“ › Bild | `galerie/keramikversiegelung-auftragen-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B168** |  | „Weiterlesen“ › Karte „Innenaufbereitung“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B169** |  | „Weiterlesen“ › „Innenaufbereitung“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B170** |  | „Weiterlesen“ › „Innenaufbereitung“ › Karte „Leasingrückgabe vorbereiten“ | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B171** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-was-ist-autoaufbereitung.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Was gehört zu einer professionellen Innenaufbereitung? · `/wissen/innenaufbereitung`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B172** |  | Titelbild (Hero) | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B173** |  | „Speckig oder samtig: derselbe Stoff, einmal gereinigt“ › Bild | `kacheln/alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp` | echt | 29.09.2026 |
| **B174** |  | „Ablauf: Wie läuft eine Innenaufbereitung ab?“ › Bild | `galerie/cockpit-detailpinsel-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B175** |  | „Profi-Tipps: Was sollte ich vor der Innenaufbereitung …“ › Bild | `galerie/lederpflege-sportsitz-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B176** |  | „Weiterlesen“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B177** |  | „Weiterlesen“ › „Lackaufbereitung“ › Karte „Was ist Autoaufbereitung?“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B178** |  | „Weiterlesen“ › „Lackaufbereitung“ › Karte „Leasingrückgabe vorbereiten“ | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B179** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-innenaufbereitung.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Wie funktioniert eine professionelle Lackaufbereitung? · `/wissen/lackaufbereitung`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B180** |  | Titelbild (Hero) | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B181** |  | „Ablauf: Wie läuft eine Lackaufbereitung ab?“ › Bild | `galerie/lackpolitur-poliermaschine-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B182** |  | „Profi-Tipps: Worauf kommt es beim Polieren und Versiegeln …“ › Bild | `galerie/endkontrolle-lackpruefung-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B183** |  | „Weiterlesen“ › Karte „Leasingrückgabe vorbereiten“ | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B184** |  | „Weiterlesen“ › „Leasingrückgabe vorbereiten“ › Karte „Was ist Autoaufbereitung?“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B185** |  | „Weiterlesen“ › „Leasingrückgabe vorbereiten“ › Karte „Dellen ohne Lackieren entfernen“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B186** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-lackaufbereitung.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Wie bereitet man ein Auto auf die Leasingrückgabe vor? · `/wissen/leasingrueckgabe-vorbereiten`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B187** |  | Titelbild (Hero) | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B188** |  | „Ablauf: Wie läuft die Vorbereitung auf die Leasingrückgabe …“ › Bild | `galerie/felgenreinigung-buerste-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B189** |  | „Profi-Tipps: Was sollte ich vor der Leasingrückgabe …“ › Bild | `kacheln/leasingrueckgabe-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B190** |  | „Weiterlesen“ › Karte „Dellen ohne Lackieren entfernen“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B191** |  | „Weiterlesen“ › „Dellen ohne Lackieren entfernen“ › Karte „Innenaufbereitung“ | `kacheln/innenaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B192** |  | „Weiterlesen“ › „Dellen ohne Lackieren entfernen“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B193** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-leasingrueckgabe-vorbereiten.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Kann man Dellen ohne Lackieren entfernen? · `/wissen/dellen-ohne-lackieren-entfernen`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B194** |  | Titelbild (Hero) | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B195** |  | „Ablauf: Wie läuft die Dellenentfernung ohne Lackieren ab?“ › Bild | `kacheln/dellenentfernung-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B196** |  | „Profi-Tipps: Was hilft bei der Einschätzung einer Delle?“ › Bild | `galerie/endkontrolle-lackpruefung-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B197** |  | „Weiterlesen“ › Karte „Was ist Spot-Repair?“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B198** |  | „Weiterlesen“ › „Was ist Spot-Repair?“ › Karte „Farbtongenauigkeit beim Lackieren“ | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B199** |  | „Weiterlesen“ › „Was ist Spot-Repair?“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B200** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-dellen-ohne-lackieren-entfernen.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Was ist Spot-Repair? · `/wissen/spot-repair`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B201** |  | Titelbild (Hero) | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B202** |  | „Der Unterschied liegt in der Fläche“ › Bild | `kacheln/aufbereitung-aktiv-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B203** |  | „Ablauf: Wie läuft Spot-Repair ab?“ › Bild | `galerie/lackpolitur-poliermaschine-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B204** |  | „Profi-Tipps: Worauf kommt es bei Spot-Repair an?“ › Bild | `kacheln/unfallinstandsetzung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B205** |  | „Weiterlesen“ › Karte „Farbtongenauigkeit beim Lackieren“ | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B206** |  | „Weiterlesen“ › „Farbtongenauigkeit beim Lackieren“ › Karte „Dellen ohne Lackieren entfernen“ | `kacheln/hagelschadenreparatur-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B207** |  | „Weiterlesen“ › „Farbtongenauigkeit beim Lackieren“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B208** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-spot-repair.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

### Wissen: Was bedeutet Farbtongenauigkeit beim Lackieren? · `/wissen/farbtongenauigkeit`

| Nr. | Vermerk | Ort des Bildes | Dateiname | Tag | Datum der Anpassung |
|---|---|---|---|---|---|
| **B209** |  | Titelbild (Hero) | `kacheln/lackierkabine-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B210** |  | „Ablauf: Wie wird der richtige Farbton ermittelt?“ › Bild | `galerie/politur-finish-lackglanz-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B211** |  | „Profi-Tipps: Worauf kommt es beim Farbtonvergleich an?“ › Bild | `galerie/aussenreinigung-sportwagen-leipzig-carcare.webp` | echt | 14.10.2026 |
| **B212** |  | „Weiterlesen“ › Karte „Was ist Autoaufbereitung?“ | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp` | echt | 16.07.2026 |
| **B213** |  | „Weiterlesen“ › „Was ist Autoaufbereitung?“ › Karte „Was ist Spot-Repair?“ | `kacheln/smart-repair-leipzig-carcare.webp` | echt | 03.10.2026 |
| **B214** |  | „Weiterlesen“ › „Was ist Autoaufbereitung?“ › Karte „Lackaufbereitung“ | `kacheln/lackaufbereitung-leipzig-carcare.webp` | echt | 22.09.2026 |
| **B215** |  | Vorschaubild beim Teilen (WhatsApp, Facebook, LinkedIn: og:image / twitter:image) | `teilen/wissen-farbtongenauigkeit.jpg` | echt | nicht committet, Datei geändert am 29.12.2026 |

## Nach Datei

Wer eine Datei ersetzt, ändert alle ihre Stellen. Herkunft nur mit Beleg: **Für die Fotos und das Video der Lieferung vom 21.09.2026 hat der User bestätigt, dass sie echt sind** (weder KI-generiert noch -bearbeitet). Für alle übrigen steht die Angabe noch aus (Backlog R15); bis dahin tragen sie auf der Seite die Plakette „KI-generiert“.

| Vorschau | Datei | Motiv | Stellen | Tag | Datum der Anpassung | Herkunft laut Repository | Offene Punkte |
|---|---|---|---|---|---|---|---|
| <img src="../../public/assets/hero-leipzig-carcare-desktop.webp" width="96" alt=""> | `hero-leipzig-carcare-desktop.webp`<br>2400 × 1029 · 284 KB | Zwei Porsche Taycan in heller Halle: vorn blau, dahinter rot mit demontierter Front (Querformat) | **2×** B1, B7 | echt | 20.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 1. Vorher: nicht dokumentiert (eingebaut 20.07.2026, Commit 24f6dd3) |  |
| <img src="../../public/assets/hero-leipzig-carcare-mobile.webp" width="96" alt=""> | `hero-leipzig-carcare-mobile.webp`<br>1744 × 2336 · 373 KB | Dasselbe Motiv hochkant (Zuschnitt fürs Smartphone) | **2×** B2, B8 | echt | 20.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 2. Vorher: nicht dokumentiert (eingebaut 20.07.2026, Commit 24f6dd3) |  |
| <img src="../../public/assets/footer-leipzig-carcare.webp" width="96" alt=""> | `footer-leipzig-carcare.webp`<br>2400 × 900 · 36 KB | Die zwei Porsche Taycan aus dem Startbild, stark abgedunkelt mit Blauverlauf | **1×** B3 | echt | 23.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 3. Vorher: Kundenmotiv (Commit 12b9f4b, 23.07.2026) |  |
| <img src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=240&auto=format&fit=crop" width="96" alt=""> | `Unsplash-Stockfoto (extern)` | Externes Stockfoto von Unsplash, kein Bild des Betriebs | **3×** B4 🕓, B5 🕓, B6 🕓 | echt (Stockfoto) | externes Bild | Stockfoto (Unsplash) | R7 echtes Vorschaubild statt Stockfoto (og:image und strukturierte Daten) |
| <img src="../../public/assets/kacheln/fahrzeugaufbereitung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/fahrzeugaufbereitung-leipzig-carcare.webp`<br>1400 × 1045 · 58 KB | Poliermaschine an der abgeklebten Tür eines silbergrauen Fahrzeugs (Nahaufnahme) | **13×** B9, B31 🟢, B44, B65, B76, B92, B100, B126, B156, B165, B177, B184, B212 | echt | 16.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 4; deckt sich mit dem Meeting 25.09.2026 („nicht KI-generiert“, 13:58). Vorher: nicht dokumentiert (16.07.2026) |  |
| <img src="../../public/assets/kacheln/unfallinstandsetzung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/unfallinstandsetzung-leipzig-carcare.webp`<br>2000 × 1500 · 238 KB | Karosseriebauer mit Schweißhelm schweißt an der Dachsäule eines weißen, abgeklebten Unfallfahrzeugs; Werkhalle im Hintergrund | **7×** B10 ✅, B37 ✅, B77 ✅, B85 ✅, B95 ✅, B130, B204 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „Unfallinstandsetzung-leipzig-carcare.webp.jpeg“, aufgenommen 04.09.2026); laut User weder KI-generiert noch -bearbeitet; Kennzeichen eines SUV im Hintergrund weichgezeichnet |  |
| <img src="../../public/assets/carcare-autolackierung-standbild.webp" width="96" alt=""> | `carcare-autolackierung-standbild.webp`<br>1080 × 1080 · 65 KB | Standbild des Lackiervideos bei 4,0 s: Lackierer mit Atemschutz und Pistole, Sprühnebel | **7×** B11 ✅, B38 ✅, B64 ✅, B80 ✅, B86 ✅, B96 ✅, B131 ✅ | echt | 22.09.2026 | Standbild aus dem Lackiervideo (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026) |  |
| <img src="../../public/assets/kacheln/smart-repair-leipzig-carcare.webp" width="96" alt=""> | `kacheln/smart-repair-leipzig-carcare.webp`<br>2000 × 1500 · 125 KB | Lackierer mit Lackierpistole an einem abgeklebten Stoßfänger, Fahrzeug mit Folie und Papier abgedeckt (dasselbe Foto wie die Neu- und Reparaturlackierung, 4:3 aus Hochformat) | **11×** B12 ✅, B39 ✅, B61 ✅, B78 ✅, B87 ✅, B97 ✅, B132 ✅, B161, B197, B201, B213 | echt | 03.10.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“; Original „autolackierung-leipzig-carcare.webp.jpeg“), seit 03.10.2026 das Smart-Repair-Motiv (Wunsch des Users); laut User echt. Das frühere Motiv liegt in docs/bilder/archiv/ |  |
| <img src="../../public/assets/kacheln/dellenentfernung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/dellenentfernung-leipzig-carcare.webp`<br>1600 × 1200 · 98 KB | Leuchtschirm über dem Heck eines weißen Porsche, die Delle neben der Heckleuchte wird im Streifenlicht sichtbar; im Hintergrund ein zweiter weißer Porsche | **8×** B13 ✅, B40 ✅, B60 ✅, B70 ✅, B79 ✅, B88 ✅, B133 ✅, B195 | echt | 03.10.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“; Original „Dellenentfernung-leipzig-carcare-center.jpeg“, 1600 × 1200 ohne EXIF), eingebaut 03.10.2026; laut User echt; Kennzeichen des Porsche im Hintergrund weichgezeichnet. Das frühere Motiv (A-Säule) liegt in docs/bilder/archiv/ |  |
| <img src="../../public/assets/kacheln/hagelschadenreparatur-leipzig-carcare.webp" width="96" alt=""> | `kacheln/hagelschadenreparatur-leipzig-carcare.webp`<br>2000 × 1500 · 115 KB | Ausbeultechniker zieht unter dem Leuchtschirm mit Gleithammer und Klebepad eine Delle an der Dachsäule eines dunklen Fahrzeugs heraus (4:3 aus Hochformat) | **12×** B14 ✅, B41 ✅, B71 ✅, B81 ✅, B89 ✅, B98 ✅, B134 ✅, B160, B185, B190, B194, B206 | echt | 03.10.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“; Original „Hagelschaden-carcare-center-leipzig.jpeg“, aufgenommen 19.08.2026), eingebaut 03.10.2026; laut User echt |  |
| <img src="../../public/assets/kacheln/felgenreparatur-leipzig-carcare.webp" width="96" alt=""> | `kacheln/felgenreparatur-leipzig-carcare.webp`<br>1400 × 1045 · 96 KB | Beschädigte Felge mit Bordsteinschaden in Nahaufnahme | **8×** B15, B42, B62, B72, B82, B90, B99, B135 | KI-bearbeitet | 16.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 5; ⚠️ im Meeting 25.09.2026 noch „echt“ (Andrés Cupra-Felge, 17:48), es gilt die spätere Angabe. Vorher: nicht dokumentiert (16.07.2026) |  |
| <img src="../../public/assets/kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp" width="96" alt=""> | `kacheln/autoglas-scheibenreparatur-leipzig-carcare.webp`<br>1200 × 896 · 113 KB | Zwei Mitarbeiter setzen an einem roten Mercedes SLS (Flügeltüren) die Frontscheibe ein | **7×** B16, B43, B63, B74, B83, B91, B136 | KI-bearbeitet | 16.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 6; Meeting 25.09.2026: roter SLS echt, die zwei Personen erzeugt (18:03). Vorher: nicht dokumentiert (16.07.2026) |  |
| <img src="../../public/assets/kacheln/leasingrueckgabe-leipzig-carcare.webp" width="96" alt=""> | `kacheln/leasingrueckgabe-leipzig-carcare.webp`<br>1400 × 1045 · 155 KB | Grauer Audi Q8 e-tron mit allen Türen und Heckklappe offen in der Halle | **5×** B17, B59, B129, B163, B189 | echt | 16.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 7; deckt sich mit dem Meeting 25.09.2026 (18:25). Vorher: nicht dokumentiert (16.07.2026) |  |
| <img src="../../public/assets/kacheln/autohaus-fuhrpark-service-leipzig-carcare.webp" width="96" alt=""> | `kacheln/autohaus-fuhrpark-service-leipzig-carcare.webp`<br>1400 × 1045 · 123 KB | Mann mit Tablet vor einer Reihe Porsche (Cayenne, Panamera) in großer Halle | **3×** B18 🟠, B73 🟠, B137 | KI-bearbeitet | 16.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 8; Meeting 25.09.2026: Person links hinzugeneriert (18:25). Vorher: nicht dokumentiert (16.07.2026) | 5.11 Original ohne generierte Person als neue Datei für B18/B73; B106 (Serviceberater) behält dieses Bild |
| <img src="../../public/assets/kacheln/schaden-melden-leipzig-carcare.webp" width="96" alt=""> | `kacheln/schaden-melden-leipzig-carcare.webp`<br>2400 × 1340 · 126 KB | Frau meldet per Smartphone einen Schaden, dahinter gelber Ferrari mit Seitenschaden | **1×** B19 | KI-bearbeitet | 22.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 9; ⚠️ im Meeting 25.09.2026 „KI-generiert“ (19:59), es gilt die spätere Angabe. Vorher: laut Commit 0d25f7b „echtes Kundenfoto“ (22.07.2026) |  |
| <img src="../../public/assets/kacheln/versicherung-schadenabwicklung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/versicherung-schadenabwicklung-leipzig-carcare.webp`<br>1200 × 896 · 112 KB | Mitarbeiter mit Tablet kniet hinter einem silbernen Porsche Taycan mit Heckschaden | **1×** B20 🟠 | KI-bearbeitet | 16.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 10. Vorher: nicht dokumentiert (16.07.2026) | 5.12 echte Schadenaufnahme (André fotografiert) · Seit 21.09.2026 an B20 (Schadenaufnahme) auf Wunsch des Users; B10 und seine übrigen Stellen zeigen das neue Unfallfoto |
| <img src="../../public/assets/kacheln/kalkulation-leipzig-carcare.webp" width="96" alt=""> | `kacheln/kalkulation-leipzig-carcare.webp`<br>2400 × 1357 · 141 KB | Kundin unterschreibt am Tresen, Berater mit Tablet, gelber Ferrari im Hintergrund | **1×** B21 | KI-bearbeitet | 22.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 11. Vorher: nicht dokumentiert (22.07.2026) |  |
| <img src="../../public/assets/kacheln/versicherungsabwicklung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/versicherungsabwicklung-leipzig-carcare.webp`<br>2400 × 1357 · 120 KB | Mitarbeiterin telefoniert am Schreibtisch mit Tablet, gelber Ferrari im Hintergrund | **1×** B22 | KI-bearbeitet | 22.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 12. Vorher: nicht dokumentiert (22.07.2026) |  |
| <img src="../../public/assets/kacheln/ersatzwagen-leipzig-carcare.webp" width="96" alt=""> | `kacheln/ersatzwagen-leipzig-carcare.webp`<br>2000 × 1500 · 375 KB | Unsere Mietwagenflotte: Reihe weißer VW Polo mit Beschriftung des CarCare Center vor der Halle (4:3 aus Hochformat) | **1×** B23 ✅ | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „ersatzwagen-leipzig-carcare.webp.jpeg“, aufgenommen 11.06.2026); laut User weder KI-generiert noch -bearbeitet |  |
| <img src="../../public/assets/kacheln/kundenempfang-schluesseluebergabe-leipzig-carcare.webp" width="96" alt=""> | `kacheln/kundenempfang-schluesseluebergabe-leipzig-carcare.webp`<br>1344 × 752 · 67 KB | Kunde übergibt am Empfangstresen mit CarCare-Center-Logo seinen Fahrzeugschlüssel an unsere Mitarbeiterin, dahinter das Büro, vorn links unscharf ein Fahrzeug | **2×** B24 ✅, B33 ✅ | KI-bearbeitet | 14.10.2026 | echtes Foto, mit KI bearbeitet („aufgewertet“ mit der Engine „Chat GPT Image 2.5 Sunburst“ über die Plattform Higgsfield; laut User nur sehr gering verändert), Motiv und Ursprungsdatei original, Zustimmungen aller Abgebildeten liegen vor: Angabe des Users 14.10.2026. Ersetzt privatkunden-leipzig-carcare.webp (archiviert) |  |
| <img src="../../public/assets/kacheln/versicherungen-und-agenturen-leipzig-carcare.webp" width="96" alt=""> | `kacheln/versicherungen-und-agenturen-leipzig-carcare.webp`<br>2400 × 1357 · 361 KB | Große Werkhalle mit vielen Fahrzeugen, zwei Mitarbeitende mit Tablet in der Mitte | **1×** B25 | KI-bearbeitet | 22.07.2026 | echtes Foto, mit KI bearbeitet („KI-aufgewertet“) laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 14. Vorher: laut Commit acfcd0c „echte Fotos“ (22.07.2026) |  |
| <img src="../../public/assets/kacheln/autohaus-partner-fahrzeugtransport-leipzig-carcare.webp" width="96" alt=""> | `kacheln/autohaus-partner-fahrzeugtransport-leipzig-carcare.webp`<br>1344 × 752 · 103 KB | Unser Fahrzeugtransporter „L CC 300“ mit Anhänger bringt zwei weiße Sportwagen, Fahrer im Führerhaus, im Hintergrund unser Betriebsgebäude mit Fassadenschildern | **1×** B26 ✅ | KI-bearbeitet | 14.10.2026 | echte Aufnahme, mit KI gering aufgewertet („KI-bearbeitet“): Angabe des Users auf Nachfrage 14.10.2026; Quelle hf_20261013_234333_….png (Higgsfield), KI-System laut User (14.10.): ChatGPT Image 2.5. Ersetzt das echte Anhängerfoto vom 03.10.2026 (archiviert) |  |
| <img src="../../public/assets/kacheln/innenaufbereitung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/innenaufbereitung-leipzig-carcare.webp`<br>2000 × 1500 · 416 KB | Mitarbeiter reinigt mit Pinsel die Mittelkonsole eines Porsche Taycan (Pepita-Sitze) | **8×** B27 ✅, B45 ✅, B67 ✅, B127, B157, B168, B172, B191 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „innenaufbereitung-leipzig-carcare.webp.jpeg“, aufgenommen 19.08.2026); laut User weder KI-generiert noch -bearbeitet |  |
| <img src="../../public/assets/kacheln/lackaufbereitung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/lackaufbereitung-leipzig-carcare.webp`<br>2000 × 1500 · 301 KB | Mitarbeiterin poliert mit der Poliermaschine den Kotflügel eines dunkelblauen SUV, Radlauf abgeklebt | **12×** B28 ✅, B47 🟢, B66 ✅, B128, B158, B169, B176, B180, B192, B199, B207, B214 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „Lackaufbereitung-leipzig-carcare.webp.jpeg“, aufgenommen 16.07.2026); laut User weder KI-generiert noch -bearbeitet | 5.36: B46 (Außen) bekommt die Ferrari-Wäsche, B47 (Lack) behält dieses Foto; B28 und B66 prüfen |
| <img src="../../public/assets/kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp`<br>2000 × 1500 · 407 KB | Außenspiegel und Fahrertür eines dunkelgrauen Porsche in Nahaufnahme, frisch aufbereitet | **6×** B29 ✅, B159, B170, B178, B183, B187 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „leasingrueckgabe-aufbereitung-leipzig-carcare.webp.jpeg“, aufgenommen 18.08.2026); laut User weder KI-generiert noch -bearbeitet |  |
| <img src="../../public/assets/kacheln/terminanfrage-buero-laptop-leipzig-carcare.webp" width="96" alt=""> | `kacheln/terminanfrage-buero-laptop-leipzig-carcare.webp`<br>825 × 469 · 42 KB | Ausschnitt des Serviceberater-Bürofotos: Laptop mit unserer Website („We Care. We Repair.“) oben im Bild, Hände an der Tastatur, rechts Haare der Mitarbeiterin | **1×** B32 ✅ | echt | 14.10.2026 | echtes Foto aus dem Betrieb, vom User am 05.10.2026 als Chat-Anhang geliefert (Original abgelegt als „serviceberatung-laptop-carcare-leipzig.jpeg“, ohne Aufnahmedatum im EXIF); eingebaut 05.10.2026 für die Karte Serviceberater, nur 4:3-Ausschnitt aus dem Hochformat (npm run fotos); Ausschnitt nur für Ablauf Schritt 02 (B32), 14.10.2026 |  |
| <img src="../../public/assets/kacheln/aufbereitung-aktiv-leipzig-carcare.webp" width="96" alt=""> | `kacheln/aufbereitung-aktiv-leipzig-carcare.webp`<br>2000 × 1500 · 270 KB | Mitarbeiter reinigt kniend die Scheibe der geöffneten Fahrertür eines kupferfarbenen Porsche Macan (4:3 aus Hochformat) | **2×** B34 ✅, B202 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „Aufbereitung-aktiv-leipzig-carcare.webp.jpeg“, aufgenommen 25.07.2026); laut User weder KI-generiert noch -bearbeitet |  |
| <img src="../../public/assets/kacheln/fahrzeugrueckgabe-kundenannahme-leipzig-carcare.webp" width="96" alt=""> | `kacheln/fahrzeugrueckgabe-kundenannahme-leipzig-carcare.webp`<br>1344 × 752 · 72 KB | Unsere Mitarbeiterin übergibt einem Kunden vor der Kundenannahme den Fahrzeugschlüssel, daneben ein weißer Mietwagen mit CarCare-Center-Beschriftung | **1×** B35 ✅ | KI-bearbeitet | 14.10.2026 | echtes Foto, Lichtverhältnisse mit KI bearbeitet („KI-bearbeitet“): Angabe des Users 14.10.2026; Quelle hf_20261013_222814_….png (Higgsfield), KI-System nicht genannt; dieselben Personen wie beim Kundenempfang |  |
| <img src="../../public/assets/kacheln/unfallinstandsetzung-hintergrund-leipzig-carcare.webp" width="96" alt=""> | `kacheln/unfallinstandsetzung-hintergrund-leipzig-carcare.webp`<br>2000 × 1250 · 237 KB | Ausschnitt des Unfallfotos für den Seitenhintergrund: Schweißer mit Helm an der Dachsäule, rechts der Mitte (16:10) | **1×** B36 ✅ | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „Unfallinstandsetzung-leipzig-carcare.webp.jpeg“, aufgenommen 04.09.2026); laut User weder KI-generiert noch -bearbeitet; Kennzeichen eines SUV im Hintergrund weichgezeichnet |  |
| <img src="../../public/assets/kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp" width="96" alt=""> | `kacheln/aussenaufbereitung-fahrzeugwaesche-leipzig-carcare.webp`<br>1200 × 750 · 150 KB | Zwei Mitarbeiter bei der Außenwäsche eines gelben Ferrari in der Waschhalle, einer mit dem Hochdruckreiniger, einer kniend an der Front; dahinter ein gelber Opel im offenen Hallentor | **2×** B46 ✅, B166 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026 („natürlich ein echtes Bild“); Original Gesichtet/Fotos 3/image00051.jpeg, iPhone 17 Pro, 16.07.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/innenaufbereitung-fussraum-leipzig-carcare.webp" width="96" alt=""> | `galerie/innenaufbereitung-fussraum-leipzig-carcare.webp`<br>900 × 1200 · 101 KB | Frisch gereinigter Fahrerfußraum eines türkisfarbenen Porsche: Velours-Fußmatte mit Wappen, links der Ledersitz, oben das Armaturenbrett | **1×** B48 ✅ | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „CarCare Innenaufbereitung Exklusiv mit Leder/image00002.jpeg“, iPhone 17 Pro, 08.10.2026, ohne Bearbeitungssoftware; Ausschnitt ohne den Aufkleber mit Fahrgestellnummer |  |
| <img src="../../public/assets/galerie/aussenreinigung-sportwagen-leipzig-carcare.webp" width="96" alt=""> | `galerie/aussenreinigung-sportwagen-leipzig-carcare.webp`<br>900 × 1200 · 104 KB | Frisch gereinigter hellblauer Porsche Taycan Turbo GT (Weissach) in der Halle, Heck und Hinterrad im Dreiviertelprofil, Fahrertür offen; Kennzeichen des schwarzen SUV im Hintergrund weichgezeichnet | **2×** B49 ✅, B211 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/Weissach Porsche Total Image.jpeg“, iPhone 17 Pro, 20.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/lackpolitur-poliermaschine-leipzig-carcare.webp" width="96" alt=""> | `galerie/lackpolitur-poliermaschine-leipzig-carcare.webp`<br>900 × 1200 · 51 KB | Rote Rotationspoliermaschine mit Lammfellpad in Bewegung auf dunklem Lack, Hand am Gerät, Polierspuren im Licht | **3×** B50 ✅, B181, B203 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/dynamischen Polieren- nahaufnahme.jpeg“, iPhone 17 Pro, 20.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/cockpit-detailpinsel-leipzig-carcare.webp" width="96" alt=""> | `galerie/cockpit-detailpinsel-leipzig-carcare.webp`<br>900 × 1200 · 110 KB | Behandschuhte Hand reinigt mit Detailpinsel die Mittelkonsole am Wählhebel eines Porsche 911 (türkis), oben Tastenleiste und Lüftung | **2×** B51 ✅, B174 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „CarCare Innenaufbereitung und Keramikversiegelung/image00007.jpeg“, iPhone 17 Pro, 08.10.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/versiegelung-cabriodach-leipzig-carcare.webp" width="96" alt=""> | `galerie/versiegelung-cabriodach-leipzig-carcare.webp`<br>900 × 1200 · 72 KB | Hand sprüht Cabriodach-Versiegelung aus der Dose auf das schwarze Stoffverdeck, Sprühnebel sichtbar, Karosserie mit Folie abgedeckt | **1×** B52 ✅ | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/Cabriodachversiegelung.jpeg“, iPhone 17 Pro, 20.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/felgenreinigung-buerste-leipzig-carcare.webp" width="96" alt=""> | `galerie/felgenreinigung-buerste-leipzig-carcare.webp`<br>900 × 1200 · 197 KB | Mitarbeiter reinigt mit Felgenbürste die eingeschäumten Speichen am Vorderrad eines gelben Ferrari | **2×** B53 ✅, B188 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/Felgenreinigung.jpeg“, iPhone 17 Pro, 16.07.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/lederpflege-sportsitz-leipzig-carcare.webp" width="96" alt=""> | `galerie/lederpflege-sportsitz-leipzig-carcare.webp`<br>900 × 1200 · 180 KB | Mitarbeiter trägt mit blauem Handschuh und Tuch Lederpflege auf die Lehne eines schwarzen Porsche-Sportsitzes auf, in der Hand die Flasche Lederpflege | **2×** B54 ✅, B175 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026 („Alle Fotos … sind echt“); Original „CarCare Innenaufbereitung Exklusiv mit Leder/image00006.jpeg“, iPhone 17 Pro, 08.10.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/motorraumpflege-leipzig-carcare.webp" width="96" alt=""> | `galerie/motorraumpflege-leipzig-carcare.webp`<br>900 × 1200 · 129 KB | Mitarbeiter wischt im geöffneten Motorraum eines kupferfarbenen Porsche die Abdeckung mit gelbem Mikrofasertuch | **1×** B55 ✅ | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/Motorreinigung - Porsche.jpeg“, iPhone 17 Pro, 19.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/keramikversiegelung-auftragen-leipzig-carcare.webp" width="96" alt=""> | `galerie/keramikversiegelung-auftragen-leipzig-carcare.webp`<br>900 × 1200 · 96 KB | Behandschuhte Hand mit Keramik-Applikator auf türkisfarbenem Lack, dahinter die Flasche Keramikversiegelung auf einem blauen Mikrofasertuch | **2×** B56 ✅, B167 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „CarCare Innenaufbereitung und Keramikversiegelung/image00003.jpeg“, iPhone 17 Pro, 08.10.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/politur-finish-lackglanz-leipzig-carcare.webp" width="96" alt=""> | `galerie/politur-finish-lackglanz-leipzig-carcare.webp`<br>900 × 1200 · 110 KB | Polierte Fronthaube und Kotflügel eines kupferfarbenen Porsche Taycan mit klaren Spiegelungen der Hallenbeleuchtung, rechts der Scheinwerfer | **3×** B57 ✅, B155, B210 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/Nahaufnahme - Porscheaufbereitung - Front.jpeg“, iPhone 17 Pro, 19.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/galerie/endkontrolle-lackpruefung-leipzig-carcare.webp" width="96" alt=""> | `galerie/endkontrolle-lackpruefung-leipzig-carcare.webp`<br>900 × 1200 · 88 KB | Mitarbeiter im CarCare-Shirt prüft den Lack einer dunkelgrauen Porsche-Tür aus nächster Nähe, Spiegelbild im Lack, unten Rad und Pinsel in der Hand (Ausschnitt desselben Fotos wie karriere-aufbereiter-…) | **3×** B58 ✅, B182, B196 | echt | 14.10.2026 | echt: Angabe des Users 14.10.2026; Original „Neue Fotos Schleife September/karriere-aufbereiter-leipzig-carcare.webp.jpeg“, iPhone 17 Pro, 20.08.2026, ohne Bearbeitungssoftware |  |
| <img src="../../public/assets/kacheln/smart-repair-hintergrund-leipzig-carcare.webp" width="96" alt=""> | `kacheln/smart-repair-hintergrund-leipzig-carcare.webp`<br>1512 × 945 · 61 KB | Lackierpistole und Hand des Lackierers vor einem abgeklebten Stoßfänger (Ausschnitt für den Seitenhintergrund, quer 16:10) | **1×** B68 ✅ | echt | 03.10.2026 | echtes Foto, Ausschnitt aus demselben Original wie das Smart-Repair-Motiv (03.10.2026) |  |
| <img src="../../public/assets/carcare-autolackierung-hintergrund-standbild.webp" width="96" alt=""> | `carcare-autolackierung-hintergrund-standbild.webp`<br>1080 × 674 · 38 KB | Standbild des Lackier-Hintergrundvideos bei 6,5 s: Lackierpistole und Handschuh vor der Motorhaube, Lackierer links, Kabinengitter unten (quer 16:10) | **1×** B69 ✅ | echt | 29.09.2026 | Standbild aus dem Lackiervideo (Lieferung „Neue Fotos Schleife September“, Original „Video - Lackieren.mov“); Querschnitt für 6.12, eingebaut 28.09.2026 |  |
| <img src="../../public/assets/kacheln/kundenempfang-schluesseluebergabe-hintergrund-leipzig-carcare.webp" width="96" alt=""> | `kacheln/kundenempfang-schluesseluebergabe-hintergrund-leipzig-carcare.webp`<br>1075 × 672 · 54 KB | Ausschnitt desselben Empfangsfotos für den Seitenhintergrund von /privatkunden: Kunde im Profil reicht den Fahrzeugschlüssel über den Tresen mit unserem Logo | **1×** B75 ✅ | KI-bearbeitet | 14.10.2026 | echtes Foto, mit KI bearbeitet („aufgewertet“ mit der Engine „Chat GPT Image 2.5 Sunburst“ über die Plattform Higgsfield; laut User nur sehr gering verändert), Motiv und Ursprungsdatei original, Zustimmungen aller Abgebildeten liegen vor: Angabe des Users 14.10.2026; nur zugeschnitten (scripts/lib/fotos-liste.mjs) |  |
| <img src="../../public/assets/kacheln/autohaeuser-und-fuhrparks-leipzig-carcare.webp" width="96" alt=""> | `kacheln/autohaeuser-und-fuhrparks-leipzig-carcare.webp`<br>2000 × 1500 · 382 KB | Grüner Porsche Cayenne auf unserem Autotransporter vor der Werkstatthalle | **2×** B84 🟢, B138 | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „autohaueser-und- fuhrparks-leipzig-carcare.webp.jpeg“, aufgenommen 27.07.2026); laut User weder KI-generiert noch -bearbeitet; Kennzeichen eines Cabrios im Hintergrund weichgezeichnet |  |
| <img src="../../public/assets/carcare-ueber-uns-hero-standbild.webp" width="96" alt=""> | `carcare-ueber-uns-hero-standbild.webp`<br>1920 × 1080 · 138 KB | Weite Werkhalle mit vielen Fahrzeugen (Standbild bei 31,1 s) | **1×** B93 | echt | 07.09.2026 | Standbild aus dem Betriebsvideo des Kunden (Lieferung 07.09.2026) |  |
| <img src="../../public/assets/carcare-ueber-uns-hero-standbild.webp" width="96" alt=""> | `carcare-ueber-uns-hero.mp4`<br>2173 KB | Video: Schwenk durch die Werkstatt (Ausschnitt 9,0–21,2 s) | **1×** B94 | echt | 07.09.2026 | Betriebsvideo des Kunden (Lieferung 07.09.2026) |  |
| <img src="../../public/assets/carcare-betriebsrundgang-standbild.webp" width="96" alt=""> | `carcare-betriebsrundgang-standbild.webp`<br>1920 × 1080 · 113 KB | Werkhalle von oben: weißer VW Golf, mintfarbener Porsche Taycan, Audi mit offener Haube | **2×** B101, B125 | echt | 22.09.2026 | Standbild aus dem Betriebsvideo des Kunden (Lieferung 07.09.2026); aus der entschärften Fassung (21.09.2026) |  |
| <img src="../../public/assets/carcare-betriebsrundgang-standbild.webp" width="96" alt=""> | `carcare-betriebsrundgang.mp4`<br>3457 KB | Video: Rundgang vom Waschplatz bis zur Lackierkabine (Ausschnitt 21,5–52,2 s) | **1×** B102 | echt | 22.09.2026 | Betriebsvideo des Kunden (Lieferung 07.09.2026); seit 21.09.2026 ein Kennzeichen weichgezeichnet (R16), Einwilligung der Mitarbeitenden liegt laut User vor | 4.14 vollständiges Drohnenvideo, Schwenk durch die Karosserieabteilung fehlt |
| <img src="../../public/assets/kacheln/karriere-aufbereiter-leipzig-carcare.webp" width="96" alt=""> | `kacheln/karriere-aufbereiter-leipzig-carcare.webp`<br>2000 × 1500 · 204 KB | Kfz-Aufbereiter im Firmenshirt wischt den Türrahmen eines dunkelgrauen Porsche Taycan | **1×** B103 ✅ | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „karriere-aufbereiter-leipzig-carcare.webp.jpeg“, aufgenommen 20.08.2026); laut User weder KI-generiert noch -bearbeitet; zeigt einen Mitarbeiter, Einwilligung liegt laut User vollständig vor |  |
| <img src="../../public/assets/kacheln/lackierkabine-leipzig-carcare.webp" width="96" alt=""> | `kacheln/lackierkabine-leipzig-carcare.webp`<br>1400 × 1045 · 160 KB | Lackierer mit Atemschutz lackiert in der Kabine ein mit Folie abgedecktes Fahrzeug | **6×** B104 🟢, B107 🟠, B162, B198, B205, B209 | echt | 16.07.2026 | echt laut Herkunftsbogen 03.10.2026, Angabe des Users („final“), Nr. 16; deckt sich mit dem Meeting 25.09.2026 (48:51). Vorher: nicht dokumentiert (16.07.2026); bis 21.09.2026 als autolackierung-leipzig-carcare.webp, Motiv unverändert | 5.27: B107 bekommt ein Foto einer jungen Lackiererin; B104 bleibt |
| <img src="../../public/assets/kacheln/karriere-fahrzeugbau-leipzig-carcare.webp" width="96" alt=""> | `kacheln/karriere-fahrzeugbau-leipzig-carcare.webp`<br>2000 × 1500 · 146 KB | Karosseriebauer mit Schutzbrille an der Punktschweißzange am Dachrahmen eines Unfallfahrzeugs | **2×** B105 ✅, B108 ✅ | echt | 22.09.2026 | echtes Foto aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „karriere-fahrzeugbau-leipzig-carcare.webp.jpeg“, aufgenommen 04.09.2026); laut User weder KI-generiert noch -bearbeitet; zeigt einen Mitarbeiter, Einwilligung liegt laut User vollständig vor |  |
| <img src="../../public/assets/kacheln/karriere-serviceberater-leipzig-carcare.webp" width="96" alt=""> | `kacheln/karriere-serviceberater-leipzig-carcare.webp`<br>1086 × 815 · 76 KB | Mitarbeiterin von hinten am Laptop in unserem Büro, auf dem Bildschirm unsere Startseite mit „We Care. We Repair.“ | **1×** B106 ✅ | echt | 05.10.2026 | echtes Foto aus dem Betrieb, vom User am 05.10.2026 als Chat-Anhang geliefert (Original abgelegt als „serviceberatung-laptop-carcare-leipzig.jpeg“, ohne Aufnahmedatum im EXIF); eingebaut 05.10.2026 für die Karte Serviceberater, nur 4:3-Ausschnitt aus dem Hochformat (npm run fotos) |  |
| <img src="../../public/assets/carcare-arbeitsplatz-standbild.webp" width="96" alt=""> | `carcare-arbeitsplatz-standbild.webp`<br>1920 × 1080 · 120 KB | Zwei Mitarbeiter an einem grauen Mercedes mit offener Tür (Standbild bei 71,1 s) | **1×** B110 | echt | 22.09.2026 | Standbild aus dem Betriebsvideo des Kunden (Lieferung 07.09.2026); aus der entschärften Fassung (Kennzeichen weichgezeichnet, 21.09.2026) |  |
| <img src="../../public/assets/carcare-arbeitsplatz-standbild.webp" width="96" alt=""> | `carcare-arbeitsplatz.mp4`<br>3414 KB | Video: von der Lackierkabine bis zum Reifenraum (Ausschnitt 46,3–75,9 s) | **1×** B111 | echt | 22.09.2026 | Betriebsvideo des Kunden (Lieferung 07.09.2026); seit 21.09.2026 vier Kennzeichen weichgezeichnet (R16, npm run video), Einwilligung der Mitarbeitenden liegt laut User vor |  |
| <img src="../../public/assets/carcare-autolackierung-standbild.webp" width="96" alt=""> | `carcare-autolackierung.mp4`<br>917 KB | Video: Lackierer lackiert in der Kabine eine Motorhaube (Ausschnitt 2,0–15,0 s, quadratisch, 720 × 720) | **7×** B112 ✅, B147, B148, B149, B150, B151, B152 | echt | 22.09.2026 | Video aus dem Betrieb (Lieferung „Neue Fotos Schleife September“, eingebaut 21.09.2026; Original „Video - Lackieren.mov“, aufgenommen 19.08.2026); laut User echt |  |
| <img src="../../public/assets/carcare-bereich-karosserie-standbild.webp" width="96" alt=""> | `carcare-bereich-karosserie-standbild.webp`<br>1880 × 1058 · 84 KB | Standbild bei 7,5 s: Werkhalle mit Hebebühne, Auffahrrampen und Techniker am Motorraum | **2×** B113 ✅, B116 ✅ | echt | 24.09.2026 | Standbild aus dem Bereichsvideo Karosserie und Mechanik (Lieferung 07.09.2026, eingebaut 23.09.2026); aus der entschärften Fassung |  |
| <img src="../../public/assets/carcare-bereich-lack-standbild.webp" width="96" alt=""> | `carcare-bereich-lack-standbild.webp`<br>1920 × 1080 · 95 KB | Standbild bei 10,8 s: geöffnete Lackierkabine, abgeklebtes Fahrzeug, Lackierer in Schutzkleidung | **2×** B114 ✅, B117 ✅ | echt | 24.09.2026 | Standbild aus dem Bereichsvideo Lackierbereich (Lieferung 07.09.2026, eingebaut 23.09.2026) |  |
| <img src="../../public/assets/carcare-bereich-aufbereitung-standbild.webp" width="96" alt=""> | `carcare-bereich-aufbereitung-standbild.webp`<br>1920 × 1080 · 156 KB | Standbild bei 4,5 s: zwei Mitarbeiter polieren einen schwarzen Porsche Taycan, weißer Audi dahinter | **2×** B115 ✅, B118 ✅ | echt | 24.09.2026 | Standbild aus dem Bereichsvideo Aufbereitungsbereich (Lieferung 07.09.2026, eingebaut 23.09.2026) |  |
| <img src="../../public/assets/carcare-bereich-karosserie-standbild.webp" width="96" alt=""> | `carcare-bereich-karosserie.mp4`<br>580 KB | Video: Fahrzeug auf der Hebebühne, Techniker am geöffneten Motorraum (ganze Einstellung, 10,1 s) | **2×** B119, B122 | echt | 24.09.2026 | Drohnenclip „CarCare 2 Hebebühne.mov" aus der Lieferung 07.09.2026, vom User am 23.09.2026 dem Karosserie- und Mechanikbereich zugeordnet (R18); zwei Kundenkennzeichen weichgezeichnet (npm run video), schwarze Ränder der Bildstabilisierung weggeschnitten |  |
| <img src="../../public/assets/carcare-bereich-lack-standbild.webp" width="96" alt=""> | `carcare-bereich-lack.mp4`<br>745 KB | Video: Lackierkabine mit abgeklebtem Fahrzeug, Lackierer bei der Arbeit (Ausschnitt 1,6–11,9 s) | **2×** B120, B123 | echt | 24.09.2026 | Drohnenclip „CarCare Lackieren.mov" aus der Lieferung 07.09.2026, vom User am 23.09.2026 dem Lackierbereich zugeordnet (R18); kein Kennzeichen im Bild, Fahrzeug vollständig abgeklebt |  |
| <img src="../../public/assets/carcare-bereich-aufbereitung-standbild.webp" width="96" alt=""> | `carcare-bereich-aufbereitung.mp4`<br>1615 KB | Video: Politur und Innenreinigung in der Aufbereitungshalle (Ausschnitt 0,8–16,8 s von 25,4 s) | **2×** B121, B124 | echt | 24.09.2026 | Drohnenclip „CarCare 1 Polieren .mov" aus der Lieferung 07.09.2026, vom User am 23.09.2026 dem Aufbereitungsbereich zugeordnet (R18); kein Kennzeichen im Bild, Einwilligung der Mitarbeitenden liegt laut User vor |  |
| <img src="../../public/assets/kacheln/alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp" width="96" alt=""> | `kacheln/alcantara-lenkrad-vorher-nachher-leipzig-carcare.webp`<br>2000 × 1245 · 276 KB | Vorher/Nachher desselben Alcantara-Lenkrads am Übergang zur Speiche (Carbonblende, Schalter): links verdichteter, speckig glänzender Flor, rechts gleichmäßig aufgerichteter Flor; zwei 4:5-Ausschnitte mit weißer Fuge, 2000 × 1245 | **2×** B139, B173 | echt | 29.09.2026 | zwei Fotos aus der Lieferung „Neue Fotos Schleife September“ (Originale „Alcantara Lenkrad Vorher.jpeg“, iPhone 16, 20.08.2026 14:55, und „Alacantara Lenkrad nachher.jpeg“, 20.08.2026 17:06), vom User am 28.09.2026 als Anhang für 6.2 ausgewählt; npm run fotos, nur zugeschnitten und nebeneinandergestellt (IPTC compositeCapture) | 6.2: Herkunft „echt“ vom User bestätigen lassen |
| <img src="../../public/assets/kacheln/alcantara-schaumreinigung-leipzig-carcare.webp" width="96" alt=""> | `kacheln/alcantara-schaumreinigung-leipzig-carcare.webp`<br>1200 × 1200 · 187 KB | Alcantara-Lenkrad mit Reinigungsschaum, eine Hand mit Bürste arbeitet den Schaum ein, die Mitte ist grün abgeklebt (1:1 aus Hochformat) | **1×** B140 | echt | 29.09.2026 | Foto aus der Lieferung „Neue Fotos Schleife September“ (Original „Alcantara Aufbereitung Waschen.jpeg“, iPhone 16, 20.08.2026 16:46), vom User am 28.09.2026 als Anhang für 6.2 ausgewählt; npm run fotos, nur zugeschnitten | 6.2: Herkunft „echt“ vom User bestätigen lassen |
| <img src="../../public/assets/carcare-autolackierung-hintergrund-standbild.webp" width="96" alt=""> | `carcare-autolackierung-hintergrund.mp4`<br>1303 KB | Video: Lackierer lackiert in der Kabine eine Motorhaube (Ausschnitt 2,0–15,0 s, quer 16:10, 1080 × 675) — Seitenhintergrund der Lackierseite | **1×** B141 | echt | 29.09.2026 | Video aus dem Betrieb (Lieferung „Neue Fotos Schleife September“; Original „Video - Lackieren.mov“, aufgenommen 19.08.2026); laut User echt; npm run video, Schnitt lackierung-hintergrund (6.12) |  |
| <img src="../../public/assets/team/stimme-fahrzeuglackiererin-leipzig-carcare.webp" width="96" alt=""> | `team/stimme-fahrzeuglackiererin-leipzig-carcare.webp`<br>900 × 1200 · 74 KB | Fahrzeuglackiererin lächelt in die Kamera, in der Hand ein feiner Pinsel und eine kleine Dose; links das Rad eines dunklen Geländewagens, hinten Schlauchtrommeln und Werkbank | **1×** B142 ✅ | echt | 03.10.2026 | echtes Foto aus dem Betrieb (WeTransfer-Lieferung vom 02.10.2026, Original „Josie-Lackiererin-Carcare-leipzig.jpeg“, laut EXIF iPhone-Aufnahme vom 02.10.2026 ohne Bearbeitungssoftware), eingebaut 03.10.2026; laut User echte Mitarbeitende mit Einverständnis zur Nutzung der Bilder; nur Zuschnitt (npm run fotos) |  |
| <img src="../../public/assets/team/stimme-serviceberater-leipzig-carcare.webp" width="96" alt=""> | `team/stimme-serviceberater-leipzig-carcare.webp`<br>900 × 1200 · 38 KB | Serviceberater im Firmenshirt am Schreibtisch im Büro, Hände auf der Tastatur | **1×** B143 ✅ | echt | 03.10.2026 | echtes Foto aus dem Betrieb (WeTransfer-Lieferung vom 02.10.2026, Original „Marko-Serviceberater-Carcare-leipzig.jpeg“, laut EXIF iPhone-Aufnahme vom 02.10.2026 ohne Bearbeitungssoftware), eingebaut 03.10.2026; laut User echte Mitarbeitende mit Einverständnis zur Nutzung der Bilder; nur Zuschnitt (npm run fotos); Zettel auf dem Schreibtisch und Auftragsblätter am Klemmbrett weichgezeichnet |  |
| <img src="../../public/assets/team/stimme-fahrzeuglackierer-leipzig-carcare.webp" width="96" alt=""> | `team/stimme-fahrzeuglackierer-leipzig-carcare.webp`<br>900 × 1200 · 75 KB | Fahrzeuglackierer im Firmenshirt beugt sich lächelnd neben ein für die Lackierung mit Folie abgedecktes Fahrzeug | **1×** B144 ✅ | echt | 03.10.2026 | echtes Foto aus dem Betrieb (WeTransfer-Lieferung vom 02.10.2026, Original „Michal-Lackierer-Carcare-leipzig.jpeg“, laut EXIF iPhone-Aufnahme vom 02.10.2026 ohne Bearbeitungssoftware), eingebaut 03.10.2026; laut User echte Mitarbeitende mit Einverständnis zur Nutzung der Bilder; nur Zuschnitt (npm run fotos) |  |
| <img src="../../public/assets/team/stimme-kfz-aufbereiter-leipzig-carcare.webp" width="96" alt=""> | `team/stimme-kfz-aufbereiter-leipzig-carcare.webp`<br>900 × 1200 · 73 KB | Kfz-Aufbereiter im Firmenshirt in der Halle, hinter ihm Fahrzeuge mit geöffneten Türen | **1×** B145 ✅ | echt | 03.10.2026 | echtes Foto aus dem Betrieb (WeTransfer-Lieferung vom 02.10.2026, Original „Eshan-Aufbereiter-carcare-leipzig.jpeg“, laut EXIF iPhone-Aufnahme vom 02.10.2026 ohne Bearbeitungssoftware), eingebaut 03.10.2026; laut User echte Mitarbeitende mit Einverständnis zur Nutzung der Bilder; nur Zuschnitt (npm run fotos) |  |
| <img src="../../public/assets/team/stimme-karosserie-fahrzeugbaumechaniker-leipzig-carcare.webp" width="96" alt=""> | `team/stimme-karosserie-fahrzeugbaumechaniker-leipzig-carcare.webp`<br>900 × 1200 · 92 KB | Karosserie- und Fahrzeugbaumechaniker mit langem Bart im Firmenshirt in der Werkstatthalle, neben ihm eine geöffnete Motorhaube, hinten ein roter Kleinwagen auf der Bühne | **1×** B146 ✅ | echt | 03.10.2026 | echtes Foto aus dem Betrieb (WeTransfer-Lieferung vom 02.10.2026, Original „Karol-Karosseriebauer-carcare-leipzig.jpeg“, laut EXIF iPhone-Aufnahme vom 02.10.2026 ohne Bearbeitungssoftware), eingebaut 03.10.2026; laut User echte Mitarbeitende mit Einverständnis zur Nutzung der Bilder; nur Zuschnitt (npm run fotos) |  |
| <img src="../../public/assets/kacheln/karriere-buerokauffrau-leipzig-carcare.webp" width="96" alt=""> | `kacheln/karriere-buerokauffrau-leipzig-carcare.webp`<br>1448 × 1086 · 46 KB | Auszubildende zur Bürokauffrau am Schreibtisch mit Computer und Tastatur in unserem Büro, dahinter Zimmerpflanze und Wandbild | **1×** B153 ✅ | echt | 05.10.2026 | echtes Foto aus dem Betrieb, vom User am 05.10.2026 als Chat-Anhang geliefert (Original abgelegt als „buerokauffrau-ausbildung-carcare-leipzig.jpeg“, ohne Aufnahmedatum im EXIF); laut User eine echte Auszubildende zur Bürokauffrau; eingebaut 05.10.2026 für Backlog 6.16, ohne Zuschnitt (npm run fotos) |  |
| <img src="../../public/assets/kacheln/aufbereitung-aktiv-hintergrund-leipzig-carcare.webp" width="96" alt=""> | `kacheln/aufbereitung-aktiv-hintergrund-leipzig-carcare.webp`<br>2000 × 1250 · 167 KB | Ausschnitt desselben Fotos für den Seitenhintergrund der Gutscheinseite: Mitarbeiter reinigt kniend die Scheibe der geöffneten Fahrertür (16:10) | **1×** B154 | echt | 25.12.2026 | echtes Foto aus dem Betrieb, nur zugeschnitten (Original „Aufbereitung-aktiv-leipzig-carcare.webp.jpeg“, aufgenommen 25.07.2026, eingebaut 25.12.2026); laut User weder KI-generiert noch -bearbeitet |  |
| <img src="../../public/assets/teilen/wissen-uebersicht.jpg" width="96" alt=""> | `teilen/wissen-uebersicht.jpg`<br>1200 × 630 · 86 KB | Vorschaubild der Wissensübersicht beim Teilen (1200 × 630): Grauer Audi Q8 e-tron mit allen Türen und Heckklappe offen in der Halle | **1×** B164 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/leasingrueckgabe-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-was-ist-autoaufbereitung.jpg" width="96" alt=""> | `teilen/wissen-was-ist-autoaufbereitung.jpg`<br>1200 × 630 · 51 KB | Vorschaubild des Artikels „Was ist Autoaufbereitung?“ beim Teilen (1200 × 630): Poliermaschine an der abgeklebten Tür eines silbergrauen Fahrzeugs (Nahaufnahme) | **1×** B171 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/fahrzeugaufbereitung-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-innenaufbereitung.jpg" width="96" alt=""> | `teilen/wissen-innenaufbereitung.jpg`<br>1200 × 630 · 105 KB | Vorschaubild des Artikels „Innenaufbereitung“ beim Teilen (1200 × 630): Mitarbeiter reinigt mit Pinsel die Mittelkonsole eines Porsche Taycan (Pepita-Sitze) | **1×** B179 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/innenaufbereitung-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-lackaufbereitung.jpg" width="96" alt=""> | `teilen/wissen-lackaufbereitung.jpg`<br>1200 × 630 · 110 KB | Vorschaubild des Artikels „Lackaufbereitung“ beim Teilen (1200 × 630): Mitarbeiterin poliert mit der Poliermaschine den Kotflügel eines dunkelblauen SUV, Radlauf abgeklebt | **1×** B186 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/lackaufbereitung-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-leasingrueckgabe-vorbereiten.jpg" width="96" alt=""> | `teilen/wissen-leasingrueckgabe-vorbereiten.jpg`<br>1200 × 630 · 105 KB | Vorschaubild des Artikels „Leasingrückgabe vorbereiten“ beim Teilen (1200 × 630): Außenspiegel und Fahrertür eines dunkelgrauen Porsche in Nahaufnahme, frisch aufbereitet | **1×** B193 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/leasingrueckgabe-aufbereitung-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-dellen-ohne-lackieren-entfernen.jpg" width="96" alt=""> | `teilen/wissen-dellen-ohne-lackieren-entfernen.jpg`<br>1200 × 630 · 50 KB | Vorschaubild des Artikels „Dellen ohne Lackieren entfernen“ beim Teilen (1200 × 630): Ausbeultechniker zieht unter dem Leuchtschirm mit Gleithammer und Klebepad eine Delle an der Dachsäule eines dunklen Fahrzeugs heraus (4:3 aus Hochformat) | **1×** B200 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/hagelschadenreparatur-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-spot-repair.jpg" width="96" alt=""> | `teilen/wissen-spot-repair.jpg`<br>1200 × 630 · 62 KB | Vorschaubild des Artikels „Was ist Spot-Repair?“ beim Teilen (1200 × 630): Lackierer mit Lackierpistole an einem abgeklebten Stoßfänger, Fahrzeug mit Folie und Papier abgedeckt (dasselbe Foto wie die Neu- und Reparaturlackierung, 4:3 aus Hochformat) | **1×** B208 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/smart-repair-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |
| <img src="../../public/assets/teilen/wissen-farbtongenauigkeit.jpg" width="96" alt=""> | `teilen/wissen-farbtongenauigkeit.jpg`<br>1200 × 630 · 88 KB | Vorschaubild des Artikels „Farbtongenauigkeit beim Lackieren“ beim Teilen (1200 × 630): Lackierer mit Atemschutz lackiert in der Kabine ein mit Folie abgedecktes Fahrzeug | **1×** B215 | echt | nicht committet, Datei geändert am 29.12.2026 | Ausschnitt aus kacheln/lackierkabine-leipzig-carcare.webp (npm run wissensbilder), Herkunft wie dort |  |

## Grafiken und Logos (keine Fotos)

| Datei | Wo | Datum der Anpassung |
|---|---|---|
| `carcare-center-apple-touch-icon.png`<br>180 × 180 · 8 KB | Favicon (Browser-Tab) (alle Seiten) | 20.09.2026 |
| `carcare-center-favicon-192.png`<br>192 × 192 · 16 KB | Favicon (Browser-Tab) (alle Seiten) | 20.09.2026 |
| `carcare-center-favicon-48.png`<br>48 × 48 · 3 KB | Favicon (Browser-Tab) (alle Seiten) | 20.09.2026 |
| `carcare-center-logo.webp`<br>842 × 596 · 73 KB | Logo-Plakette in Karten (Startseite, Karriere); „Was Kolleginnen und Kollegen über die Arbeit sagen“ (Karriere) | 03.06.2026 |
| `carcare-center-mark-animated.mp4`<br>32 KB | Kopfzeile (alle Seiten); Logo-Plakette in Karten (Startseite); Fußzeile (alle Seiten) | 05.10.2026 |
| `carcare-center-mark-standbild.webp`<br>160 × 160 · 4 KB | Kopfzeile (alle Seiten); Fußzeile (alle Seiten) | nicht committet, Datei geändert am 29.12.2026 |
| `carcare-center-mark.webp`<br>264 × 264 · 9 KB | Ladebildschirm beim ersten Aufruf der Startseite | 24.07.2026 |
| `carcare-center-wordmark-927.webp`<br>927 × 301 · 11 KB | Kopfzeile (alle Seiten) | nicht committet, Datei geändert am 29.12.2026 |
| `carcare-center-wordmark-dark.webp`<br>840 × 273 · 26 KB | Ladebildschirm beim ersten Aufruf der Startseite | 24.07.2026 |
| `carcare-center-wordmark-weiss.png`<br>2118 × 687 · 31 KB | Fußzeile (alle Seiten) | 23.07.2026 |
| `eu-emblem.svg`<br>3 KB | Fußzeile (alle Seiten) | 24.07.2026 |
| `partner/bvat.webp`<br>800 × 212 · 27 KB | „Von der Kalkulation bis zur …“ (Hagelschadenreparatur); „Woran sich die Arbeitsqualität festmachen lässt“ (Über uns) | 17.09.2026 |
| `partner/riparo.webp`<br>208 × 50 · 1 KB | „Der richtige Ansprechpartner für Ihr Fahrzeug“ › Karte „Versicherungen & Agenturen•“ (Startseite); „Für diese Unternehmen arbeiten wir bereits“ › Karte „Versicherer & Schadensteuerer“ (Geschäftskunden) | 17.09.2026 |

## Gegenprobe

- **Routen besucht:** 30 von 30 (Quelle `scripts/routes.mjs`), jede mit gerenderter h1.
- **Dateien unter `public/assets/`** (ohne Schriften): 107. Davon im Rundgang gesehen: 92, nur im Code: 4, unbenutzt: 3.
- 🟠 **Im Code, beim Rundgang nicht gesehen, bitte prüfen** (Interaktion, Tablet-Breite oder toter Code):
  - `kacheln/autolackierung-leipzig-carcare.webp` in `data/bildherkunft.ts`, `data/services.ts`
  - `kacheln/autolackierung-hintergrund-leipzig-carcare.webp` in `data/bildherkunft.ts`, `data/services.ts`
- **Bekannt und begründet** (`motive.json` → `bekannt`), deshalb nicht angezeigt:
  - `carcare-hero-workshop.webp` in `components/ExpandingCardAccordion.tsx`, `components/TargetGroupCards.tsx`, `pages/UeberUnsPage.tsx`: Ersatzbild: DEFAULT_CARD_BG in ExpandingCardAccordion und TargetGroupCards, Rückfall in UeberUnsPage. Greift nur, wenn einer Karte das Motiv fehlt, und ist deshalb derzeit nirgends sichtbar.
  - `kacheln/alcantara-lenkrad-vorher-leipzig-carcare.webp` in `data/bildherkunft.ts`, `data/wissen/bilder.ts`: Keine eigene Bildstelle: liegt durchscheinend hinter dem Vergleich „Speckig oder samtig“ (/wissen/innenaufbereitung) und lädt erst in Sichtweite. Wer B-Nummern tauscht, tauscht den Vergleich selbst; dieser Ausschnitt entsteht daraus mit npm run wissensbilder.
- **Unbenutzt** (weder angezeigt noch im Code, wird trotzdem mit ausgeliefert): `carcare-center-wordmark.png`, `kacheln/schadenaufnahme-leipzig-carcare.webp`, `kacheln/wissensdatenbank-leipzig-carcare.webp`
- **Entfallene Nummern:** B30 („Autoaufbereitung ist mehr als Reinigung. Es ist Werterhalt“ › Karte „Mehr über Aufbereitung erfahren“, seit 27.09.2026); B109 („Vier Gewerke unter einem Dach“ › „Ausbildung im Betrieb“ › Karte „Industriekaufmann/-frau•“, seit 14.10.2026)

## Was diese Liste nicht sieht

- Bilder, die erst nach einem Klick erscheinen (Dialoge), und Motive nur für Tablet-Breiten. Beide fängt die Gegenprobe oben ab, sofern der Pfad im Code steht.
- Sektionshintergründe, die das Bild der aktiven Karte spiegeln: keine eigene Stelle, Hinweis steht unter der jeweiligen Seite.
- Ob der Tag stimmt. Die Spalte zeigt, was `data/bildherkunft.ts` festlegt; einem Bild sieht man seine Herkunft nicht an. Eingetragen wird nur mit Beleg (Kunde, eigene Bildproduktion), nie nach Augenschein.
