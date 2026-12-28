# Blogseite „Wissen“: Redesign-Vorschlag, Vorschau und Inhaltsplan

> Auftrag vom 2026-12-25 (User, per Fernsitzung). Backlog **3.22** („Wissensdatenbank-Seite bleibt vorerst Platzhalter,
> wird komplett neu gestaltet“), verwandt 3.2 (jeder Fachbegriff bekommt einen Beitrag) und 5.2 (Ausbau Schritt für Schritt).
> Betrifft `/autoaufbereitung-wissen` und die sieben Artikelseiten darunter.
>
> **Stopp-Punkt:** Bis zur Freigabe entsteht nur eine Vorschau. An `components/`, `pages/`, `data/`, `seo/`, `test` und
> `main` ändert sich nichts.

## Hier weitermachen

**Stand 2026-12-29:** Der User will den **Entwurf weiter ausarbeiten** und sagt, was daran anders werden soll. In die Website kommt noch nichts.
Entschieden sind die Adresse (`/wissen`, die acht alten Adressen mit 301) und die Hauptüberschrift („Autoaufbereitung, Karosserie und Lack verständlich erklärt.“).
Alles liegt auf dem Branch `2026-12-25-blog-redesign` (`main` vom 27.12. ist eingemischt), `main` und `test` enthalten davon nichts. Zuletzt: Phase 7a.
Die Vorschau online zeigt noch die Fassung vom 25.12., hochgeladen wird nur auf Wunsch des Users.

**An einem anderen Rechner:**
1. Projekt schon da: `git fetch`, dann `git switch 2026-12-25-blog-redesign`. Neuer Rechner: `git clone --branch 2026-12-25-blog-redesign https://github.com/KenTokyo/carcare-leipzig-liquid-glass.git`
2. `npm install`
3. `npx tsx docs/blog-redesign/vorschau/bauen.mjs`, ansehen mit `npx vite preview --outDir output/blog-vorschau --port 4400`

**In einer neuen Claude-Sitzung** genügt: „Lies `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md` und mach dort weiter.“

**Sobald die Entscheidung steht:**
1. Offene Entscheidungen (unten) hier festhalten
2. Prüfen, ob sich die Artikel seitdem geändert haben: `git diff HEAD origin/main -- data/knowledgeArticles.ts`
3. `git merge origin/main` (bei Konflikten in `docs/push-stand/` die Fassung von `main` nehmen, sie entsteht vor dem nächsten Push neu)
4. Bei geänderten Artikeln Vorschau und Notizseite neu erzeugen, dann Phase 8

⚠️ **Dieses Repo ist öffentlich.** Interne Fragen zum Kunden gehören nur in die Notizseite im Hub, nie hierher und nie in die Vorschau. Auch Hub-Adressen stehen hier nicht.

**Vorschau (geht in jedem Browser auf, ohne Anmeldung):** <https://carcare-blog-vorschlag.vercel.app> · dieselbe als Artefakt, nur für den Eigentümer: <https://claude.ai/artifact/QLc8PDfrq1MHjy8kjib1h8>
**Bauen und prüfen:** `docs/blog-redesign/vorschau/LIESMICH.md` · **Notizseite im oalab Hub:** Kunde „BS CarCare GmbH“, Projekt „Aufbau und Erweiterung der Blogseite“, Seite „Inhalte der Blogseite“ (Text: `docs/blog-redesign/hub-notizseite.md`)

## Auftrag in einem Satz

Die Wissensseite soll blocklastig und auf höchstem Niveau neu gestaltet werden, viel Fachwissen zu Aufbereitung,
Karosserie und Lack tragen und dadurch weit über Leipzig hinaus gefunden werden.

## Befund heute (gemessen am Build vom 2026-11-30)

| Punkt | Stand |
|---|---|
| Bilder auf Übersicht und Artikeln | **0**, dabei liegen 50 Aufnahmen in `public/assets/kacheln` und `/galerie` |
| Seitenlänge Übersicht | 5.455 px (Desktop), 8.680 px (Handy), fast nur Textkarten |
| Themenbereiche | 3, davon „Werterhalt & Leasing“ mit nur einem Artikel; Karosserie, Unfall, Glas, Felgen fehlen |
| Artikelseite | sechs gleiche Textkarten untereinander, kein Bild, kein Datum, keine verantwortliche Person |
| Fachbegriffe | im Text verstreut, nirgends erklärt oder verlinkt (Backlog 3.2) |

