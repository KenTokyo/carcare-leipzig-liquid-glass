# Messwerkzeuge – was sie prüfen

> Kurzliste und Pflichten: `CLAUDE.md` → „Messwerkzeuge“. Hier die Einzelheiten je Werkzeug.

## Gemeinsam

- Alle brauchen aktuelles `dist/` (`npm run build`), starten `vite preview` selbst; **nie** `npm run dev` dafür
- Beim Start nennen sie den gemessenen Build (`[dist] Build vom …`) und brechen ab, wenn eine getrackte Quelldatei neuer ist als `dist/` (`scripts/lib/dist-stand.mjs`; alten Stand absichtlich messen: `CC_ALTEN_STAND_MESSEN=1`)
- `vite preview` liefert seit 2026-12-29 jeder Adresse ihr eigenes vorgerendertes HTML wie der Server im Netz (`vite.config.ts`, Plugin `cc-vorschau-wie-im-netz`; vorher bekam jede Unterseite das der Startseite)
- Ergebnisse in der Doku mit diesem Build belegen; nach jeder Korrektur **alle** Werkzeuge gegen den neuen Build, nicht nur das mit dem Befund
- `-- --gegenprobe` spielt bekannte Fehler ein und verlangt jede Meldung (wo vorhanden)
- Lagen nach jedem Bild lesen, nicht im eigenen rAF-Rückruf (`scripts/lib/bahn.mjs`; sonst Scheinsprünge, weil Lenis sich erst beim Gleiten anmeldet)
- Git Bash: Routenargumente mit `MSYS_NO_PATHCONV=1`

## `npm run kontrast`

- WCAG-AA-Kontrast im ausgelieferten HTML je Route/Breite/Textstelle; Standardfenster 1440 × 900 und 390 × 844
- `-- / --sektionen`: zusätzlich jeder Sektionskopf und jeder Schritt der gepinnten Abläufe (die vier festen Stellen treffen mobile Fotoflächen nicht sicher)
- `-- / --fenster=375x548,375x629`: misst diese Fenster statt der Standardfenster (Hero steht unter 640 px Höhe anders; dort sieht nur dieser Lauf Unterschreitungen)
- Sechs Fallen des Aufbaus im Kopf von `scripts/check-kontrast.mjs` – vor Änderungen lesen
- Wann: nach jeder Farb-, Verlaufs- oder Transparenzänderung

## `npm run akkordeon`

- Bildkarten-Akkordeons mobil (Startseite ×2, /karriere: Stellen + Mitarbeiterstimmen; Karten an `data-akk-offen`), echter Tipp, CPU 4×
- **Layout pro Bild:** hart, wenn 150–650 ms nach dem Klick ≥ 80 % der Hauptthread-Bilder ein Layout rechnen und ≥ 3 späte Layouts; normal 0–50 % bei ≤ 2 späten Layouts, Höhen-Animation 60–117 %
  - gezählt über `BeginMainThreadFrame`, nicht rAF-Rückrufe (Lenis steht im Leerlauf, beim Mitgleiten bis zu sechs je Bild)
  - unter Last teils nur 1 spätes Bild → Gegenprobe kann sie übersehen (offen als O12 in `docs/mobil-akkordeon-faq/tasks/`)
- Prüft außerdem: Animationen abseits des Compositors; Ruhelage nach Tipp und Unterbrechung
- **Getippte Karte gleitet ohne Sprung in die Mitte des freien Bereichs** (zwischen Navbar und Knopfleiste, beide `data-feste-leiste`)
- **Kein Schatten außerhalb der sichtbaren Karte** („weißes Rechteck“), **keine Tipp-Hervorhebung**
- **Bildlage der Stimmen im Streifen:** Foto bedeckt den Streifen; Augenlinie und Gesichtsmitte ≤ 1,5 px neben der Soll-Lage aus `data/stimmen.ts` (graue Ränder sieht nur dieser Pixelvergleich)
- **Maus im schmalen Fenster** (`scripts/lib/akkordeon-maus.mjs`; 900 × 800 und 393 × 851, Ausgangslage nach dem Einblenden): Darüberfahren und Klick klappen auf und gleiten mittig wie ein Tipp; **keine Kette** in Ruhe, auf dem Weg über die Streifen und beim Mausrad; danach öffnet Darüberfahren wieder; zweiter Klick auf angeschnittene offene Stimme holt sie mittig
- **Nach dem Drehen** (820 × 1180 → 1180 × 820 → zurück, ohne Neuladen): jede Karte sichtbar breit, offene am breitesten, zurück wieder senkrecht
- Hauptthread-Zeit je Bild als Hinweis
- Ausgewertet nur ab Spurstart und ab der Marke, die der Klick auf die Zielkarte setzt; ohne Marke **Messfehler (Exit 2)** statt Urteil
- `-- --gegenprobe`: Höhen-Animation, Hervorhebung, Fensterschatten, abgeschaltetes Scrollen, Maus „ohne Gleiten“, alte Kette (O8) je Ziel, Stimmen Bildmitte + Fotokasten, Desktop `flex-grow: 0`
- `-- /karriere` nur diese Route; `-- --protokoll` Zustand je Schritt, Spuren nach `output/akkordeon/`
- Wann: nach jeder Änderung an `ExpandingCardAccordion`, `Stimmen.tsx`, `akkordeonMobil.ts`, `akkordeonKarten.tsx`, `lib/freierBereich.ts`, Fotos in `data/stimmen.ts`, Lenis (`useSmoothScroll`)

