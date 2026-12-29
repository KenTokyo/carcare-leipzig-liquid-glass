# Wissensbereich: acht Artikel als Entwürfe (Welle 1)

Auftrag des Users, 2026-12-29: „Ja, schreib die acht Artikel als Entwürfe“. Gehört zu Backlog 3.22 und zu Phase 9 in
[2026-12-25-blog-redesign-tasks.md](2026-12-25-blog-redesign-tasks.md). Eigene Datei, weil jene an der Grenze von 700 Zeilen steht.

⚠️ **Dieses Repo ist öffentlich.** Interne Fragen zum Kunden gehören nur in die Notizseite im Hub, nie hierher.

## Rahmen

- Geschrieben wird nur auf dem Blog-Branch. Nicht beauftragt: hochladen, pushen, `main` oder `test`.
- **Ein Entwurf darf nicht aus Versehen live gehen.** Weder `npm run build` noch `npm run blog-testseite` dürfen ihn enthalten.
- Fakten nur mit Quelle, in eigenen Worten. Aussagen über unseren Betrieb nur, wenn sie schon auf der Website stehen.
- Aussehen bleibt das abgenommene. Die sieben bestehenden Artikel bleiben, wie sie sind.
- Veröffentlicht wird ein Artikel erst, wenn die Werkstatt ihn gelesen hat und der User es sagt.

## Themen

| Nr. | Artikel | Adresse unter `/wissen/` | Bereich | Werkzeug |
|---|---|---|---|---|
| 1 | Frisch lackiert: Ab wann darf das Auto in die Waschanlage? | `frisch-lackiert-waschanlage` | Lack | Stufen |
| 2 | Vogelkot, Harz und Insekten: Wie schnell leidet der Lack? | `vogelkot-harz-insekten` | Aufbereitung | Stufen |
| 3 | Wachs, Nano oder Keramik: Was hält länger? | `wachs-nano-keramik` | Aufbereitung | Stufen, Tabelle |
| 4 | Riss im Stoßfänger: reparieren oder ersetzen? | `riss-im-stossfaenger` | Karosserie | Kurzprüfung |
| 5 | Hagelschaden: reparieren oder auszahlen lassen? | `hagelschaden-auszahlen` | Karosserie | Rechnung |
| 6 | Steinschlag in der Scheibe: reparieren oder tauschen? | `steinschlag-scheibe` | Karosserie | Kurzprüfung |
| 7 | Bordsteinschaden an der Alufelge: Was darf repariert werden? | `bordsteinschaden-alufelge` | Lack | Stufen |
| 8 | Vor dem Autoverkauf reparieren: Was lohnt sich? | `auto-vor-verkauf-reparieren` | Aufbereitung | Checkliste |

## Lösungswege

**Wo liegen die Entwürfe?**
1. In den bestehenden Dateien mit einem Feld `entwurf: true`. Die Texte stünden trotzdem im ausgelieferten JavaScript. Verworfen.
2. Auf einem eigenen Branch. Dann laufen zwei Stände auseinander, und Freigeben heißt mergen. Verworfen.
3. ✅ **Eine Datei je Artikel und eine Liste mit zwei Spalten: freigegeben und Entwurf.** Ein Schalter beim Bauen entscheidet, ob die Entwürfe
   dabei sind. Ohne Schalter fallen sie beim Bündeln ganz heraus. Freigeben heißt: den Namen von einer Liste in die andere setzen.

**Wohin wird mit Entwürfen gebaut?**
1. Nach `dist/`. Danach läge dort eine Fassung mit Entwürfen, und `npm run blog-testseite` lüde sie hoch. Verworfen.
2. ✅ **In einen eigenen Ordner `dist-entwuerfe/`.** Derselbe Schalter bestimmt den Ordner, alle Wächter und Messwerkzeuge folgen ihm.

**Vier neue Werkzeuge oder acht?** Vier: Stufen, Kurzprüfung, Checkliste, Rechnung. Der Inhalt kommt aus dem Artikel. Kurzprüfung und Dellencheck
teilen sich den Ablauf der Fragen, die Checkliste gab es schon.

---

### ✅ Phase A: Schalter, Ordner, Wächter
**Ziel:** Entwürfe sind in der echten Seite zu sehen und kommen trotzdem nie in den normalen Build.
* [x] `data/wissen/beitraege/`: Typ, Liste mit `FREIGEGEBEN` und `ENTWUERFE`, eine Datei je Artikel (106 bis 119 Zeilen)
* [x] Schalter `WISSEN_ENTWUERFE=1`, Ordner `dist-entwuerfe/`, Befehl `npm run wissen-entwuerfe`. Alle Messwerkzeuge lesen den Ordner aus `scripts/lib/dist-ordner.mjs`
* [x] Kennzeichnung „Entwurf“ in Kopf und Übersicht, `noindex` auf allen Wissensseiten dieses Builds, kein Canonical
* [x] Wächter in `check-wissen-html.mjs`: ohne Schalter kein Entwurf in `dist/`, weder Adresse noch Text. Rot gesehen mit einer untergeschobenen Datei (8 Funde), dazu 21 Gegenproben
* [x] `bereitstellen.mjs` (Blog-Testseite) verweigert den Lauf mit eingeschaltetem Schalter

**Referenzen:**
`data/wissen/beitraege/index.ts`
`scripts/wissen-entwuerfe.mjs`
`scripts/check-wissen-html.mjs`