## Lösungswege und Entscheidung

| Weg | Dafür | Dagegen |
|---|---|---|
| A: Karten hübscher machen, Aufbau lassen | schnell | bleibt eine Liste, kein Grund wiederzukommen |
| B: Magazin mit Leitartikel und Spalten | gewohntes Blogbild | lebt von vielen neuen Artikeln, wirkt mit sieben Beiträgen leer |
| **C: Blockfeld mit eigenen Werkzeugen** | jeder Block beantwortet etwas, wirkt schon mit sieben Artikeln voll, wächst mit | mehr Bauaufwand je Block |

**Gewählt: C.** Das Raster folgt dem Handwerk: Blöcke liegen wie Karosserieteile nebeneinander, mit überall gleichem
**Spaltmaß**. Kernstück ist ein Schnitt durch den Lack, an dem man selbst sieht, wie tief ein Kratzer geht.

## Blöcke der Übersicht

1. **Einstieg:** H1, Suche über Artikel, Fragen und Fachwörter; Lackschnitt „Wie tief ist der Kratzer?“; drei Bereiche mit echten Werkstattclips
2. **Artikel:** Themenblöcke als Filter (bestehende Beschreibungen bleiben), darunter alle Artikel mit Foto in wechselnden Größen
3. **Am Auto einsteigen:** Foto mit Punkten, jeder Punkt führt zu einem Artikel
4. **Kurz beantwortet:** Kundenfragen mit sofort sichtbarer Antwort (vorhandene FAQ)
5. **Fachwörter:** Wand aus Begriffen, Erklärung öffnet an Ort und Stelle (Backlog 3.2)
6. **Betrieb:** belegte Fakten, verantwortliche Person
7. **Bleibt:** die drei Verweiskarten, FAQ, Kontaktblock

## Bausteine der Artikelseite

Kurzantwort zuerst, Foto, Eckdaten (Lesezeit, Thema, Stand, verantwortlich), Inhaltsverzeichnis mit Lesestand, Ablauf als
Schritte, Kostenfaktoren, Tipps, Fehler, FAQ, Weiterlesen. Dazu je Artikel **ein eigener Baustein**:

| Artikel | Baustein |
|---|---|
| Was ist Autoaufbereitung? | Autowäsche und Autoaufbereitung im Vergleich |
| Innenaufbereitung | Vorher-nachher-Regler (Alcantara-Lenkrad, echtes Foto) |
| Lackaufbereitung | Lackschnitt mit Tiefenregler |
| Leasingrückgabe | Checkliste zum Abhaken |
| Dellen ohne Lackieren | Kurzprüfung mit vier Fragen |
| Spot-Repair | reparierte Fläche gegen ganzes Bauteil |
| Farbtongenauigkeit | Blickwinkel-Demo für Effektlack |

## Regeln für Bewegung

- CSS vor JavaScript: `animation-timeline: view()/scroll()`, View Transitions; nur `transform` und `opacity`
- nichts bleibt unsichtbar, bis jemand scrollt; keine Endlosschleifen mit framer-motion; Clips laufen nur im Bild
- unter `prefers-reduced-motion` bleiben Überblendungen, große Fahrten entfallen
- keine großen Behälter mit Rundung und Beschnitt (siehe `npm run zeichnen`)

## Fachliche Grundlage des Lackschnitts

Deutsche Kommission für Lack und Karosserieinstandsetzung, Merkblatt „Gesamtschichtdicke“, Stand 2025-03-11, Abb. 1:
Klarlack ~40 µm, Basislack 10–25 µm, Füller ~35 µm, KTL 15–25 µm, Phosphatierung 1–2 µm, Verzinkung 5–10 µm, Blech ~800 µm;
Serienlackierung in der Regel 80–130 µm; Haar im Schnitt 70 µm. Quelle:
<https://www.azt-automotive.com/_Resources/Persistent/d441a1ad80f1e5e6e4ae86ea5d36f1c7000b6f51/2025_DeKoLaKa-Merkblatt_Gesamtlackschichtdicke_final.pdf>

