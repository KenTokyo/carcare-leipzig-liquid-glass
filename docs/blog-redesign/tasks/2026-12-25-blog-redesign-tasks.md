# Blogseite „Wissen“: Redesign-Vorschlag, Vorschau und Inhaltsplan

> Auftrag vom 2026-12-25 (User, per Fernsitzung). Backlog **3.22** („Wissensdatenbank-Seite bleibt vorerst Platzhalter,
> wird komplett neu gestaltet“), verwandt 3.2 (jeder Fachbegriff bekommt einen Beitrag) und 5.2 (Ausbau Schritt für Schritt).
> Betrifft `/autoaufbereitung-wissen` und die sieben Artikelseiten darunter.
>
> **Stopp-Punkt seit 2026-12-29:** Der Einbau in die Website läuft, aber nur auf diesem Branch. An `test` und `main`
> (= Livegang) ändert sich nichts, bevor der User es sagt.

## Hier weitermachen

**Stand 2026-12-29 (12 Uhr):** Version 3 ist als echte Wissensseite unter `/wissen` eingebaut und geprüft, zusammen mit allen Verbesserungen für Google und die KI-Suche, die ohne neue Angaben vom Kunden gehen (Phase 8a bis 8e). Auftrag dazu, wörtlich: „OK hammer, das gefällt mir jetzt extrem gut. Jetzt überprüfe, inwiefern wir mit dieser Seite unser SEO Ranking und KI Suchmaschinenranking verbessern können. Ansonsten deploy das auf die Blog-Testseite bitte“.
**Online seit 2026-12-29, 15:12 Uhr (Phase 8f):** https://carcare-blog-vorschlag.vercel.app/wissen, für Suchmaschinen gesperrt, dort nachgeprüft. Als Nächstes: Blick auf echten Handys, dann Phase 9 (Entwürfe, Gegenlesen).
**`main` ist eingeholt (2026-12-29, `e3eb802`):** alte Zweitdomains, Formularfunktion in Frankfurt, Koordinaten. Konflikte gab es nur in erzeugten Dateien; `vercel.json` und die Übergabe-Dateien kommen aus `npm run vercel-config` (123 Regeln, keine von beiden Seiten fehlt). Sichtbar ändert sich nichts, die Blog-Testseite zeigt noch den Build davor.
**Danach:** Der User sieht sich die Testseite an. Größter Hebel für die Suche ist Phase 9 (Inhalte). Auf `test` oder `main` kommt der Branch erst, wenn der User es sagt, und vorher lesen die Fachleute der Werkstatt Fachwörter und neue Texte gegen.
Alles liegt auf dem Branch `2026-12-25-blog-redesign` (`main` vom 27.12. ist eingemischt), `main` und `test` enthalten davon nichts.
Am Rechner ansehen: `npm run build`, dann `npm run blog-testseite -- --ansehen` → `http://localhost:4402/wissen`. Der abgenommene Klick-Dummy bleibt als Vorlage (`docs/blog-redesign/klickdummy/LIESMICH.md`, `http://localhost:4401`), der ältere Entwurf ebenso (`http://localhost:4400`).

**An einem anderen Rechner** (dafür muss der Branch gepusht sein):
1. Projekt schon da: `git fetch`, dann `git switch 2026-12-25-blog-redesign`. Neuer Rechner: `git clone --branch 2026-12-25-blog-redesign https://github.com/KenTokyo/carcare-leipzig-liquid-glass.git`
2. `npm install`
3. `npm run build`, dann `npm run blog-testseite -- --ansehen`

**In einer neuen Claude-Sitzung** genügt: „Lies `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md` und mach dort weiter.“

**Wenn `main` inzwischen weiter ist:** `git merge origin/main` (bei Konflikten in `docs/push-stand/` die Fassung von `main` nehmen, sie entsteht vor dem nächsten Push neu). Haben sich Artikel geändert (`git diff HEAD origin/main -- data/knowledgeArticles.ts`), den Wortlaut von `main` übernehmen.

⚠️ **Dieses Repo ist öffentlich.** Interne Fragen zum Kunden gehören nur in die Notizseite im Hub, nie hierher und nie in die Vorschau. Auch Hub-Adressen stehen hier nicht.

**Blog-Testseite (geht in jedem Browser auf, ohne Anmeldung):** <https://carcare-blog-vorschlag.vercel.app>, bis zum Hochladen steht dort noch der Entwurf vom 25.12. · derselbe Entwurf als Artefakt, nur für den Eigentümer: <https://claude.ai/artifact/QLc8PDfrq1MHjy8kjib1h8>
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

### ✅ Phase 7: Abnahme
* [x] Planung gefällt dem User (2026-12-25)
* [x] Entscheidungen des Users (2026-12-29): zuerst den Entwurf weiter ausarbeiten, Adresse `/wissen` mit Weiterleitung, neue Hauptüberschrift
* [x] User nennt seine Änderung am Entwurf (2026-12-29): aufgeräumteres Design, Bereich und Artikel jederzeit erkennbar; zwei Vorschläge zuerst als Bild (Phase 7b)
* [x] User wählt eine der beiden Aufteilungen: Vorschlag 1 „Wegweiser“ (2026-12-29), Darstellung wird neu gemacht (Phase 7c)
* [x] User nimmt das Aussehen ab und gibt den nächsten Schritt frei (2026-12-29, Wortlaut unter „Hier weitermachen“): SEO und KI-Suche prüfen, auf die Blog-Testseite stellen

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

### ✅ Phase 7b: Zwei Aufteilungen zur Auswahl (gewählt: 1 „Wegweiser“)
**Ziel:** Der User sieht zwei aufgeräumte Aufteilungen, bevor etwas auf die Seite kommt. In beiden steht an jeder Stelle, welcher Bereich und welcher Artikel gerade offen ist.

**Befund am Entwurf (gemessen am 2026-12-29, 1440 × 900 und 393 × 851):**

| Punkt | Entwurf heute |
|---|---|
| Artikelname beim Lesen im Bild | an 8 % der Scrollstellen am Rechner, an 3 % am Handy |
| Thema beim Lesen im Bild | an 15 % und 13 % |
| Ordnungen nebeneinander | sechs: drei Bereiche, drei Themen, fünf Kartenlabels, Care/Repair, fünf Stichworte, sieben Stellen am Auto |
| Eindeutigkeit | „Lackaufbereitung“ liegt in zwei Bereichen, auf keiner Karte steht ihr Bereich |
| Kästen auf der Übersicht | 98, dazu 86 Klickziele und vier Kartengrößen |
| Erster Artikel | nach 1.529 px am Rechner, nach 2.790 px am Handy |
| Fotos | alle dunkel überblendet, weil Text darauf steht; dadurch sehen sie gleich aus |

**Was daraus für beide Vorschläge folgt:**
1. **Eine** Ordnung statt sechs: Aufbereitung, Karosserie, Lack, in der Reihenfolge der Überschrift. Jeder Artikel gehört zu genau einem Bereich (4 / 1 / 2, nach dem Themenplan 9 / 15 / 6).
2. **Ein** Format für alle Artikel, Fotos unverdunkelt, Text daneben oder darunter.
3. Kräftiges Blau heißt nur noch: **Hier sind Sie.**
4. Werkzeuge stehen im passenden Artikel, nicht zwischen den Artikeln.

**Lösungswege:**

