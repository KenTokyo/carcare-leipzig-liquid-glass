# Gutschein dauerhaft auf der Website (eigene Seite, Menü, Fußzeile, Preiskarten)

> **Auftrag (User, 2026-12-25):** Die Weihnachtsaktion ist raus, der Gutschein bleibt ganzjährig bestellbar. „Weil einfach nur einen Button oben rechts zu haben, glaube ich reicht nicht aus.“ Vorschlag vom selben Tag, Punkte 1 bis 3 freigegeben („Wir machen nicht das Optionale, sonst lass es bitte pushen und auf main packen“).
>
> 1. eigene Gutscheinseite: Pakete und Wunschbetrag, Ablauf, Anlässe, häufige Fragen, Formular
> 2. feste Wege dorthin: Menü „Leistungen“ und Fußzeile
> 3. „Auch als Gutschein“ unter den Paketpreisen, öffnet das Formular mit dem passenden Paket
>
> **Nicht:** Zeile auf der Startseite (abgelehnt), Pop-up, Saison- oder Aktionswortlaut.

## Entscheidungen

| Frage | Gewählt | Verworfen |
|---|---|---|
| Adresse | `/gutschein-fahrzeugaufbereitung-leipzig` (Muster der Leistungsseiten) | `/gutschein` (ohne Suchbegriff) |
| Formular auf der Seite | dasselbe `GutscheinFormular` im Seitenfluss; auf dieser Seite führt **jeder** Gutschein-Knopf dorthin statt ins Fenster | Formular und Fenster nebeneinander (doppelte Feld-IDs, zwei getrennte Eingabestände) |
| Menü | eigene Gruppe „Verschenken“ in der Fußzeile des Menüs „Leistungen“, sofort sichtbar | dritte Ebene unter „Fahrzeugaufbereitung“ (erst nach Überfahren der Karte sichtbar); Eintrag in `data/services.ts` (der Gutschein ist keine Leistung, er bekäme eine Kachel, eine Plakette und einen Platz im Terminformular) |
| Fahrzeuggröße | Pflichtfrage bei Paketen, mit „Noch offen“ | freiwillige Angabe (dann fehlt sie dem Betrieb beim Schreiben der Rechnung) |
| Aufpreise | eine Quelle `data/fahrzeugklassen.ts` für Formular, Mail und den Satz unter den Preisen | Prozentsätze ein zweites Mal im Formular |
| Hintergrundfoto | `aufbereitung-aktiv-…` (echte Aufnahme, bisher nur auf der Startseite im Ablauf) | neues oder erzeugtes Bild |

**Bewusst nicht auf der Seite:** Gültigkeitsdauer und Widerrufsrecht. Beides muss André festlegen, wir behaupten nichts dazu.

## Phasen

### ✅ Phase 1: Fahrzeuggröße in Formular, Prüfung und Mail
* [x] `data/fahrzeugklassen.ts` (Pkw, Geländewagen oder Großraumlimousine 20 %, Transporter 50 %), `AUFPREIS_SATZ` daraus
* [x] Pflichtfrage in Schritt 1 mit „Noch offen“, Zeile in der Übersicht, Prüfung auf dem Server, Zeile in beiden Mails
* [x] Offene Tabs von vor der Änderung: Fehlt das Feld, kommt die Anfrage als „Noch offen“ an, statt abgelehnt zu werden
* [x] `npm run test:email`: Text in beiden Mails, leere und unbekannte Größe abgelehnt, altes Formular angenommen, Wertgutschein ohne Fahrzeugzeile
* [x] Datenschutzerklärung: Fahrzeuggröße in der Aufzählung der Angaben

**Referenzen:**
`data/gutschein.ts`
`components/gutschein/GutscheinFormular.tsx`
`emails/GutscheinEmail.tsx`