## Recherche: wie Spitzenblogs gebaut sind (25.12.2026, eigener Browser, 1440 px)

Vierzehn Seiten wirklich geöffnet und fotografiert. „VT / AT / RM“ zählt in den ausgelieferten Stildateien
`view-transition`, `animation-timeline` und `prefers-reduced-motion`.

| Seite | Höhe Übersicht | VT / AT / RM | Was wir davon übernehmen |
|---|---|---|---|
| Linear | 6.709 px | 5 / 2 / 90 | Themen und Suche ganz oben, Bewegung beim Scrollen per CSS |
| Vercel | 2.822 px | 0 / 5 / 44 | Themenleiste, Seitenspalte im Artikel |
| Figma | 6.436 px | 0 / 0 / 97 | ein Aufmacher, dann kleinere Karten; Pausenknopf |
| Apple Newsroom | 5.338 px | 0 / 0 / 8 | Kachelfeld in wechselnden Größen |
| Shopify | 6.910 px | 0 / 0 / 1 | Aufmacher plus Karten |
| Notion | 3.156 px | 0 / 11 / 23 | Bewegung beim Scrollen per CSS, Name und Rolle am Artikel |
| Porsche Newsroom | 13.812 px | 0 / 0 / 1 | Kasten mit dem Wichtigsten, Datum und Lesezeit am Bild, Pausenknopf |
| Christophorus | 8.915 px | 0 / 0 / 0 | große Fotos als Einstieg |
| Carwow | 2.812 px | 0 / 0 / 1 | Themen als Fotokacheln mit Pfeil |
| ADAC | 2.895 px | 0 / 0 / 2 | Ratgeber nach Bauteil sortiert (teils vom Cookie-Hinweis verdeckt) |
| Stripe | Artikel 4.374 px | nicht gezählt | Autor mit Rolle und Datum |
| Bartosz Ciechanowski | Artikel 54.767 px | nicht gezählt | Regler statt Absatz (69 Zeichenflächen in einem Artikel) |
| Josh W. Comeau | Artikel 18.040 px | nicht gezählt | Bausteine zum Ausprobieren im Text |
| The Pudding | nicht gemessen | nicht gezählt | Themenfilter ganz oben |

Nicht verwertbar: design.google/library blieb schwarz, das BMW-Magazin leitete auf die Startseite um.
Adressen zu allen Beispielen stehen in `docs/blog-redesign/vorschau/inhalt/konzept.mjs`.

---

## Phasen

### ✅ Phase 1: Bestandsaufnahme und Recherche
**Ziel:** Wissen, was da ist, was die Regeln verlangen und wie Spitzenblogs gebaut sind.
* [x] Übersicht, sieben Artikel, Vorlage, Schema, Navigation gelesen; Aufnahmen Desktop und Handy angefertigt
* [x] Bildbestand geprüft (echt, KI-bearbeitet, nicht verwenden)
* [x] Lackschicht-Zahlen an der Originalquelle geprüft (Merkblatt geöffnet, Abb. 1–5)
* [x] Vierzehn Blogs und Magazine im Browser angesehen, Ergebnis in der Tabelle oben
* [x] 23 Themen mit belegten Fakten und Quellen recherchiert

**Referenzen:**
`pages/KnowledgeHubPage.tsx`
`components/ArticleLayout.tsx`
`data/knowledgeArticles.ts`

### ✅ Phase 2: Konzept und Planung
**Ziel:** Aufbau, Regeln und offene Entscheidungen festhalten, bevor gebaut wird.
* [x] Diese Datei angelegt, Lösungswege verglichen
* [x] Themenplan: 23 Vorschläge in drei Schritten (8 zuerst, 8 danach, 7 später), sechs Themenblöcke, je Thema Fakten, eigener Baustein, offene Frage an die Werkstatt, Quellen