## `npm run leerlauf`

- **Leerlauf jeder Route** (Smartphone 393 × 851 Touch, Desktop 1920 × 945; oben + Seitenmitte): ≤ 10 Hauptthread-Bilder in 1,5 s ohne Eingabe; bei Befund Quelle jedes rAF-Rückrufs (Datei, Zeile, Code aus `dist/`)
  - Seit 2026-12-29 wartet jede Messung bis zu 20 s, bis endliche Animationen fertig sind (grüner Punkt an „Anrufen“ während der Öffnungszeit, Ringe am Auto auf `/wissen`); vorher meldete der Besucherdurchgang werktags rund 80 Bilder und nachts keines
  - **Endlos nur `opacity`:** Eine CSS-Animation auf `transform` lässt Chrome jedes Bild im Hauptthread rechnen, sobald auf der Seite irgendein IntersectionObserver oder ein von selbst laufendes Video hängt (hier immer: Logo). Gemessen an einer Seite mit einem Ring: 47 gegen 0 Bilder je Sekunde
- **Gleiten** bei Mausrad (Desktop, /), Anker-Tipp (Smartphone, /karriere), App-Navigation (/karriere → /#leistungen): Lenis gleitet (`lenis-smooth`), ≥ 8 Zwischenlagen, kein Schritt über 35 % des Wegs, Ankunft, danach Leerlauf; erster Schritt ≤ 1,5 × Dauerschleifen-Referenz
- **Als Besucher** (seit 2026-11-30, R35): Chrome ohne Automatisierungskennung (`navigator.webdriver` false); was sich im Prüfbrowser abschaltet (heute die Öffnungsuhr, bis 2026-12-25 auch Gutschein-Pop-up und -Leiste), sieht **kein anderes Werkzeug**
  - Leerlauf: /, /karriere × Smartphone + Desktop, 4 s ohne Eingabe; hart: je ≤ 10 Hauptthread-Bilder und rAF-Rückrufe
  - Anker: /karriere → /#faq wie ein Navbar-Link; `#faq` muss bei 88 px ankommen
  - **Kein Fenster von selbst** (seit 2026-12-25): Startseite, 4,5 s nach dem Laden und nach einem Klick aufs Logo darf kein modales Fenster offen sein; das Stellen-Fenster auf /karriere ist gewollt und nicht modal
  - Messfehler (Exit 2), wenn webdriver doch true ist oder die Öffnungsuhr (`data-offen`) fehlt
  - Stand 25.12.2026 (Build 04:03): 2–7 Bilder, 0 rAF, `#faq` bei 88 px, kein Fenster. Davor mit Pfeil der Leiste 69–88 Bilder am Desktop
- `-- --gegenprobe`: rAF-Dauerschleife + springende Uhr, dazu Dauerschleife als Besucher und ein Dialog, der Lenis mitten im Anker-Sprung anhält (`#contact-termin` 400 ms nach dem Wechsel) und ein Gutschein-Fenster, das 1,8 s nach dem Laden von selbst aufgeht; `-- /route` nur Leerlauf dieser Route(n); `-- --besucher` nur der Besucherteil; `-- --basis <url>` ein Deployment statt `dist/`
- Wann: nach Änderungen an `hooks/useSmoothScroll.ts`, Lenis-Optionen, Komponenten mit eigener rAF-Schleife oder Daueranimation, an `components/gutschein/*`, an Dialogen, die Lenis anhalten, oder an allem, was sich bei `navigator.webdriver` abschaltet

## `npm run faq-mobil`

- FAQ auf **jeder** Route mit FAQ (überall dasselbe Akkordeon `FaqListe`): Frage als Knopf in `h3`, Antwort mit Text im DOM (geschlossen `hidden="until-found"`: kein Fokus, kein Vorlesen, aber der Browser findet den Satz und öffnet die Frage; im ausgelieferten HTML steht weder `hidden` noch `aria-hidden`, das prüft `check-faq-html` im `postbuild`, weil einfache KI-Leser beides wegwerfen), am Start nur Frage 1 offen
- Echter Tipp bei 45 % und 85 % der Fensterhöhe: **Nachbarn bleiben** (kein Auto-Schließen), **kein Sprung**, danach **Frage samt Antwort ganz im freien Bereich**
- Seite mit `FAQPage`-Markup ohne Akkordeon = Befund
- `-- --gegenprobe`: Auto-Schließen und abgeschaltetes Nachscrollen getrennt; `-- /route` nur diese Route
- Wann: nach Änderungen an `FaqListe`, `FAQSection`, `PageFAQ`, `styles/faq.css`, `lib/freierBereich.ts`, festen Leisten

## `npm run nav`

- Desktop-Mega-Menü: Hover, dritte Ebene je Karte gegen getippte Erwartungsliste, jede Leistung aus `data/services.ts` erreichbar, Tastatur (Fokus, Tab ins Panel, Escape)
- Mobiles Menü mit Unterebene ohne Geste
- **Mobiles Menü scrollt** je Fenster (393 × 659, auch mit 20 px Grundschrift, 360 × 560, 390 × 844 Touch; 393 × 659 und 1024 × 700 Maus): Hauptpunkte in Desktop-Reihenfolge samt „Karriere“; Menü endet über der Knopfleiste (`data-feste-leiste="unten"`); Finger, Mausrad, Trackpad scrollen bis zum letzten Link (sichtbar, treffbar); **Seite dahinter bleibt**, auch bei Rad/Wischen neben dem Menü; nach dem Schließen frei
- **Logo** in sieben Lagen (Startseite unten, mit Anker, mit offenem Menü, Unterseiten, Desktop): `/`, Seite oben, Menü zu, Seite frei
- **Gutschein-Knopf** in fünf Fällen (Aussparung am Desktop, Eintrag im mobilen Menü): sichtbar und treffbar, Fenster mit Formular geht auf, Escape schließt, Seite danach frei
- **Gutscheinseite** in drei Fenstern (393 × 659 und 360 × 640 mit Touch, 1440 × 900): „Auch als Gutschein“ öffnet das Fenster mit genau diesem Paket; auf der Gutscheinseite führt die Karte zum Formular im Seitenfluss, ohne Fenster; nichts ragt aus der Formularkarte; ohne Fahrzeuggröße kein nächster Schritt; vier Schritte bis zur Übersicht, ohne abzuschicken. Den Versand prüft `npm run test:email`
- `-- --basis <url>` misst einen anderen Stand (Bilder `output/nav-shots-basis/`, sonst `output/nav-shots/`)
- Wann: nach Änderungen an `Navbar`, `NavMegaMenu`, `data/navigation.ts`, `data/services.ts`, Höhe der Knopfleiste (`MobileStickyCTA`), Lenis

## `npm run meta`

- Title 50–60, Description 140–160 Zeichen; nach jeder Meta-Änderung

## `npm run shots`

- Bildschirmfotos je Sektionsgrenze, Desktop + mobil (Touch), **Kontaktbogen** `output/shots/kontaktbogen.html`; vor jedem Kunden-Review

## `npm run zielgruppen`

- Zielgruppenkarten der Startseite über 15 reale Fenstergrößen: Partner sichtbar (Treffertest), Mausrad erreicht Liste und Kartentext (echtes Rad), Scrollweg bis zur Überdeckung
- Wann: nach Änderungen an `TargetGroupCards`, `ZielgruppenPartner`, `styles/zielgruppen.css`, Lenis

## `npm run aussparung`

- Aktions-Aussparung oben rechts („Aufbereitung anfragen“, „Schaden melden“, „Gutschein anfragen“, ab 1024 px; bis 1714 px drei Pillen im Stapel, ab 1715 px der Gutschein als Kachel links daneben): liegt Text oder Bedienelement **dauerhaft** darunter?
- 29 Routen × 3 Fenster, Sichtbarkeit 100 % + Pixelprobe je Pille
- **Geometrie an 28 Breiten:** Lücke zum Navbar-Reiter ≥ 20 px, Beschriftungen vollständig (auch in der Höhe, die Kachel hat zwei Zeilen), Navbar-Links ≥ 12 px im Reiter, sichtbarer Text in der Ansage
- Wann: nach Änderungen an gepinnten Flächen (`position: sticky`), `AktionsAussparung`, Navbar-Höhe, Reiterbreite/Link-Abständen (`--cc-nav-*` in `styles/aussparung.css`)

## `npm run mobil`

- Jede Route bei 360/390/430 px: waagerechter Überlauf, **abgeschnittene Texte** (echte Textzeilen gegen `overflow`-Vorfahren), Trefferflächen < 24 px (WCAG 2.5.8 samt Ausnahmen), **Fußzeile** unsichtbar/unerreichbar/verdeckt
- **Einblendungen** ohne Zutun (`role="dialog"`, z. B. Stellen-Pop-up) über 30 % der Fensterhöhe oder ohne wirksamen Schließknopf
- **Erster Bildschirm:** `data-erster-bildschirm` (Vertrauensleiste im Hero) steht beim Laden ganz und unverdeckt im Fenster oder beginnt ≤ 120 px darunter, nie angeschnitten; Fenster 393 × 659, 393 × 739, 375 × 667, 375 × 629, 375 × 600, 360 × 560, 375 × 548 (Tabelle je Fenster im Bericht)
- Hinweis: Schrift unter 12 px
- Bewusster Anschnitt: `data-mobil-anschnitt="Begründung"` am Behälter
- `-- --gegenprobe` (zehn Fehler); Bericht `output/mobil/bericht.md` (Gegenprobe `gegenprobe.md`)
- Wann: nach Änderungen an Layout, Schriftgrößen, Überschriften, Fußzeile; vor jedem Mobile-Review

## `npm run cls`

- **Layout-Sprünge beim Laden** (CLS, Grenze 0,1) je Route bei 360 × 640, 390 × 844, 1024 × 700, 1366 × 657; CPU-Drosselung 4× wie Lighthouse mobil, drei Tabs parallel
- Hart ab 0,1, wenn eine Einzelmessung es bestätigt (sonst Hinweis „nur unter Last“), mit Verursacher (Element, Text)
- Ohne Drossel bleiben Timing-Fehler unsichtbar
- `-- --gegenprobe`; Bericht `output/cls/bericht.md`
- Wann: nach Änderungen an Komponenten, die nach dem ersten Bild messen oder umschalten (Fußzeile, Pop-ups, Portale), an `scripts/prerender.mjs`; vor jedem Livegang

## `npm run zeichnen`

- **Zeichenlücken:** Stellen, an denen der Browser Seiteninhalt nicht zeichnet (sieht kein anderes Werkzeug)
- Seitengrund + Fußzeile magenta, Grund von `main` türkis; jede Route in 1440 × 790 Retina, 1920 × 945, 1024 × 700 Retina, 390 × 844 durchscrollen; Aufnahme aus dem Compositor; Lücke ab 0,5 % der Fläche
- **Ebenenbaum** je Position: **Masken in Seitengröße** (gleich große Ebenen höher als drei Fenster ohne eigenen Grund = runder Beschnitt auf Glas-/Video-/`will-change`-Ebenen); hart ab 4, Hinweis ab 2; Soll 0
- **Voraussetzung:** Jede Seite hat in `main` einen eigenen Grund (`bg-white`), sonst scheint das Türkis überall durch: 32 Fehlalarme im Wissensbereich am 2026-12-29
- In einem Zug 25 bis 40 Minuten; schneller in drei Teilen nebeneinander: `-- --teil 1/3`, `2/3`, `3/3`, jeder mit eigenem Port und Ordner (`output/zeichnen/teil-1/`)
- **Eichung** vorab mit eingespieltem Altfehler; zeigt der Rechner ihn nicht als Lücke → kein Urteil (**Exit 2**). Am Windows-Rechner (Chrome 150, 2026-12-29) hinterlässt er auch keine Masken, ein Urteil gibt es nur am Mac; Seite ohne `main` (z. B. Vercel-Sicherheitsprüfung bei `--url`) ebenfalls Exit 2
- `-- --gegenprobe`, `-- --url <deployment>`, `-- --sichtbar` (echtes Fenster, echte Grafikkarte), `-- --protokoll` (Aufnahme jeder Position); Bericht `output/zeichnen/bericht.md`
- Wann: nach Änderungen an Glas (`backdrop-filter`, `.cc-liquid`), `will-change`, Videos, runden Ecken mit `overflow` an großen Behältern, `Layout`/`.site-main-shell`; vor jedem Livegang

## `npm run nummern`

- Backlog-Nummern gegen die Kundenräume; läuft im `prebuild`

## `npm run weiterleitungen`

- 301-Weiterleitungen der **alten** Website: jedes Ziel eine Route, keine Quelle eine Route, keine Ketten; jede Adresse des Altseiten-Inventars (`docs/weiterleitungen-altseite/altseite-inventar.json`) hat Regel, Datei oder begründete Ausnahme; `vercel.json` und Übergabe für Apache/nginx synchron
- `-- --gegenprobe` (11 Fehler); `-- --live [url]` prüft am Deployment jede alte Adresse auf 301 + Ziel
- Seit 2026-12-29 auch die vier alten Zweitdomains (`/relaunch_static_v1/…`); `--live https://www.carcare-center.de` ruft sie selbst auf (nur `http`)
- Liste `scripts/lib/weiterleitungen.mjs`, danach `npm run vercel-config`; Inventar neu: `npm run altseite` (nur solange die Altseite läuft)
- Wann: im `prebuild`; `--live` nach Deploy und nach DNS-Umstellung (gegen `https://www.carcare-center.de`)

## `npm run tote-dateien`

- Quelldateien ohne Weg von einem Einstieg (Importgraph über TS-Compiler, auch transitive Waisen); „BEWUSST GEPARKT“ im Kopf = genannt, nicht gezählt (`components/Jobs.tsx`); braucht **kein** `dist/`
- Wann: bevor eine Komponente als ungenutzt gilt oder gelöscht wird; nach Umbauten, die Sektionen ersetzen

## `npm run gedankenstriche`

- Gedankenstriche im ausgelieferten Text, in Titeln und Beschreibungen (Textregel 6), mit Umfeld je Fund; Wächter im `postbuild`, von Hand nach Textänderungen

## `npm run bilder`

- Jede Bildstelle mit **fester Nummer B<n>**, Ort (Seite › Sektion › Karte), Datei, Git-Datum; je Datei alle Stellen; Platzhalter; Gegenprobe gegen Ordner und Code
- Schreibt `docs/bilder/README.md` + Kontaktbogen `output/bilder/bilder-uebersicht.html`
- Wann: nach jedem Bildtausch und bevor Bildwünsche des Kunden umgesetzt werden

## `npm run wissen`

- Wissensbereich (`/wissen` + alle Artikel) im Browser, drei Teile, einzeln aufrufbar: `-- rundgang 390,1440`, `-- bedienung` (oder `wege`, `werkzeuge`, `nachschlagen`, `kopf`, `adressen`, `tausch`, `uebernahme`, `rueckkehr`, `bausteine`, mehrere mit Komma), `-- kulisse`; `ZEITEN=1` nennt die Dauer je Lauf
- **Artikelentwürfe:** `npm run wissen-entwuerfe` baut die Website samt Entwürfen nach `dist-entwuerfe/` und zeigt sie unter `http://localhost:4403/wissen` (`-- --bauen`, `-- --ansehen` einzeln). `dist/` bleibt unberührt und enthält nie einen Entwurf. Mit `WISSEN_ENTWUERFE=1` davor misst **jedes** Werkzeug diesen Ordner, z. B. `WISSEN_ENTWUERFE=1 npm run mobil`; Hochladen verweigert `bereitstellen.mjs` damit
- **Rundgang:** Ist an jeder Stelle zu sehen, in welchem Bereich und Artikel man ist? Überlauf, Trefferflächen, Schriftgröße, Kontrast aus den Bildpunkten hinter der Schrift
- **Bedienung:** Verzeichnis, Blatt am Handy, wachsendes Foto, „Zurück“ an die alte Stelle, sieben Werkzeuge, Fachwörter, Suche, Einstieg über jede Adresse (Anker, alte Anker, Schrägstrich, unbekannter Artikel), **Link auf einen Satz** (`#:~:text=`, so verlinken Google und KI-Antworten) in Wissensbereich und Leistungsseite, auch in eine geschlossene Frage, je zweimal, Wechsel von der Startseite, solange das Paket noch lädt
- **Bausteine:** die Werkzeuge der neuen Artikel (Stufen, Kurzprüfung, Checkliste, Rechnung), Erwartung aus den Artikeldateien: jeder Knopf, jede Antwort, jedes Ergebnis, und in jeder Lage Schrift mit genug Kontrast. Der Rundgang sieht nur den Anfang eines Werkzeugs; in der Frontscheibe stand deshalb zuerst Weiß auf Hellblau (1,25 statt 3, 2026-12-29)
- **Tausch und Übernahme:** Der Inhalt steht schon da, bevor die App geladen ist (`lib/erstaufbau.ts`, `scripts/lib/erst-der-inhalt.mjs`). Das Paket kommt 1,7 s zu spät oder nie: An zwölf Stellen (oben, Haken, Fragen, Fachwörter, alle sieben Werkzeuge) bleibt alles im Fenster Bild für Bild, wie und wo es war, und nichts zeichnet sich neu; das große Foto hinter dem Kopf steht schon vor der App, und sie liefert kein größeres Element nach (deren Ankunft zählte Google sonst als Ladezeit, LCP); Anker stehen vor und mit der App gleich; Neuladen und Zurück beginnen an der alten Stelle; Haken, Tastaturfokus und ein früher Tipp gehen nicht verloren; ohne App ist jeder Text zu sehen; kommt die Schrift oder das große Foto nicht, stehen Text und App trotzdem
  - Falle, wenn man Ladezeiten mit einem eigenen Server nachmisst: Er muss die Größe jeder Datei mitschicken (`Content-Length`), wie es jeder echte Server tut. Ohne sie zählte Chrome das Foto hinter dem Kopf erst mit der App (3,3 statt 1,7 s, 2026-12-29)
- **Rückkehr:** aus dem Zwischenspeicher des Browsers an dieselbe Stelle zurück, auch wenn man gleich nach dem Scrollen geht; kein Rahmen um Sprungziele; ein Doppelklick löst auf der neuen Seite nichts aus. Was nur Safari täte, wird an der Voraussetzung geprüft, nicht gesehen
- **Kulisse:** hinter jedem Foto dasselbe Foto, sichtbar, ohne Kante, auch bei 125, 150 und 275 Prozent
- Gegen eine Adresse im Netz statt gegen `dist/`: `ADRESSE=https://carcare-blog-vorschlag.vercel.app npm run wissen` (Blog-Testseite, hochladen mit `docs/blog-redesign/vorschau/werkzeug/bereitstellen.mjs`)
- Gegenprobe: `GEGENPROBE=1 npm run wissen -- rundgang 1280` und `… kulisse 1440` müssen Funde melden
- Dazu im `postbuild`: `scripts/check-wissen-html.mjs`. Jeder Satz aus `data/wissen/` steht im HTML, auch der gerade nicht sichtbare; Links, Anker, Vorschaubilder, Datum und Lesezeit stimmen; jeder Artikel ist von einer Leistungsseite verlinkt; keine Zahl klebt am Nachbarwort, wenn die Gestaltung fehlt („Dezember 20262 Min.“); kein Block halb eingeblendet, kein Werkzeug mitten in seiner Vorführung, keine Lesezeit doppelt; Wissensseiten behalten ihren Inhalt, alle anderen haben genau einen Flash-Guard; das Foto hinter dem Kopf steht im HTML und braucht keine eigene Datei; jedes Foto liegt samt Handyfassung als Datei vor (sonst `npm run wissensbilder`); **ohne Schalter steht kein Entwurf im Build**, weder seine Adresse noch mehr als drei seiner Sätze in einer Datei (`npx tsx scripts/check-wissen-html.mjs --gegenprobe`)

## `npm run lektorat`

- Text jeder Route **wie der Besucher ihn sieht** (Akkordeons + FAQ offen, Desktop + mobil, Bildtexte, Vorlesetexte, Formularfelder, Title/Description, JSON-LD) + globale Bausteine, Formulare, Suche
- Mechanische Vorprüfung gegen Duden 2024, Stilblatt, Textregeln (K/H)
- Schreibt `output/lektorat/auszuege/*.md` + `uebersicht.md` (Wörter gegen Suchindex)
- Routen einzeln `npm run lektorat -- karriere start`; nur global `-- --global`
- Wann: bei jeder Textänderung und fürs Lektorat (`docs/lektorat/`)
