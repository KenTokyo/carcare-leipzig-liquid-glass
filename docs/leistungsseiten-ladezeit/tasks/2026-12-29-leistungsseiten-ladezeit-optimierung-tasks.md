# Leistungsseiten und übrige Seiten: Funde aus dem Umbau

**Angelegt:** 2026-12-29 · **Bezug:** `docs/leistungsseiten-ladezeit/tasks/2026-12-29-leistungsseiten-ladezeit-tasks.md`
**Nummern:** `S<n>` gelten nur in dieser Datei. Es sind keine Kundenpunkte und keine Repo-Befunde `R<n>`.

### ✅ Phase 1 — Gefunden und gleich behoben
**Ziel:** Nichts aus dem Umbau bleibt liegen.

| Nr. | Schwere | Befund | Messung | Stand |
|---|---|---|---|---|
| S1 | 🟠 | Zurückgestellte Fotos weiter unten verloren ihren Platz, die Seite war vor der App kürzer | bis zu 1.234 px, wer weit unten stand, rutschte beim Tausch | ✅ behoben, sie behalten ihren Platz (`translate` statt ausblenden) |
| S2 | 🟠 | Am Ende der Seite rutschte alles, wenn die App übernahm | 166 px am Handy, 8 px am Rechner | ✅ behoben, die Höhe bleibt bis zum nächsten Bild fest (`lib/erstaufbau.ts`) |
| S3 | 🟡 | „Weiter“ im Gutscheinformular hätte vor der App die Seite neu geladen, mit der Auswahl in der Adresse | `/gutschein-fahrzeugaufbereitung-leipzig` | ✅ behoben, vor der App wird nichts abgeschickt |
| S4 | 🟡 | Am Rechner lag die Fußzeile vor der App im Seitenfluss, mit der App fest hinter der Seite | Seitenende 14 px versetzt | ✅ behoben, dieselbe Regel gilt schon vor der App. Auch auf der Startseite |
| S5 | 🟡 | Am Rechner fehlte das Foto der Fußzeile beim Tausch für ein bis zwei Bilder. Auf kurzen Seiten zählte Chrome es außerdem als größtes Element | Aufnahme Bild für Bild | ✅ behoben (`FussFoto`, `components/Footer.tsx`) |
| S6 | 🟡 | Das Foto hinter der Seite wurde mit der App ein zweites Mal gezeichnet und zählte dann als größtes Element | 6 von 6 Läufen am Handy | ✅ behoben, es beginnt schon vor der App ganz schwach und bleibt danach gleich groß |
| S7 | 🟡 | `/karriere` am Rechner: Das Foto hinter den Jobbereichen fehlte bis zur App | Bildvergleich | ✅ behoben (`components/JobCards.tsx`) |
| S8 | 🟡 | `/geschaeftskunden` am Handy: Ein Satz mit eingesetzter Zahl brach vor der App anders um als danach | 393 px, eine Zeile | ✅ behoben für alle Seiten (`scripts/lib/erst-der-inhalt.mjs`) |
| S9 | 🟠 | Bewerbung: Waren vor der App mehrere Felder ausgefüllt, blieb beim Tausch nur das erste. Auswahl und Telefonnummer waren weg | `npm run seiten -- bedienung`, Handy und Rechner | ✅ behoben (`uebernommen`, `lib/erstaufbau.ts`) |
| S10 | 🟠 | Kam die App, während das Foto hinter der Seite noch einblendete, fiel es zurück und blendete ein zweites Mal ein | von 54 auf 23 Prozent, an 10 von 76 Stellen | ✅ behoben, dieselbe Blende läuft mit derselben Uhr weiter (`blendeWeiter`) |
| S11 | 🟡 | `/kontakt#contact-termin`: Unter dem Reiter, den erst die App kennt, sprangen die Kontaktdaten | 474 px am Rechner, 721 px am Handy | ✅ behoben, der Platz füllt bis zur App das Fenster |
| S12 | 🟢 | Bei voller Last meldet Chrome in etwa einem von 25 Läufen den ersten Text nicht als größtes Element und zählt dann den der App. Der Text stand da, das zeigt die Spur | `/karriere`, 24 Läufe | ✅ geklärt. `npm run seiten` wiederholt dann, und die Mehrheit zählt |
| S13 | 🟠 | `npm run bilder` fand zwei Bildstellen nicht mehr, das Standbild unter dem Video auf `/ueber-uns` und das Foto der Fußzeile. Es hätte dafür neue Nummern vergeben | B69 und B93 weg, B216 und B217 neu | ✅ behoben (`scripts/lib/bilder-rundgang.mjs`), alle Nummern unverändert |
| S14 | 🟡 | Die leeren Kommentare aus S8 trennen Sätze, nach denen zwei Prüfungen im HTML suchen. `check-dummies.mjs` hätte einen Platzhalter mit eingesetzter Zahl übersehen, eine Gegenprobe von `check-wissen-html.mjs` brach ab | Gegenprobe „Lesezeit doppelt“ | ✅ behoben, beide lesen das HTML ohne sie |
| S15 | 🟡 | `npm run wissen` wartete auf der Fehlerseite eines unbekannten Artikels auf ein Merkmal, das es dort nicht gibt | 2 von 30 Läufen ohne Ergebnis | ✅ behoben (`scripts/lib/wissen/dienst.mjs`) |
| S16 | 🟠 | Wer wiederkommt (zweite Seite, neu geladen, zurück), sah am Rechner den Inhalt schon, bevor das Startskript die Fußzeile hinter die Seite legte. Chrome zählte das als Sprung über das ganze Fenster, obwohl ihn niemand sieht. Betraf auch Startseite und Wissensbereich | CLS 0,87, erlaubt 0,1. Gefunden über zwei Hinweise von `npm run cls` | ✅ behoben, bis dahin bleibt die Fußzeile verborgen (`textWartet`, `scripts/lib/erst-der-inhalt.mjs`). `npm run seiten` prüft es, mit Gegenprobe |
| S17 | 🟢 | `npm run seiten -- tausch --alles` vermisste auf `/fahrzeugaufbereitung-leipzig` zwei Fotos im Karussell. Sie liegen hinter seinem Rand, der Browser holt sie erst beim Weiterblättern | 1 von 450 Stellen | ✅ Prüfung berichtigt (`scripts/lib/seiten/tausch.mjs`) |
| S18 | 🟢 | Wer am Handy mit schwachem Netz auf die Startseite zurückkommt, sieht ihren Kopf manchmal schon, während das HTML noch eintrifft. Der Text steht dort unten im Fenster und rückt mit jeder weiteren Zeile nach oben | 32 Läufe: 27-mal höchstens 0,01, fünfmal 0,04 bis 0,07, erlaubt sind 0,1. Vor diesem Umbau 16 Läufe, höchstens 0,01, in anderen Messungen auch 0,04 und 0,11 | ⬜ hingenommen. Abhilfe wäre, den Kopf erst zu zeigen, wenn er ganz da ist, dann käme er später |

* [x] Alle Zeilen bis auf S18 behoben und mit `npm run seiten` geprüft.
**Referenzen:**
`lib/erstaufbau.ts`
`scripts/lib/erst-der-inhalt.mjs`
`components/Footer.tsx`