**Referenzen:**
`docs/blog-redesign/vorschau/inhalt/themen.mjs`
`docs/blog-redesign/vorschau/inhalt/konzept.mjs`
`docs/backlog/schleife-3.md` (3.2, 3.22)

### ✅ Phase 3: Klickbare Vorschau
**Ziel:** Der Vorschlag ist am Handy und am Rechner bedienbar, mit echten Texten und Fotos.
* [x] Übersicht mit allen Blöcken: Suche, Lackschnitt, drei Bereiche mit Werkstattclips, Filter und Mosaik, Foto mit Punkten, Kurzantworten, 24 Fachwörter, Betrieb, FAQ, Kontakt
* [x] alle sieben Artikel in der neuen Vorlage, Texte vollständig übernommen, je Artikel ein eigener Baustein
* [x] Ansichten „Konzept“ (heute gegen Vorschlag, Vorbilder, Bewegung, Entscheidungen), „Themen“ (Plan) und „Texte“ (alle heutigen Texte)
* [x] Schalter „Neues markieren“: zeigt, welche Texte und Blöcke neu sind
* [x] eigene statische Seite ohne zusätzliche Bibliotheken: 78 Dateien, 6,9 MB, davon 3 MB Clips, die erst beim Hinsehen laden

**Referenzen:**
`docs/blog-redesign/vorschau/vorlage/`
`docs/blog-redesign/vorschau/stil/`
`docs/blog-redesign/vorschau/skript/`

### ✅ Phase 4: Prüfung
**Ziel:** Kein Überlauf, keine Fehler, lesbare Kontraste, Textregeln eingehalten.
* [x] `pruefen.mjs` (8 s): elf Ansichten in neun Breiten (360 bis 1920 px), 83 Bedienprüfungen am Handy und am Rechner, Konsole, Seitenaufbau
* [x] Lektoratsprüfer und Gedankenstrich-Muster des Projekts über 2.044 Textstellen, Kontrast nach WCAG AA im Browser gemessen
* [x] `bestand.mjs`: jede Textstelle der acht echten Seiten steht in Vorschau, Ansicht „Texte“ und Notizseite
* [x] Gegenproben: eingebaute Fehler werden gemeldet (Glas ohne Weichzeichner, fehlende Menüpunkte)

**Referenzen:**
`docs/blog-redesign/vorschau/werkzeug/pruefen.mjs`
`docs/blog-redesign/vorschau/werkzeug/bedienung.mjs`
`docs/blog-redesign/vorschau/werkzeug/bestand.mjs`

### ✅ Phase 5: Artefakt veröffentlichen
**Ziel:** Der User kann den Vorschlag in der Fernsitzung ansehen.
* [x] angelegt am 2026-12-25, nur für den Eigentümer sichtbar, `noindex`; im Artefaktfenster nachgesehen
* [x] zweite Fassung: Navigationsleiste zwischen 1024 und 1279 px wie auf der Website (Suche und Menüknopf)

**Referenzen:**
`docs/blog-redesign/vorschau/bauen.mjs`
`docs/blog-redesign/vorschau/inhalt/verweise.mjs`

### ✅ Phase 6: oalab Hub
**Ziel:** Projekt „Aufbau und Erweiterung der Blogseite“ beim Kunden BS CarCare GmbH mit einer Notizseite.
* [x] Notiztext fertig (`docs/blog-redesign/hub-notizseite.md`, 60 Aufklapper, erzeugt mit `notizseite.mjs`): aktuelle Inhalte, neue Inhalte, Themenvorschläge
* [x] vorher geprüft: kein Projekt und keine Notiz mit diesem Namen vorhanden
* [x] Projekt angelegt (Status Planung, für den Kunden nicht sichtbar)
* [x] Notizseite „Inhalte der Blogseite“ angelegt („Nur Team“)
* [x] zurückgelesen und verglichen: 772 von 772 Zeilen gleich, alle Aufklapper, Tabellen, Links und Checklistenpunkte vorhanden

**Referenzen:**
`docs/blog-redesign/hub-notizseite.md`
`docs/blog-redesign/vorschau/werkzeug/notizseite.mjs`