### ✅ Phase 2: Gutscheinseite
* [x] `pages/GutscheinPage.tsx`, Route, sechs FAQ, strukturierte Daten (Breadcrumb, Service, Angebote, FAQ), Sitemap (30 Adressen), `vercel.json`
* [x] Preiskarten aus `gutscheinKarten` (`data/detailing.ts`): dieselben Texte und Preise wie auf der Leistungsseite, dazu der Wertgutschein
* [x] `GutscheinSeitenformular`: Formular im Seitenfluss, jede Karte wählt ihr Paket vor, schon Ausgefülltes bleibt stehen
* [x] Hintergrund: eigener Ausschnitt desselben echten Fotos (B154), weil auf dem Handy sonst nur Türkante und Eimer zu sehen waren

**Referenzen:**
`pages/GutscheinPage.tsx`
`components/gutschein/GutscheinSeitenformular.tsx`
`data/faqs.ts`

### ✅ Phase 3: Wege dorthin
* [x] Menü „Leistungen“, Gruppe „Verschenken“ (Desktop und mobil), Fußzeile „Gutschein“
* [x] „Auch als Gutschein“ an den drei Paketen, Satz mit Link unter den Paketpreisen der Fahrzeugaufbereitung
* [x] `npm run nav` prüft die Wege, die Vorauswahl und das Formular bis zur Übersicht in drei Fenstern

**Referenzen:**
`components/PageBlocks.tsx`
`data/navigation.ts`
`scripts/check-navigation.mjs`

### ✅ Phase 4: Messen, Bilder ansehen, live stellen
* [x] Bilder angesehen (1440 × 900, 393 × 852, 360 × 640)
* [x] Messwerkzeuge gegen den letzten Build (20:49): `nav` 110/110, `kontrast`, `meta`, `faq-mobil`, `mobil`, `aussparung`, `cls`, `leerlauf`, `lektorat` (0 K), `bilder`, `gedankenstriche`, `test:email`, `tote-dateien` ohne Befund; `zeichnen` nicht aussagekräftig auf dem Windows-Rechner
* [x] Auf `main` (`64936c1`), live nachgesehen: Smoke-Test 30 Routen, `npm run nav -- --basis` 110/110, keine Aktions- oder Weihnachtstexte
* [ ] Echte Gutscheinanfrage bis ins Postfach (nicht ausgelöst, sie ginge an den Betrieb)

## Kommentare

### Phase 1 bis 3
**Eingehalten**: unter 700 Zeilen, keine Gedankenstriche, Wir-Form, keine Saison- oder Aktionsworte, eine Quelle je Preis und Aufpreis, Nummern nur über `npm run bilder`

**Auffälligkeiten (nach Schwere), alle behoben:**
1. 🔴 **Formular auf dem Handy breiter als seine Karte** (31 px bei 393 px): `fieldset` hat von Haus aus `min-width: min-content`. Behoben mit `min-w-0`, seither eigene Prüfung in `npm run nav`.
2. 🟠 **Falsche Scrollposition nach „Weiter“**, wenn der Browser selbst scrollt, während Lenis noch gleitet (sofort ins nächste Feld tippen): Lenis rechnete von der alten Stelle, das Formular lag 1.100 px zu tief. Behoben durch Abgleich vor dem Gleiten.
3. 🟠 **„Weiter“ unter dem Fensterrand** in kurzen Schritten auf dem Handy (feste Mindesthöhe der Karte). Mindesthöhe gilt jetzt erst ab 640 px Breite.
4. 🟡 **Links in den Preiskarten nur 16 px hoch**: Trefferfläche jetzt 36 px, gleiche Kartenhöhe. Gilt für alle Seiten mit Preiskarten.
5. 🟡 Automatische Trennung auf 360 px („Premi-umpflege“): feste Trennstelle nur für „Innenraum-reinigung“.
6. 🟡 `npm run lektorat` und `npm run nav` nutzten denselben Port und brachen nebeneinander ab: eigener Port für das Lektorat.

### Offen bei André
* Gültigkeitsdauer und Widerrufsrecht: steht nirgends auf der Seite.
* Ablauf beim Einlösen: Die Seite sagt „Termin vereinbaren und in Leipzig einlösen“, mehr nicht.