| Weg | Dafür | Dagegen |
|---|---|---|
| **Wegweiser:** Verzeichnis links, alle Bereiche untereinander | alles auf einen Blick, Bereich und Artikel stehen dauerhaft im Verzeichnis | braucht am Handy einen eigenen Knopf |
| **Register:** drei Reiter, ein Bereich offen | wenig auf einmal, sehr klare Trennung | die anderen Bereiche liegen hinter einem Klick |
| Tafel: drei Spalten nebeneinander | alle Artikel auf einen Blick | am Handy dasselbe wie der Wegweiser, Spalten werden mit 15 / 9 / 6 Artikeln ungleich lang |
| Filterleiste über Kacheln | bekannt | das ist der heutige Entwurf: Karten springen um, der Bereich steht nur am Filter |

**Gewählt: Wegweiser und Register.** Sie unterscheiden sich in der Grundidee, nicht nur in der Farbe.
Recherche: [Lokale Navigation](https://www.nngroup.com/articles/local-navigation/), [„Sie sind hier“](https://www.nngroup.com/articles/navigation-you-are-here/), [Reiter richtig einsetzen](https://www.nngroup.com/articles/tabs-used-right/), [feste Kopfzeilen](https://www.nngroup.com/articles/sticky-headers/) (alle NN/g), [WCAG 2.4.8 Standort](https://www.w3.org/WAI/WCAG21/Understanding/location). Übernommen: Jede Seite kann die Einstiegsseite sein und braucht ihren Standort selbst; der offene Reiter ist an zwei Merkmalen erkennbar; feste Leisten so klein wie möglich und deckend.

* [x] Ursache gemessen, Muster recherchiert, vier Wege verglichen
* [x] Vorschlag 1 „Wegweiser“: Übersicht und alle sieben Artikel, Rechner und Handy
* [x] Vorschlag 2 „Register“: Übersicht und alle sieben Artikel, Rechner und Handy
* [x] Beide in einer Datei zum Umschalten, mit den echten Texten, Fotos und Werkzeugen (`blog-aufteilung.html`, öffnet sich per Doppelklick)
* [x] Prüfung über sieben Fenstergrößen: Standort an jeder Scrollstelle, Überlauf, Trefferflächen, Schriftgröße, Kontrast, Textregeln, Bedienung; mit Gegenprobe
* [x] Bilder für den User (`vorschlag-1-wegweiser.jpg`, `vorschlag-2-register.jpg`)
* [x] User hat gewählt: Vorschlag 1. Vor dem Umbau kommt ein echter Klick-Dummy (Phase 7c)

**So unterscheiden sie sich:**

| | 1 „Wegweiser“ | 2 „Register“ |
|---|---|---|
| Übersicht | alle drei Bereiche untereinander, jede Zeile ein Artikel | drei Reiter, ein Bereich offen, darin seine Karten |
| Wo bin ich? Rechner | feste Spalte links: Bereich, Artikel und Abschnitt blau markiert | oben die Reiter, beim Lesen ein Schild oben links |
| Wo bin ich? Handy | blaue Zeile unter dem Logo, Antippen öffnet das ganze Verzeichnis | weiße Zeile unter dem Logo, Antippen führt zu den Reitern |
| Stärke | alle Bereiche und Artikel stehen immer im Blick, ein Klick zu jedem Artikel | sehr kurze Übersicht, kräftiges Bild |
| Schwäche | mehr Scrollen auf der Übersicht | andere Bereiche liegen hinter einem Klick |

**Gemessen (1440 × 900 / 393 × 851):**

| Punkt | Entwurf heute | 1 „Wegweiser“ | 2 „Register“ |
|---|---|---|---|
| Artikelname beim Lesen im Bild | 8 % / 3 % | 100 % / 100 % | 100 % / 100 % |
| Bereich beim Lesen im Bild | 15 % / 13 % | 100 % / 100 % | 100 % / 100 % |
| Erster Artikel beginnt bei | 1.529 / 2.790 px | 534 / 514 px | 476 / 457 px |
| Übersicht ohne Kontakt und Fußzeile | 5.731 / 9.594 px | 3.277 / 3.174 px | 2.008 / 2.449 px |
| Kästen auf der Übersicht | 98 | 9 / 7 | 7 / 7 |
| Klickziele auf der Übersicht | 86 / 88 | 27 / 15 | 13 / 13 |

**Wohin die Blöcke der heutigen Übersicht kommen (in beiden gleich):**
- Kratzer-Block: nur noch im Artikel „Lackaufbereitung“, wo er hingehört
- „Am Auto einsteigen“ und Fachwörter: zugeklappt unter „Nachschlagen“ hinter den Artikeln; am Auto führt jede Stelle direkt zum Artikel, die sieben Kurzantworten dort entfallen
- Drei Verweiskarten: stattdessen je Bereich ein Verweis zur Leistungsseite
- Entfallen: eigenes Suchfeld und Stichworte (die Suche der Website steht in der Kopfzeile), „Kurz beantwortet“ (dieselben Antworten stehen in den Artikeln), Werkstattclips, die Beschreibungen der alten Themenblöcke
- Bleiben: FAQ, Meisterbetrieb, Kontakt, Fußzeile
- Artikel: alle Texte und Werkzeuge sind da. Entfallen sind zwei der drei Fotos je Artikel und der allgemeine Satz unter „Häufige Fragen“; statt Artikeln aus anderen Bereichen folgen die des eigenen

**Referenzen:**
`docs/blog-redesign/aufteilung/vorlage.mjs`
`docs/blog-redesign/aufteilung/skript.js`
`docs/blog-redesign/aufteilung/pruefen.mjs`

### ✅ Phase 7c: Klick-Dummy zum Wegweiser, Version 2
**Ziel:** Vorschlag 1 so zeigen, wie er auf der Website wirklich aussähe und sich anfühlt: durchklickbar, mit sichtbarer Bewegung, ruhig und hochwertig. Der Aufbau bleibt, die Gestaltung wird neu.

**Rückmeldung des Users (2026-12-29):** Aufbau von Vorschlag 1 ja, Vorschlag 2 nein. Beide wirkten „schäbig“, unten seien es „ganz viele Kacheln“, das wirke „unseriös und nicht professionell“. Erwartet wird ein Klick-Dummy, in dem man sich durchklickt und die Animationen sieht.

**Ursachen in Version 1**
| Befund | Folge | Jetzt |
|---|---|---|
| Kopf, Kontakt und Fuß waren nachgebaut | sah nach Baukasten aus | echte Bauteile der Website: Kopf, Suche, Anfragefenster, Fragenliste, Fußzeile |
| Bewegung war bei „weniger Bewegung“ ganz aus, Windows meldet das hier systemweit | der User sah gar keine Animation | Projektregel: keine solche Sperre |
| unter 1.280 px Breite sprang die Ansicht in die Tabletfassung | am Bildschirmrand geöffnet war es nie die Rechnerfassung | Rahmen rechnet immer mit 1.280 px und verkleinert |
| Verzeichnis als getönter Kasten, kleine Vorschaubilder, graue Zeilen | wirkt wie eine Verwaltungsliste | Schrift, Weißraum und große echte Fotos statt Kästen |
| unten Kontaktkacheln, drei gleiche Knöpfe, zwei Klappkästen | die abgelehnten Kacheln | ein ruhiger Schluss mit einer Handlung, dann die echte Fußzeile |

**Lösungswege**
| Weg | Dafür | Dagegen |
|---|---|---|
| A: HTML-Vorlage von Version 1 verschönern | schnell | Kopf, Fenster und Fuß bleiben nachgebaut, genau das fiel auf |
| B: gebaute Website (`dist/`) kopieren und die Seite hineinsetzen | sieht echt aus | jede Änderung von Hand, nichts davon lässt sich übernehmen |
| **C: eigene kleine App mit den echten Bauteilen, von außen importiert** | sieht aus wie die Website, bewegt sich wie sie, die neuen Teile lassen sich später fast unverändert übernehmen | Adresse, Bilder und Versand müssen für die Vorschau umgelenkt werden |

**Gewählt: C**, als **eine** HTML-Datei. Die Website-Dateien werden nur gelesen.

**Gestaltung**
* Durchgehend weiß, feine Linien, viel Luft, linke und rechte Kante wie auf allen anderen Seiten
* **Links das Verzeichnis:** nur Schrift an einer dünnen Linie. Eine Marke gleitet beim Scrollen zum Bereich, im Artikel zu Artikel und Abschnitt und zeigt den Lesefortschritt
* **Rechts je Bereich ein Kapitel:** großer Name, Plakette „Care“ oder „Repair“ wie auf der Website, ein großer Artikel mit Foto, die weiteren als Zeilen mit Foto
* **Artikel:** Foto wächst aus der Zeile in den Artikelkopf und zurück. Ablauf mit stehendem Foto, ein Werkzeug je Artikel, Fragen aus der echten Fragenliste, am Ende der nächste Artikel
* **Nachschlagen:** großes Autofoto, das zur gewählten Stelle fährt; Fachwörter als Schriftbild statt als Kacheln
* **Handy:** eigene Fassung mit Ortszeile am Kopf und Verzeichnis als Blatt von unten

**To-dos**
* [x] Klick-Dummies aus unseren anderen Projekten als Maßstab angesehen (Rahmen, Leiste, Bewegung), Schwächen von Version 1 festgehalten
* [x] Alle Bauteile der Website gelesen, die im Dummy laufen sollen
* [x] Grundlage: `bauen.mjs` macht aus der App **eine** Datei (3,7 MB, 6 s, kein Netzabruf); Adresse, Bilder, Suchindex und Versand umgelenkt; Rahmen mit Leiste: ‹ ›, 26 Ansichten, Computer oder Handy, „Neu in Version 2“
* [x] Übersicht: Einstieg mit Foto, drei Kapitel mit je einem großen Artikel und Zeilen darunter, Verzeichnis mit gleitender Marke
* [x] Nachschlagen: Autofoto mit sieben beschrifteten Stellen und Kamerafahrt, 23 Fachwörter als Schriftbild
* [x] Artikel: Foto wächst aus der Zeile und zurück, Ablauf mit laufender Linie, sieben Werkzeuge (Vergleich, Vorher und nachher, Lackschnitt im Maßstab, Checkliste, Dellencheck, Fläche, Farbton unter Hallenlicht), Weiterlesen durch alle Artikel
* [x] Unterer Teil ohne Kacheln: ein Satz, „Anfrage starten“, Telefonnummer, dann die echte Fußzeile
* [x] Handyfassung: Zeile unter dem Logo mit Bereich und Artikel, das Verzeichnis öffnet als Blatt an der Stelle, an der man ist
* [x] Prüfung `pruefen.mjs`: 19 Läufe, rund 8.000 Messstellen, sechs Breiten von 360 bis 1920 px, ohne Fund, mit Gegenprobe. Geprüft unter „weniger Bewegung“, wie Windows es beim User meldet
* [x] Dem User gezeigt (2026-12-29)
* [x] Entscheidung des Users zum Aussehen (2026-12-29): „OK das ist hammer“, dazu eine Anpassung, siehe Phase 7d

**Stopp-Punkt:** Nichts davon geht in den Entwurf, in die Website oder ins Netz, bevor der User es sagt.

**Referenzen:**
`docs/blog-redesign/klickdummy/ansicht/grund/wege.ts`
`docs/blog-redesign/klickdummy/ansicht/uebersicht/Uebersicht.tsx`
`docs/blog-redesign/klickdummy/ansicht/artikel/Artikelseite.tsx`

### ✅ Phase 7d: Fotos auch durchscheinend dahinter, Version 3
**Ziel:** Wunsch des Users vom 2026-12-29: „Wenn die Bilder gezeigt werden soll hinter den Bilder, wie auf der Hauptseite die selben bilder als Teiltransparent mit radialen Verlauf hinter dem Textbereich und Bildbereich sein.“ Nur im Klick-Dummy, die Website bleibt unberührt.

**Vorbild auf der Startseite (gelesen und fotografiert):** „Leistungen“ und „Autoaufbereitung“ legen das Foto der offenen Karte groß hinter Kopf und Karten (`components/PhotoBackdrop.tsx`). Darüber drei weiße Schleier: senkrecht (75, 18, 45 %), links für den Text (85 % bis 0 bei der Mitte) und radial (ab 33 % des Radius bis ganz weiß bei 90 %). Wechselt die offene Karte, blendet das Foto in 0,6 s über.

**Lösungswege**

| Weg | Gut | Schlecht |
|---|---|---|
| A: ein stehendes Foto hinter der ganzen Seite, wie auf vier Unterseiten | sehr ruhig | Fachwörter, Fragen und Listen haben kein eigenes Foto, lägen aber trotzdem auf einem |
| B: je Bereich das Foto seines großen Artikels, scrollt mit | wie die Startseite am Rechner | neben den Zeilen darunter stünde das falsche Foto |
| **C: wie B, aber das Foto folgt dem Artikel, um den es gerade geht** (Maus darüber, sonst der in der Fenstermitte) und steht, solange der Bereich höher als das Fenster ist | entspricht „Foto der offenen Karte“ auf der Startseite, dazu eine ruhige Bewegung beim Scrollen | braucht einen gleichmäßigeren Schleier, weil überall Schrift stehen kann |

**Gewählt: C** mit dem Bauteil der Website, im Klick-Dummy kommen nur Fläche und Schleier dazu.

**To-dos**
* [x] Hintergrund überall, wo ein Foto steht: Einstieg, drei Bereiche, „Wo sitzt das Problem?“, Artikelkopf, „Vorher und nachher“, „Fläche im Vergleich“ (dort in Grau wie das Foto davor), Ablauf, Profi-Tipps und Weiterlesen
* [x] Das Foto folgt dem Artikel: Maus oder Tastaturfokus, sonst die Zeile in der Fenstermitte. Es blendet in 0,6 s über und bleibt stehen, solange der Abschnitt höher als das Fenster ist
* [x] Schleier so gewählt, dass jede Schrift lesbar bleibt (am Rechner 46 % Weiß zusätzlich zum Verlauf, am Handy 52 %), Texte auf dem Foto eine Stufe dunkler, Verzeichnis links steht auf Weiß
* [x] Am Handy beginnt das Foto erst bei den Bildern, die Überschrift darüber bleibt auf reinem Weiß (Vorgabe des Users vom 16. und 17.10. für die Startseite)
* [x] Angesehen: 1440, 1920 und 2560 px (150 %), Tablet 820, 1024 und 1100 px, Handy 393 px; Überblenden mit Maus, Tastatur und beim Scrollen, Seitenwechsel hin und zurück
* [x] Neue Prüfung `kulisse`: Liegt hinter jedem Foto dasselbe Foto, ist es zu sehen, endet es ohne Kante, folgt es dem Artikel? Fünf Fenster, auch bei 125, 150 und 275 Prozent
* [x] „Neu in Version 3“, LIESMICH und Prüfung nachgezogen; alles am fertigen Stand geprüft: 25 Läufe, 8952 Messstellen, keine Funde; keine graue Naht am Seitenrand in sechs Fenstern; `npx tsc --noEmit` ohne Fehler
* [x] Dem User gezeigt (2026-12-29)
* [x] Entscheidung des Users (2026-12-29): Version 3 gefällt, weiter mit Phase 8

**Stopp-Punkt:** wie in Phase 7c.

**Referenzen:**
`docs/blog-redesign/klickdummy/ansicht/grund/Kulisse.tsx`
`docs/blog-redesign/klickdummy/ansicht/stil/kulisse.css`
`components/PhotoBackdrop.tsx` (nur gelesen)

### ✅ Phase 8a: Was bringt die Seite für Google und die KI-Suche?
**Ziel:** Vor dem Einbau wissen, was die neue Seite besser macht, was ihr noch fehlt und was nur mit neuen Inhalten geht. Geprüft am Klick-Dummy Version 3, an der heutigen Wissensseite und an den Quellen unten.

**Befund (nach Wirkung)**

| Nr. | Befund | gemessen | Lösung |
|---|---|---|---|
| 1 | Viel Fachtext entsteht im Klick-Dummy erst nach einem Klick: Fachwörter, Antworten am Auto, Stufen im Lackschnitt, Dellencheck, Farbton, Spot-Repair gegen Komplettlackierung. Google wertet verlässlich nur, was im ausgelieferten HTML steht, viele KI-Leser führen gar kein JavaScript aus | 24 Fachwörter = 428 Wörter, 7 Antworten = 143 Wörter, dazu alle Werkzeugtexte | alle Fassungen stehen im HTML, sichtbar ist wie bisher nur die gewählte |
| 2 | Die Übersicht hat keine Fragen und keinen Betriebsblock, beides sind abgenommene Vorgaben des Kunden je Unterseite (`CLAUDE.md`) | 0 von 2 | ruhig ergänzen, im selben Stil |
| 3 | Zwischenüberschriften sind allgemein („Ablauf“, „Kosten“) und passen zu keiner Frage | 7 je Artikel | Kurztitel bleibt groß, die Kundenfrage steht als zweite Zeile in derselben Überschrift |
| 4 | Maschinenlesbare Angaben zum Artikel ohne Bild, Datum und Seite; beim Teilen erscheint auf allen Seiten dasselbe Archivfoto | 7 von 7 | Bild, `dateModified`, `mainEntityOfPage`, verantwortliche Person; Teilen-Bild je Artikel aus echten Fotos |
| 5 | Die Sitemap meldet für jede Seite den Tag des Baus als Änderungsdatum, das entwertet die Angabe | alle Adressen | echtes Datum je Artikel |
| 6 | Titel und Beschreibung der Übersicht nennen Karosserie und Lack nicht | | neu, 50 bis 60 und 140 bis 160 Zeichen |
| 7 | Vier Leistungsseiten verweisen nicht auf den passenden Artikel (Dellen, Hagel, Lackierung, Aufbereitung) | 4 fehlen | „Zum Weiterlesen“ wie auf den übrigen |
| 8 | Lesezeiten sind drei- bis fünfmal zu hoch | 296 bis 518 Wörter je Artikel, angezeigt 6 bis 8 Min., echt 2 bis 3 | aus dem Text berechnen |
| 9 | Fotos ohne Maße, ohne Nachladen, am Handy in voller Größe | Artikelköpfe bis 416 KB | Maße, spätes Laden, kleinere Fassung fürs Handy |
| 10 | **Größter Hebel, nicht durch Technik zu lösen:** Die Artikel sind kurz, und es sind nur sieben. Eigene Fälle, eigene Fotos und Zahlen aus der Werkstatt fehlen | 23 Themenvorschläge liegen vor | Phase 9, braucht die Werkstatt |
| 11 | `robots.txt` erlaubt alle Suchmaschinen und die KI-Leser ausdrücklich | in Ordnung | nichts zu tun |
| 12 | **Gefunden bei der Prüfung am Build:** Am Telefon mit schwachem Netz bleibt die Seite lange weiß. Der fertige Text liegt im ausgelieferten HTML, ein Skript leert ihn aber sofort wieder, bis die App geladen ist (Flash-Guard, `scripts/prerender.mjs`). Google empfiehlt den Hauptinhalt nach höchstens 2,5 s, so steht es auch in `SEO-GEO-STANDARDS.md` 2.2 | erster Inhalt nach 3,7 bis 3,9 s, größtes Element nach 4,5 bis 4,7 s (1,6 MBit/s, 150 ms, CPU 4×) | der ausgelieferte Inhalt bleibt stehen, bis die App ihn übernimmt. **Jetzt 1,7 bis 1,8 s**, erster Inhalt und größtes Element fast zugleich (siehe auch D16) |
| 13 | Die Wortmarke im Seitenkopf ist 3711 × 1205 px groß und 86 KB schwer, gezeigt wird sie rund 100 px breit. Sie lädt auf jeder Seite der Website mit | 84 KB | 927 px, verlustfrei, 11 KB, im Seitenkopf nicht zu unterscheiden (gemessen in sechs Fenstern) |
| 14 | **Betrifft die ganze Website, auch live:** Jede geschlossene Frage trägt im HTML `aria-hidden="true"`. Zwei verbreitete Textleser (Mozilla Readability, Trafilatura) werfen solche Teile weg. Welche Leser die KI-Suchen benutzen, ist nicht veröffentlicht | nachgestellt: 2.835 von 21.488 Wörtern auf 30 Seiten fehlen, überall bleibt nur die erste Antwort | geschlossen ist eine Frage erst im Browser (`hidden="until-found"`), im HTML steht jede offen lesbar. **Jetzt fehlen 31 Wörter**, alles Schmuck |
| 15 | **Betrifft die ganze Website, auch live:** Google und KI-Antworten verlinken gern auf einen einzelnen Satz (`#:~:text=`). Die App holte die Seite danach wieder nach oben, in einer geschlossenen Frage fand der Browser den Satz gar nicht | live 6 von 6 Aufrufen oben auf der Seite | der Browser entscheidet beim ersten Aufruf selbst, die Frage geht auf. Jetzt steht der Satz in der Bildmitte, auch das Neuladen behält auf allen 30 Seiten die Stelle |

**Was die Quellen sagen (gelesen am 2026-12-29)**
* Google, Leitfaden für KI-Funktionen: <https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>. Für die KI-Antworten zählt dasselbe wie für die normale Suche: auffindbar, mit Textauszug erlaubt, eigene Erfahrung statt Allerweltstext, klare Abschnitte und Überschriften, gute Bilder. Besondere Dateien für KI (`llms.txt` und Ähnliches) wertet Google nicht aus. In der Search Console gibt es dafür einen eigenen Schalter und einen Bericht.
* Google, Artikelangaben: <https://developers.google.com/search/docs/appearance/structured-data/article>. Bild, Datum und Verfasser empfohlen, nichts davon Pflicht.
* Google, Änderungen 2026: <https://developers.google.com/search/updates>. Ausklappbare Fragen im Suchergebnis zeigt Google seit dem 7. Mai 2026 nicht mehr. Der Fragenblock bleibt als sichtbarer Text sinnvoll.
* Studie zu nicht zitierten Seiten: <https://arxiv.org/abs/2603.09296>. Häufigster Grund: Inhalt oder Überschrift passt nicht zur Frage (65,5 %), danach Technik (23,6 %), etwa Text erst per JavaScript.
* Studie zu ChatGPT: <https://arxiv.org/abs/2610.15382>. Mit Zitaten gehen Suchposition und passender Titel einher, das Alter der Seite kaum.
* Studie zu Quellen, Zitaten und Zahlen im Text: <https://arxiv.org/abs/2311.09735>.

Keine Quelle verspricht einen Platz. Ob es wirkt, zeigt erst die Search Console nach dem Livegang.

### ✅ Phase 8b: Adresse und Daten
**Ziel:** Die Website kennt `/wissen`, alle alten Adressen leiten weiter, die Texte des Klick-Dummys liegen in `data/`.

**Lösungswege für den Einbau**

| Weg | Gut | Schlecht |
|---|---|---|
| A: mit vorhandenen Bausteinen der Website nachbauen | wenig neuer Code | sieht nicht mehr so aus wie abgenommen |
| **B: die abgenommenen Teile übernehmen und nur Navigation, Daten und Suchmaschinentechnik ändern** | sieht genauso aus und bewegt sich genauso | Seitenwechsel müssen sauber in `App.tsx` eingehängt werden |
| C: die fertige Datei des Klick-Dummys einbetten | schnell | für Google unbrauchbar, keine Suche, keine Pflege |

**Gewählt: B.**

* [x] `data/wissen/`: Titel und Adressen, Fotos, Artikelzusätze, Werkzeugtexte, Übersicht, Bereiche. Die Vorlagen unter `docs/` bleiben baubar, sie lesen den Artikelstand jetzt aus `vorschau/inhalt/artikelstand.mjs`
* [x] `stand` je Artikel in `data/knowledgeArticles.ts`; Lesezeit aus dem Text berechnet (200 Wörter je Minute), also 2 bis 3 statt 6 bis 8 Minuten
* [x] alle Stellen mit der alten Adresse umgestellt (Seiten, Fragen, Suche, Skripte), acht neue 301 (jetzt 60 Weiterleitungen), Sitemap mit dem echten Datum je Artikel
* [x] Prüfskripte kennen die neue Adresse

**Referenzen:**
`data/wissen/bereiche.ts`
`data/wissen/uebersicht.ts`
`scripts/lib/weiterleitungen.mjs`

### ✅ Phase 8c: Version 3 als echte Seite
**Ziel:** Übersicht und sieben Artikel sehen aus wie abgenommen und laufen mit den Adressen, der Suche und der Menüleiste der Website.
* [x] Bauteile unter `components/wissen/`, Gestaltung unter `styles/wissen/`, eine Seite `pages/WissenPage.tsx` für `/wissen` und `/wissen/<artikel>`
* [x] Der Wissensbereich ist ein eigenes Paket (`lib/wissenPaket.ts`), das nur lädt, wer ihn öffnet: 124 kB Skript (gzip 41) und 22 kB Gestaltung (5). Das Hauptskript aller übrigen Seiten ist dadurch kleiner geworden, 433 statt 474 kB. Kommt das Paket nicht an, steht dort ein Satz mit „Noch einmal laden“ statt einer leeren Seite
* [x] Seitenwechsel mit wachsendem Foto, „Zurück“ des Browsers landet an der alten Stelle, Menü und Suche nutzen denselben Weg (`lib/seitenwechsel.ts`)
* [x] graue Linie der Startseite zentral in `components/PhotoBackdrop.tsx` behoben: Das Foto endet 2 px vor der Kante, die weißen Ebenen darüber erst an der Kante. 160 Kanten auf sechs Seiten in fünf Fenstern gemessen, keine Linie mehr (vorher bis 28 von 255 Stufen). Seitenrand an `.site-main-shell` ebenso
* [x] `alcantara-lenkrad-vorher-leipzig-carcare.webp` als Datei mit Eintrag in `data/bildherkunft.ts`, Bildnummern B155 bis B215 vergeben (`npm run bilder`)
* [x] alte Seiten und Bauteile entfernt, die niemand mehr benutzt (sechs Dateien, stehen weiter in Git)

**Referenzen:**
`components/wissen/grund/wege.ts`
`lib/wissenPaket.ts`
`components/PhotoBackdrop.tsx`

### ✅ Phase 8d: Verbesserungen für Google und die KI-Suche
**Ziel:** Befunde 1 bis 9 aus Phase 8a sind behoben, ohne das abgenommene Aussehen zu ändern.

**Lösungswege für Text, der erst nach einem Klick erscheint**

| Weg | Gut | Schlecht |
|---|---|---|
| A: zusätzlicher Textblock unter dem Werkzeug | einfach | doppelter Text, Seite wird länger |
| B: Aufklapper (`<details>`) | einfach | ändert das abgenommene Aussehen |
| **C: alle Fassungen liegen übereinander, sichtbar ist die gewählte** | sieht aus wie abgenommen, alles steht im HTML, nichts springt | unsichtbare Fassungen müssen für Tastatur und Vorleser gesperrt sein (`inert`) |

**Gewählt: C.**

* [x] alle Werkzeugtexte, Fachwörter und Antworten im ausgelieferten HTML
* [x] Kundenfrage in jeder Zwischenüberschrift, Kosten beginnen mit der Antwort
* [x] vier Fragen und „Unser Betrieb“ auf der Übersicht, „Unser Betrieb“ am Ende jedes Artikels
* [x] Titel, Beschreibung, Einleitung nennen Karosserie und Lack
* [x] Artikelangaben im Schema (Foto, Stand, Bereich, Thema, verantwortliche Person), eigenes Bild beim Teilen für Übersicht und jeden Artikel, `WebSite` auf der Startseite
* [x] „Zum Weiterlesen“ auf sechs Leistungsseiten. **Neu und kurz von OALAB geschrieben:** Dellenentfernung, Hagelschaden, Autolackierung, Fahrzeugaufbereitung. Bitte gegenlesen lassen
* [x] Fotos: Maße, spätes Laden, kleinere Fassung fürs Handy (Artikelkopf zum Beispiel 163 statt 416 KB)
* [x] Fragen auf allen Seiten für einfache KI-Leser vollständig, Links auf einen Satz landen beim Satz (Befunde 14 und 15: `components/FaqListe.tsx`, `App.tsx`)
* [x] Wächter `scripts/check-wissen-html.mjs` läuft bei jedem Bau: 505 Sätze und 297 Verweise. Fehlt ein Satz im HTML oder führt ein Verweis ins Leere, bricht der Bau ab

**Nachtrag, Befund 12: Lösungswege für den ersten Inhalt**

| Weg | Gut | Schlecht |
|---|---|---|
| A: nur Dateien verkleinern | einfach | der erste Inhalt wartet weiter auf die App |
| B: `hydrateRoot`, React übernimmt das vorhandene HTML | kein zweiter Aufbau | Der Prerender hält die Seite NACH dem Aufbau fest, mit Messwerten und Endzuständen. Beim ersten Unterschied verwirft React sie ohnehin, und alle Bauteile müssten ohne Browser zeichnen können |
| **C: Der ausgelieferte Inhalt bleibt stehen, die App tauscht ihn in einem Bild gegen denselben** | der erste Inhalt hängt nur noch an HTML und Gestaltung; fällt das Skript aus, bleibt der Artikel lesbar | beim Tausch darf nichts neu einblenden, springen oder flackern, das wird eigens geprüft |
| D: dasselbe gleich für die ganze Website | größter Nutzen | Startseite mit Vorhang und eigene Kopfbauteile, ein eigenes Arbeitspaket |

**Gewählt: C, nur im Wissensbereich.** Probe an einer Kopie des Builds: erster Inhalt nach 1,5 bis 1,8 s statt 3,7 bis 3,9 s. D ist ein Vorschlag für danach.

* [x] `lib/erstaufbau.ts`: Was schon zu sehen war, beginnt im Endzustand; wer schon gescrollt hat, bleibt an seiner Stelle; Tastaturfokus und ein früher Tipp auf einen Knopf gehen nicht verloren
* [x] Prerender (`scripts/lib/erst-der-inhalt.mjs`): Wissensseiten ohne Flash-Guard, Logo als Standbild, ein kleines Startskript regelt die Reihenfolge: **Text in der richtigen Schrift → großes Foto → App → übrige Fotos**. Auf die Schrift wartet der Text höchstens 0,3 s, auf das Foto die App höchstens 2,5 s
* [x] `vite preview` liefert jeder Adresse ihr eigenes HTML wie der Server im Netz, damit die Messwerkzeuge den echten ersten Aufruf sehen
* [x] Wortmarke im Seitenkopf 11 statt 84 KB (`npm run kopf-assets`), Standbild für das Logo-Video. Beides lädt jetzt auf jeder Seite der Website kleiner
* [x] geprüft: kein Sprung, kein Flackern beim Tausch (jedes gezeichnete Bild auf vier Seiten an Handy und Rechner angesehen), Paket kommt spät oder gar nicht, Schrift oder Foto bleiben aus. Läuft seitdem mit `npm run wissen` mit

**Gemessen am Handy mit schwachem Netz (1,6 MBit/s, 150 ms, CPU 4×):**

| Seite | heute live | neu, vor dem Nachtrag | jetzt |
|---|---|---|---|
| Übersicht: erster Inhalt / größtes Element | 3,3 / 4,1 s | 3,7 / 3,7 bis 3,9 s | **1,7 / 1,7 bis 1,8 s** |
| Artikel: erster Inhalt / größtes Element | 3,3 bis 3,5 / 3,3 bis 4,4 s | 3,7 bis 3,9 / 4,5 bis 4,7 s | **1,7 / 1,7 bis 1,8 s** |

Sprünge beim Laden: 0,000 auf allen gemessenen Seiten. Zum Vergleich: Google empfiehlt höchstens 2,5 s für das größte Element. Die Startseite braucht dort 11,8 s (live 16,2 s), das ist ein eigenes Thema (Weg D).

**Referenzen:**
`seo/wissenSchemas.ts`
`components/Weiterlesen.tsx`
`scripts/check-wissen-html.mjs`

### ✅ Phase 8e: Prüfung am fertigen Build
**Ziel:** Alles gemessen, von einer zweiten Stelle durchgesehen und behoben, bevor die Seite ins Netz geht.
* [x] alle Messwerkzeuge aus `CLAUDE.md` gegen den letzten Build (29.12., 11:15 Uhr), keine Befunde: `wissen` 30 Läufe mit 8.933 Messstellen, `kontrast` 6.471 Textstellen, `cls` 30 Seiten × 4 Fenster, `nav` 110 von 110, `mobil`, `faq-mobil`, `leerlauf`, `akkordeon`, `aussparung`, `zielgruppen`, `lektorat` (0 K), `meta`, `bilder`, `weiterleitungen`, `gedankenstriche`, `tote-dateien`, `nummern`, dazu `npx tsc --noEmit`. **Ohne Urteil:** `zeichnen`, siehe D15
* [x] angesehen am Rechner (1440, 1920, 2560 bei 150 %) und am Handy (393 × 851). Maße gegen den Klick-Dummy: 1.065 Stellen, 50 weichen um höchstens 1 bis 2 px ab
* [x] jede der 30 Seiten am Rechner und am Handy an zwei Stellen neu geladen und über einen Link auf einen Satz geöffnet: 60 Läufe, keine Funde (vor der Korrektur 192)
* [x] Klick-Dummy lässt sich weiterhin bauen
* [x] unabhängige Durchsicht des neuen Codes (Schwerpunkt Safari, langsame Netze, Zurück-Taste), Funde unten behoben

**Funde, alle behoben.** Zu jedem Fehler auf der Seite kam zuerst die Prüfung, sie musste am alten Build anschlagen, dann die Behebung.

| Nr. | Was ein Besucher merkt | Lösung |
|---|---|---|
| D1 | Safari: blauer Rahmen um den ganzen Artikelkopf, nachdem man eine Zeile angetippt hat, und um die Zeile nach dem Zurückgehen | Sprungziele tragen `data-sprungziel` (Regel in `index.css`); die Zeile nur, wenn zuletzt nicht die Tastatur benutzt wurde |
| D2 | iPhone: Artikel, Link auf eine Leistungsseite, zurückwischen, und man steht wieder oben. Alle: Beim Neuladen mitten im Artikel steht erst der Anfang da, dann springt die Seite | Beim Verlassen stellt der Browser die Stelle wieder selbst her (`scrollRestoration`). Beim Neuladen geht das Startskript gleich mit dem Text an die gemerkte Stelle |
| D3 | Ohne die App oder vor ihr sind auf jeder Seite 5 bis 8 Blöcke unsichtbar: Der Prerender hielt sie mitten in der Einblendung fest | Der Prerender zeichnet Wissensseiten ohne Bewegung im Endzustand. Der Wächter nach dem Bau verbietet unsichtbare Blöcke |
| D4 | Wer vor der App scrollt: Haken, Fragen, Lackschnitt, Vergleich und Farbfläche verschwinden kurz und zeichnen sich neu | Was schon zu sehen war, beginnt auch dort im Endzustand. Der Lackschnitt kennt seine Höhe ohne Skript |
| D5 | `/wissen/spot-repair#kosten`: Die Überschrift steht bis zur App unter der Kopfzeile | Abstand der Sprungziele im CSS, die App liest denselben Wert |
| D6 | Doppelklick auf einen Artikel löst auf der neuen Seite noch etwas aus | Der zweite Klick eines Doppelklicks zählt nicht |
| D7 | Dellencheck mit Tastatur oder Vorlesehilfe: Der Platz geht am Ende verloren | Die neue Fassung ist sofort erreichbar, nur ihre Einblendung wartet |
| D8 | Foto vom Auto: Mit der Tabulatortaste erreicht man unsichtbare Punkte | Nicht gewählte Punkte sind dann nicht mehr erreichbar |
| D9 | Checkliste: Vor der App gesetzte Haken verschwinden | Die App holt sie nach |
| D10 | Handy, nach einem Ausflug in eine andere App: Das Farbtonbild kann leer bleiben | Es richtet sich neu ein, sobald der Browser die Grafik zurückgibt |
| D11 | nichts, aber `npm run zeichnen` kann den Wissensbereich nicht prüfen (28 Fehlalarme) | eigener weißer Grund wie auf den übrigen Seiten |
| D12 | nichts, aber einfache KI-Leser sehen „2 Min. Lesezeit“ doppelt | im HTML nur einmal |
| D13 | Gleich nach dem Scrollen einen Link angetippt, dann zurück: Man steht zu hoch | Die Stelle wird beim Verlassen noch einmal gemerkt (`wege.ts`) |
| D14 | nichts, aber der Klick-Dummy baute nach dem Verkleinern der Wortmarke ohne Logo | liest die neue Datei |
| D15 | nichts, aber `npm run zeichnen` kann auf diesem Windows-Rechner nichts beurteilen: Selbst der eingespielte alte Fehler hinterlässt keine Lücke | steht in der Anleitung, Urteil nur am Mac (R32-b) |
| D16 | Handy mit schwachem Netz: Das große Foto hinter dem Kopf blendet erst mit der App ein, auf der Übersicht nach 3,4 bis 3,5 s (6 von 6 Messungen). Es ist dort das größte Element, also zählt Google diese Zeit | Verworfen: am Handy weglassen (ändert das Aussehen), so zeichnen, dass Google es nicht zählt (Besucher sähen es weiter spät). **Gewählt:** Im ersten Abschnitt steht es schon im HTML, dieselbe Datei wie das Foto davor, und bleibt stehen, wenn die App übernimmt. Jetzt 1,7 bis 1,8 s (12 von 12). `npm run wissen` und der Wächter nach dem Bau achten darauf |

**Referenzen:**
`lib/erstaufbau.ts`
`components/FaqListe.tsx`
`scripts/lib/wissen/uebernahme.mjs`

### 🔁 Phase 8f: Blog-Testseite
Angemeldet hat sich der User selbst (OALAB-Konto), hochgeladen ist der Build von 14:44 Uhr, ohne die acht Entwürfe.
* [x] hochgeladen, für Suchmaschinen gesperrt, `main` und `test` unberührt: `npm run blog-testseite`
* [x] dort nachgeprüft: `--pruefen` 234 Dateien Byte für Byte gleich und 11 Adressregeln, `ADRESSE=… npm run wissen` 30 Läufe mit 8.939 Messstellen. Einziger Fund war die Versandabfrage `/api/anfrage` (404), die es dort mit Absicht nicht gibt; die Prüfung duldet sie jetzt nur auf dieser Adresse, `kopf` danach ohne Funde
* [x] zwei Stolperstellen in `bereitstellen.mjs` behoben: Rückfrage der CLI nach einem Update (Hochladen blieb stehen) und Abbruch vor der Prüfung, weil Windows den Zwischenordner noch festhielt. Beides greift erst beim nächsten Hochladen, dort darauf achten
* [ ] von Hand auf einem iPhone und einem Android-Handy angesehen

### ⬜ Phase 9: Inhalte
Acht Entwürfe der ersten Welle: [2026-12-29-wissen-artikel-tasks.md](2026-12-29-wissen-artikel-tasks.md)
* [x] erste Welle geschrieben, als Entwurf, nicht im normalen Build
* [ ] erste Welle von der Werkstatt prüfen lassen, veröffentlichen, im Hub nachtragen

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

### Phase 7b
**Eingehalten:** Entwurf und Website unberührt ✅, zuerst sichtbar gemacht statt eingebaut ✅, echte Texte und Fotos ✅, gemessen statt geschätzt ✅, Dateien unter 700 Zeilen ✅, keine Gedankenstriche ✅
**Behoben während der Arbeit:** Bei „weniger Bewegung“ (Windows meldet das oft systemweit) lag das Schild am Seitenanfang über den Reitern, weil das Skript mitten im Übergang maß; die Marke sprang schon auf den nächsten Bereich, als noch Zeilen des vorigen zu lesen waren; feine blaue Linien in weißen Karten auf Blau (Rundung per `clip-path` statt `border-radius`); der Verweis jedes Artikels zu seiner Leistungsseite fehlte zuerst.
**Auffälligkeiten (nach Schwere), beim Umbau des Entwurfs zu beachten:**
1. 🟡 **Mittel, betrifft Vorschlag 1:** Mit 30 Artikeln wird das Verzeichnis auf der Übersicht doppelt so hoch wie das Fenster. Ab etwa zwölf Artikeln dort nur die Titel des offenen Bereichs zeigen, wie es im Artikel schon ist.
2. 🟡 **Mittel, betrifft Vorschlag 2:** Ab etwa sechs Artikeln je Bereich passt die Reihe der Artikel im Artikelkopf nicht mehr auf eine Zeile und muss seitlich geschoben werden (am Handy schon ab zwei).
3. 🟢 **Gering:** Unter rund 670 px Fensterhöhe rollt das Verzeichnis in sich; die blaue Marke bleibt dabei im Bild.
4. 🟢 **Gering:** Geprüft in Chrome. Safari nach der Wahl am echten Gerät ansehen.
5. 🟢 **Gering:** Der Entwurf kürzt Übergänge bei „weniger Bewegung“ auf 0,01 ms. Beim Umbau auf `transition: none` stellen, sonst misst das Skript alte Abstände.

### Phase 7c
**Eingehalten:** Planung vor Code ✅, Lösungswege verglichen ✅, Website nur gelesen ✅, echte Texte und nur echte Fotos ✅ (21, alle in `data/bildherkunft.ts` als „echt“), Dateien unter 700 Zeilen ✅ (größte unter 250), CSS vor JavaScript ✅, keine Endlos-Animation mit framer-motion ✅, keine Gedankenstriche ✅, gemessen statt geschätzt ✅
**Behoben während der Arbeit:** Beim Wachsen überstrahlte das Foto, weil der Browser altes und neues Bild addiert; ein Klick mitten im Seitenwechsel ging verloren; „Spot-Repair“ färbte am Rechner fast die ganze Tür statt der Stelle (`cqw` am Behälter selbst misst das Fenster); Sprünge landeten 26 px zu hoch, solange die Überschrift noch einblendete; der Rückweg am Handy landete oben statt an der alten Stelle; Links am Handy waren nur 36 bis 40 px hoch; Windows zeigte im Handybild einen breiten Scrollbalken; ein zweiter schneller Klick nahm dem laufenden Wechsel die Richtung; auf einem echten Handy geöffnet schob ein langer Name in der Leiste die Seite bis zu 90 px über den Rand; nach einem Sprung ragte über der Überschrift ein Streifen des vorigen Fotos herein.
**Auffälligkeiten (nach Schwere), beim Einbau in die Website zu beachten:**
1. 🟠 **Hoch:** Die abgelehnten Kacheln kommen aus `components/ContactCTA.tsx` und stehen auch auf der heutigen Wissensseite (nur dort). Mit dem Einbau entfallen sie samt Datei.
2. 🟡 **Mittel:** Der Einleitungstext nennt Karosserie und Lack nicht, die neue Überschrift schon. Wortlaut noch der heutige, Vorschlag machen.
3. 🟡 **Mittel:** Mit 30 Artikeln wird das Verzeichnis zu lang. Ab etwa zwölf nur den Bereich aufklappen, in dem man gerade ist (`Wegweiser.tsx`, Wert `offen`).
4. 🟡 **Mittel:** Während eines Seitenübergangs nimmt Chrome keine Klicks an. `wege.ts` zieht den Wechsel dann vor und reicht den Klick weiter. Löst ein zweiter Wechsel den ersten ab, darf der erste nicht mehr aufräumen. Beides beim Einbau mitnehmen.
5. 🟢 **Gering:** Sprungziele heißen neu (`definition` statt `definition-heading`, `fragen` statt `artikel-faq`). Der Suchindex zieht beim Bauen von selbst nach, Links von außen auf die alten Ziele landen am Seitenanfang.
6. 🟢 **Gering:** Geprüft in Chrome ohne Grafikkarte. Safari und echte Handys vor dem Livegang ansehen, vor allem Fotowechsel, Lackansicht (WebGL) und die Glasleiste am Handy.
7. 🟢 **Gering:** Steht Windows auf 125 oder 150 Prozent Bildschirmgröße, zeigte die Seite links und rechts eine feine graue Linie, sobald die Fußzeile dahinterliegt. Seite und weißer Rahmen enden im selben Bildpunkt (`--cc-shell-gap` ist 1vw, also krumm). Im Klick-Dummy behoben: Die Seite reicht 2px unter den Rahmen (`ansicht.css`). **Die heutige Website hat die Linie auch**, etwas schwächer (gemessen auf der Wissensseite, Helligkeit 230 bis 241 statt 255). Beim Einbau dieselbe Zeile an `.site-main-shell` in `index.css` versuchen und nachmessen.
**Nachtrag 2026-12-29:** Im Verzeichnis zeigten Nachbarartikel unter der Maus keine Farbe und die übrigen ein zu helles Blau, jetzt überall das lesbare Blau der Website. Der Klick-Dummy ist zusätzlich unter `http://localhost:4401` zu sehen.

### Phase 7d
**Eingehalten:** Planung vor Code ✅, Lösungswege verglichen ✅, Bauteil der Startseite unverändert mitbenutzt und nur gelesen ✅, Website unberührt ✅, gemessen statt geschätzt ✅, jede neue Prüfung mit Gegenprobe am alten Stand ✅, Dateien unter 700 Zeilen ✅ (größte 262), CSS vor JavaScript ✅, keine Endlos-Animation ✅, keine Gedankenstriche ✅
**Behoben während der Arbeit:** Der weiße Rand des Hintergrunds verdeckte zuerst das Verzeichnis; bei 150 und 275 Prozent Bildschirmgröße stand an Ober- und Unterkante eine feine graue Linie (die Prüfung maß bis dahin nur bei 100 Prozent); der Schutz dagegen verdeckte zunächst die Trennlinien der Abschnitte; beim Weg zurück zur Übersicht blieb das große Artikelfoto eine halbe Sekunde stehen und verschwand dann auf einen Schlag, wenn seine Zeile gerade nicht zu sehen war (schon in Version 2); am Autofoto stieß das Schild „Stoßfänger“ an den Bildrand, bei 1024 px lagen „Seitenwand“ und „Laderaum“ übereinander (beide Schilder öffnen jetzt nach links, der Rundgang prüft Schilder mit); stürzte ein Browser ab, brach die ganze Prüfung ab (jetzt wiederholt sie den Lauf, und ein Lauf ohne Messung zählt als Fund).
**Auffälligkeiten (nach Schwere), beim Einbau in die Website zu beachten:**
1. 🟡 **Mittel:** Die heutige Startseite hat dieselbe graue Linie an Ober- und Unterkante des Fotos hinter „Leistungen“ (gemessen am Build vom 27.12.: bis 21 Helligkeitsstufen bei 125 Prozent, 12 bei 150, 28 am Handy). Foto und Verläufe werden bei krummen Bildpunkten verschieden gerundet. Am besten zentral in `components/PhotoBackdrop.tsx` beheben, dann entfällt der weiße Rand in `kulisse.css`.
2. 🟡 **Mittel:** Das Foto hinter „Vorher und nachher“ gibt es nur im Klick-Dummy, `bilder.mjs` schneidet es aus der Vergleichsaufnahme. Für die Website als eigene Datei anlegen, mit Eintrag in `data/bildherkunft.ts`.
3. 🟢 **Gering:** Drei Kleinigkeiten beim Einbau mitnehmen: höherer `z-index` am Verzeichnis (sonst deckt der weiße Auslauf es zu), die Regel für `::view-transition-old(artikelfoto):only-child` in `wechsel.css` (sonst steht das alte Foto beim Rückweg kurz über der neuen Seite) und die dunkleren Texte auf dem Foto (`gray-900` statt `gray-700`, damit ist der Kontrast überall gemessen in Ordnung).
4. 🟢 **Gering:** Flüssigkeit mit echter Grafikkarte bei 2560 × 1300 und 150 Prozent ohne Unterschied (215 Bilder je Sekunde mit, 214 ohne), am nachgestellten Handy mit viermal langsamerem Prozessor 222 zu 235. Echte Handys und Safari bleiben eine Prüfung von Hand.

### Phase 8
**Eingehalten:** Planung vor Code ✅, Lösungswege verglichen ✅, abgenommenes Aussehen unverändert (Klick-Dummy und Website in drei Fenstern nebeneinander fotografiert) ✅, abgenommene SEO-Vorgaben des Kunden erfüllt ✅, gemessen statt geschätzt ✅, neue Wächter mit Gegenprobe und der Pflichtfrage im Kopf ✅, Dateien höchstens 700 Zeilen ✅, keine Gedankenstriche ✅, keine Endlos-Animation ✅, `main` und `test` unberührt ✅
**Behoben während der Arbeit:**
* **Alle Messwerkzeuge sahen nie den echten ersten Aufruf einer Unterseite:** `vite preview` lieferte jeder Adresse das HTML der Startseite. Jetzt bekommt jede ihr eigenes (`vite.config.ts`).
* Am Handy mit schwachem Netz blieb der Bildschirm bis 3,9 s weiß (Befund 12). Dabei gefunden und behoben: Die drei Knöpfe oben rechts blendeten beim Übernehmen zweimal ein; der Text stand kurz in der Ersatzschrift und brach um; ein kaputter Anker in der Adresse (`#%E0`) hätte die App angehalten.
* **Schon auf der Live-Seite, hier mit behoben, für alle 30 Seiten:** Geschlossene Fragen fehlten einfachen KI-Lesern, Links aus KI-Antworten auf einen Satz und das Neuladen landeten oben auf der Seite (Befunde 14 und 15).
* 56 Verweise auf Abschnitte, die es nicht gab; Zahlen klebten für einfache KI-Leser am Nachbarwort („Dezember 20262 Min. Lesezeit“); vier Leistungsseiten verwiesen auf keinen Artikel.
* Unter 390 px Breite passte der Artikelname nicht in die Ortszeile (jetzt bis 320 px).
* Die atmenden Ringe am Auto ließen den Browser auf der Übersicht dauernd zeichnen, auch wenn das Auto gar nicht zu sehen war (30 bis 60 Bilder je Sekunde). Jetzt atmen sie, sobald das Auto ins Bild kommt, viermal, und bei jeder Rückkehr wieder. Im Leerlauf 0 bis 1 Bild. Regel dazu in `CLAUDE.md` genauer gefasst.
* **Schon auf der Live-Seite, hier mit behoben:** graue Linie an den Fotokanten bei 125, 150 und 275 Prozent; Wortmarke 84 KB groß; auf der Gutscheinseite dauerte das Gleiten zum Formular zu lange.
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch, eigenes Thema:** Die Startseite zeigt am Handy mit schwachem Netz ihr größtes Element erst nach 11,8 s (live 16,2 s, empfohlen 2,5). Alle übrigen Seiten leeren ihren fertigen Inhalt weiterhin, bis die App da ist. Weg D aus Phase 8d würde auch sie schneller machen, Vorlage ist der Wissensbereich.
2. 🟠 **Hoch, braucht die Werkstatt:** Es sind sieben kurze Artikel ohne eigene Fälle, Zahlen und Prüfvermerk (Befund 10). Vor dem Livegang müssen die Fachwörter und die neuen kurzen Texte gegengelesen sein, auch „Zum Weiterlesen“ auf vier Leistungsseiten.
3. 🟡 **Mittel:** Bildnummern B155 bis B215 gibt es nur auf diesem Branch. Bekommt `main` vorher neue Nummern, muss dieser Branch umnummerieren, nicht `main`.
4. 🟡 **Mittel:** Safari und echte Handys sind nicht geprüft, das geht erst auf der Blog-Testseite von Hand.
5. 🟢 **Gering:** `index.css` hat genau 700 Zeilen, die nächste Ergänzung braucht eine eigene Datei. Beim Teilen der übrigen Seiten erscheint weiter ein Archivfoto (R7).