### ✅ Phase 6a: Offener Link
**Ziel:** Der User kann das Artefakt nicht teilen und möchte die Vorschau im eigenen Browser öffnen.
* [x] Wege verglichen: Testseite (bräuchte einen Push und stünde neben der echten Website), Artefakt (nicht teilbar), eigenes Vercel-Projekt → **eigenes Projekt** `carcare-blog-vorschlag` im OALAB-Konto; Live-Seite, Testseite und Git unberührt
* [x] `werkzeug/bereitstellen.mjs`: lädt die fertige Ausgabe hoch und vergleicht alle 80 Dateien Byte für Byte; Suchmaschinen gesperrt (Seitenkopf und Antwortkopf)
* [x] Symbol der Website für den Browser-Tab und den Startbildschirm
* [x] erstmals in der Technik von Safari geprüft (`werkzeug/safari.mjs`): zwei Fehler gefunden und behoben, danach 6.094 Elemente ohne Abweichung, Bedienung geprüft
* [x] Link in der Notizseite im Hub ganz oben eingetragen

**Referenzen:**
`docs/blog-redesign/vorschau/werkzeug/bereitstellen.mjs`
`docs/blog-redesign/vorschau/werkzeug/safari.mjs`
`docs/blog-redesign/vorschau/stil/grund.css`

### ✅ Phase 6b: Übergabe
**Ziel:** Das Konzept liegt auf GitHub, sodass es an jedem Rechner weitergeht.
* [x] Repo-Sichtbarkeit geprüft: **öffentlich**. Interne Fragen neutral gefasst, der genaue Wortlaut steht nur im Hub, Hub-Adressen durch die Namen ersetzt
* [x] eigener Branch `2026-12-25-blog-redesign` vom neuesten `main`, nur `docs/blog-redesign/` und der Push-Stand
* [x] aus dem Commit in einem frischen Ordner gebaut und mit der Vorschau online verglichen

**Referenzen:**
`docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md`
`docs/blog-redesign/vorschau/LIESMICH.md`

### ⏸️ Phase 7: Abnahme (Stopp-Punkt, der User nimmt sich Zeit für die Entscheidung)
* [x] Planung gefällt dem User (2026-12-25)
* [x] Entscheidungen des Users (2026-12-29): zuerst den Entwurf weiter ausarbeiten, Adresse `/wissen` mit Weiterleitung, neue Hauptüberschrift
* [ ] User nennt seine Änderungen am Entwurf
* [ ] User gibt den Einbau in die Website frei

### ✅ Phase 7a: Entwurf nachgezogen, Prüfung unter Windows
**Ziel:** Der Entwurf passt zur heutigen Website, und seine Prüfung läuft auch an einem Windows-Rechner.
* [x] `main` eingemischt; die sieben Artikel sind seit dem 25.12. unverändert, `bestand.mjs` findet alle Texte der Website wieder
* [x] Ansicht „Konzept“: Adresse und Überschrift als entschieden gekennzeichnet
* [x] Kopfzeile wie auf der Website seit dem 25.12.: „Gutschein anfragen“ als dritter Knopf (bis 1714 px im Stapel, darüber als Kachel), im Menü und in der Fußzeile; der Kratzer-Block rückt dafür 20 px nach unten
* [x] Kratzer-Block im Artikel „Lackaufbereitung“ verwies auf den Artikel, in dem er steht; der Verweis entfällt dort
* [x] `pruefen.mjs` blieb unter Windows ohne Ausgabe stehen: Gesamtaufnahmen hängen, sobald ein Browser mehrere Seiten offen hat. Jetzt ein Browser je Seite, Neustart nach 12 s, und nicht Gemessenes ist ein Fund
* [x] Feste Pausen in der Bedienprüfung durch Warten auf das Ergebnis ersetzt (Fehlalarme bei ausgelastetem Rechner)
* [x] Neue Prüfungen: Verweis auf sich selbst (mit Gegenprobe), Aktionsfeld verdeckt keinen Text und hält Abstand zum Reiter