### ✅ Phase B: Bausteine
**Ziel:** Längere Artikel mit eigenen Überschriften, Vertiefung und Quellen, ohne die bestehenden zu verändern.
* [x] optionale Namen je Abschnitt, optionale Vertiefung mit Kundenfrage als Überschrift, Tabelle (am Telefon untereinander), Quellen
* [x] Werkzeuge Stufen, Kurzprüfung, Rechnung, Checkliste mit Inhalt aus dem Artikel, dazu zwei Zeichnungen: Frontscheibe und Felge
* [x] In den Stufen steht Verbotenes mit Kreuz statt Haken. Der Satz stimmt auch ohne das Zeichen
* [x] Verzeichnis mit fünfzehn Artikeln: passt bei 1920 × 830 und größer ganz ins Fenster, bei 1280 × 720 rollt es um wenige Zeilen

**Referenzen:**
`components/wissen/werkzeuge/Stufen.tsx`
`components/wissen/werkzeuge/Fragenlauf.tsx`
`components/wissen/artikel/Vertiefung.tsx`

### ✅ Phase C: Texte
**Ziel:** Acht Artikel, jede Zahl mit Quelle.
* [x] Artikel 1 bis 8, Aufbau wie die bestehenden, dazu Vertiefung und Quellen
* [x] Fotos: nur Aufnahmen, die schon auf der Website stehen. Neun davon bekamen eine Handyfassung (`npm run wissensbilder`)
* [x] Preise nur aus `data/detailing.ts`, keine eigene Zusage zur Haltbarkeit der Keramik (Backlog 6.18), kein „geprüft von“

**Referenzen:**
`data/wissen/beitraege/hagelschaden-auszahlen.ts`
`data/wissen/beitraege/steinschlag-scheibe.ts`
`data/wissen/beitraege/bordsteinschaden-alufelge.ts`

### ✅ Phase D: Prüfen
* [x] jede Zahl gegen ihre Quelle, ein zweites Mal unabhängig vom Schreiben. Folge: alle acht Artikel berichtigt (siehe Kommentare)
* [x] Lektorat, Gedankenstriche, Meta-Längen
* [x] alle Messwerkzeuge gegen beide Builds vom 29.12.2026, Sichtprüfung an Rechner und Telefon
  * Entwürfe (13:43): `wissen` 34 Läufe, `kontrast` 8516 Textstellen, `nav` 110 von 110, `mobil`, `faq-mobil`, `cls` und `leerlauf` auf Übersicht und acht Artikeln, `lektorat` 0 K, `meta` 0, Gedankenstriche 0
  * Normaler Build (14:07): dieselben Werkzeuge und `akkordeon`, `zielgruppen`, `aussparung`, `bilder` ohne harten Befund. Der Text aller 31 bestehenden Seiten ist Wort für Wort gleich geblieben
  * `npm run zeichnen` fällt am Mac sein Urteil, unter Windows zeigt es den Fehler nicht

### ✅ Phase E: Übergabe
* [x] zurück auf den Blog-Branch, `dist/` ohne Entwürfe neu gebaut, Entwürfe am Rechner unter `http://localhost:4403/wissen` (`npm run wissen-entwuerfe`)
* [x] Anleitung zum Freigeben: im Kopf von `data/wissen/beitraege/index.ts`

**Danach:** Die Werkstatt liest die acht Texte. Freigegeben wird Artikel für Artikel, wenn der User es sagt.

## Kommentare
### Phase A und B
**Eingehalten:** unter 700 Zeilen, abgenommenes Aussehen unverändert, Inhalt im ausgelieferten HTML, neue Wächter zuerst rot gesehen, Befehle und Schalter in `docs/messwerkzeuge.md`
**Auffälligkeiten (nach Schwere), alle behoben:**
1. 🔴 Neun Fotos hatten keine Handyfassung, am Telefon wäre das Bild leer geblieben. Behoben, dazu eine Regel im Wächter (vorher 30 Funde)
2. 🟠 Die Beschriftung in der Frontscheibe war weiß auf Hellblau (1,25 statt 3). Kein Werkzeug sah das, weil alle nur den Anfang eines Werkzeugs messen. Behoben, `npm run wissen` misst jetzt jede Lage
3. 🟠 In den Stufen stand „darf nicht bearbeitet werden“ mit einem Haken davor. Jetzt mit Kreuz
4. 🟡 Bei 344 px Breite lief der Preis aus seinem Kasten, auch in den sieben alten Artikeln. Behoben
5. 🟡 Die gezeichnete Felge zeigte feine Linien vom Beschnitt. Neu gezeichnet, ohne Beschnitt

### Phase C und D
**Eingehalten:** Stilblatt und Textregeln, Antwort zuerst, Fragen als Überschriften, Zahlen mit Quelle und Lesedatum, eigene Worte
**Auffälligkeiten (nach Schwere), alle behoben:**
1. 🔴 Hagel: Grenze der Auszahlung und Abzug des Restwerts fehlten, der gemeldete Schaden bleibt auch bei Auszahlung angabepflichtig
2. 🔴 Stoßfänger: Ob vor einem Radarsensor nachlackiert werden darf, hängt vom Hersteller ab. Der erste Text war zu großzügig
3. 🟠 Frisch lackiert, Vogelkot, Versiegelung, Steinschlag, Felge, Verkauf: einzelne Aussagen enger an die Quelle gerückt
4. 🟡 Zwei Falschmeldungen in `npm run wissen` am Telefon: Der oberste Bildpunkt einer Zeile gehörte schon zur Leiste daneben. Die leeren zwei Bildpunkte oben und unten zählen nicht mehr, die Gegenprobe schlägt weiter an (49, 11 und 45 Funde)
5. 🟡 `npm run wissen` zählte beim Rückweg das ausblendende Foto ab dem Seitenaufruf statt ab dem Klick und schlug bei längerer Übersicht falsch an. Bei viel Last tippte sie außerdem auf eine Zeile, die das Verzeichnis noch gar nicht aufgeklappt hatte. Die Seite war beide Male in Ordnung, die Prüfung ist berichtigt