**Referenzen:**
`docs/blog-redesign/vorschau/vorlage/rahmen.mjs`
`docs/blog-redesign/vorschau/werkzeug/kontrast.mjs`
`docs/blog-redesign/vorschau/werkzeug/pruefen.mjs`

### ⬜ Phase 8: Umsetzung in der Website (nach Freigabe)
* [ ] eigener Branch, Blöcke als Komponenten unter 700 Zeilen, Daten aus `data/`
* [ ] Datum und verantwortliche Person sichtbar und als `dateModified`/`author` im Schema (L20-07)
* [ ] alle Messwerkzeuge gegen den neuen Build

### ⬜ Phase 9: Inhalte
* [ ] erste Welle schreiben, von der Werkstatt prüfen lassen, veröffentlichen, im Hub nachtragen

---

## Offene Entscheidungen

1. ✅ **Adresse** (User, 2026-12-29): Umzug auf `/wissen`, die acht alten Adressen leiten mit 301 weiter.
2. ✅ **Überschrift** (User, 2026-12-29): „Autoaufbereitung, Karosserie und Lack verständlich erklärt.“
3. **Prüfung der Fachtexte:** wer in der Werkstatt liest gegen, wie schnell?
4. **Servicegebiet:** `LIEFER_SERVICEGEBIET` steht noch auf „⚠️ ZU PRÜFEN“.
5. **Englisch:** erst, wenn der deutsche Bestand steht.
6. **Farbtongenauigkeit:** bleibt vorerst unter „Smart Repair“, Empfehlung: in den neuen Themenblock „Lack & Lackierung“.

## Vor dem Schreiben mit der Werkstatt klären

1. **Felgen und Hagel:** Angaben zum eigenen Verfahren und zur Abrechnung bestätigen lassen. Die genauen Fragen mit Fundstellen stehen nur in der Notizseite im Hub, weil dieses Repo öffentlich ist.
2. **Rechtsthemen** (zweiter Schritt im Themenplan): vor dem Veröffentlichen anwaltlich gegenlesen lassen.
3. **Suchvolumen:** liegt nicht vor. Reihenfolge der Themen folgt Fachwissen und Kundenfragen; nach dem Start mit der Search Console nachschärfen.

## Kommentare
### Phase 1
**Eingehalten:** nur gelesen, nichts an der Website geändert ✅, Zahlen an der Quelle geprüft ✅, parallele Änderungen anderer unberührt ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch:** Artikel ohne Datum und ohne Autor, sichtbar wie im Schema (L20-07). Folge: schwächeres Vertrauenssignal für Suche und KI.
2. 🟡 **Mittel:** Farbtongenauigkeit steht unter „Smart Repair“, gehört zu „Lackierung“ (L20-02).
3. 🟡 **Mittel:** Bilder `wissensdatenbank` und `schadenaufnahme` haben keinen Eintrag in `data/bildherkunft.ts`; in der Vorschau nicht verwendet.

### Phase 2
**Eingehalten:** Planung vor Code ✅, Lösungswege verglichen ✅, jede Zahl mit Quelle ✅, keine Ortsseiten ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch:** Angaben zu Felgen und Hagel vor dem Schreiben bestätigen lassen (siehe oben).
2. 🟡 **Mittel:** „Scheinwerfer selbst polieren“ bewusst nicht vorgeschlagen, laut ADAC unzulässig.

### Phase 3
**Eingehalten:** unter 700 Zeilen je Datei ✅ (größte 241), CSS vor JavaScript ✅, nur echte Fotos ✅, Website unberührt ✅, Wortlaut erhalten ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, behoben:** Ein dauerhafter `view-transition-name` an der unteren Handyleiste schaltet den Weichzeichner ihrer Glasknöpfe ab. Der Name gilt jetzt nur während eines Übergangs. Beim Einbau in die Website beachten.
2. 🟡 **Mittel, behoben:** gleiches Foto zweimal im Artikel „Dellen“ und „Spot-Repair“; `pruefen.mjs` meldet das jetzt.
3. 🟢 **Gering:** Der Kontaktblock der Website zeigt über der Überschrift das interne Wort „Kontaktabschluss“ (`components/ContactCTA.tsx`). In der Vorschau weggelassen, in „Texte“ und Notizseite aufgeführt.

### Phase 4
**Eingehalten:** gemessen statt geschätzt ✅, Gegenproben ✅, keine Endlosschleife im Leerlauf ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, behoben:** Zwischen 1024 und 1279 px fehlten in der Leiste „Über uns“ und „Kontakt“. Aufgefallen erst im Artefaktfenster (1211 px); beide Breiten sind jetzt Teil der Prüfung.
2. 🟢 **Gering:** Die Leerlaufprüfung zählte eine auslaufende Einmalbewegung mit; sie misst jetzt in Fenstern von 400 ms.

### Phase 5
**Eingehalten:** nur gelesene Inhalte veröffentlicht ✅, klar als Vorschlag erkennbar ✅, nicht öffentlich ✅
**Auffälligkeiten:** keine.

### Phase 6
**Eingehalten:** Name und Kunde wie beauftragt ✅, nichts doppelt angelegt ✅, nur fürs Team sichtbar ✅, zurückgelesen statt angenommen ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel, behoben:** Der Vorschaulink in der Notiz öffnete sich nur für den Eigentümer des Artefakts. Oben steht jetzt der offene Link (Phase 6a).
2. 🟢 **Gering:** Die 48 geschützten Leerzeichen („6 Min.“) stehen im Hub als normale Leerzeichen. Für die Website gelten weiter die Texte aus `data/`.

### Phase 6a
**Eingehalten:** kein Push, Live- und Testseite unberührt ✅, ohne Anmeldung geprüft ✅, jede neue Prüfung mit Gegenprobe ✅
**Auffälligkeiten (nach Schwere), beim Einbau in die Website beachten:**
1. 🟠 **Hoch, behoben:** Ein `fieldset` als Raster setzt in Safari die `legend` auf den oberen Rand statt ins Feld. Die Kurzprüfung bei den Dellen nutzt jetzt `role="group"`.
2. 🟡 **Mittel, behoben:** Endet ein Block mit `overflow: hidden` auf halben Bildpunkten, zeichnet Safari seine eigene Grundfarbe einen Bildpunkt weiter als den Inhalt. Unter der runden Aussparung stand eine graue Haarlinie. Die Grundfarbe liegt jetzt am Bild, 102 Aussparungen in acht Fenstern ohne Linie.
3. 🟡 **Mittel, behoben:** Die Adresse ist offen. Interne Fragen an die Werkstatt stehen deshalb nur noch im Hub, in Vorschau und Repo sind sie neutral gefasst (Phase 6b).
4. 🟢 **Gering:** Das Artefakt zeigt noch die Fassung vor den zwei Safari-Korrekturen. Maßgeblich ist der offene Link.

### Phase 6b
**Eingehalten:** nur eigene Dateien im Commit ✅, `main` und `test` unberührt ✅, Vollständigkeit durch frischen Bau belegt ✅
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch:** Das Repo ist ohne Anmeldung lesbar, samt `docs/backlog/`. Umstellen kann das nur, wem es gehört. Vorher prüfen, ob Vercel danach weiter veröffentlicht.

### Phase 7a
**Eingehalten:** Website unberührt ✅, heutige Texte im Wortlaut ✅, gemessen statt geschätzt ✅, Gegenprobe ✅
**Auffälligkeiten (nach Schwere), nicht geändert, weil der User die Änderungen am Entwurf vorgibt:**
1. 🟠 **Hoch:** Am Handy (390 × 664) beginnt der erste Artikel erst bei 2.789 px, die ganze Übersicht ist 11.346 px hoch. Vorschlag: Artikel vor den Kratzer-Block oder den Block am Handy eingeklappt.
2. 🟡 **Mittel:** Die Zeile über der Überschrift („Autoaufbereitung Wissen“) und der Einleitungstext nennen Karosserie und Lack nicht, die neue Überschrift schon.
3. 🟢 **Gering:** Am Handy liegen die Stichworte unter dem Suchfeld beim Laden hinter der festen Leiste.
