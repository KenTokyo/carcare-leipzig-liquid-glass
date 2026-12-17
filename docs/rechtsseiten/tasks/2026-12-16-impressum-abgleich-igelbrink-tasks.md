# Impressum: Abgleich mit lackiertechnik-igelbrink.de, offene Angaben gelb

**Angelegt:** 2026-12-16, umgesetzt am 2026-12-17
**Auftrag des Users (16.12.):** „Ich möchte gerne, dass du diese offenen Punkte einmal abgleichst mit einem schon
bestehenden Impressum … Und zwar ist das die Domain lackiertechnik-igelbrink.de. Prüf das einmal bitte ab, ergänze alles,
was du findest und alles, was offen ist und markiere alles gelb, was für dich da nicht auffindbar war.“
**Backlog:** R5 (Impressum), R6 (Datenschutzerklärung)
**Vorgänger:** `docs/rechtsseiten/tasks/2026-10-23-impressum-rechtspruefung-tasks.md` (Phase 6: offene Punkte),
Mail an André `docs/rechtsseiten/2026-10-23-mail-andre-offene-punkte.md`
**Branch:** `2026-12-16-impressum-abgleich` (Worktree `C:/Users/Moham/AppData/Local/Temp/claude/ig`, auf `origin/main` 31842bd).
Der Projektordner blieb unberührt: Dort liegen seit dem 22./23.10. fremde, nicht committete Änderungen, die sich mit
`origin/main` überschneiden (`api/anfrage.ts`, `scripts/test-email.tsx`, zwei Backlog-Dateien).

**↩️ Am 17.12.2026 zurückgenommen (Wunsch des Users), in zwei Schritten, danach die Gutscheinanfrage wieder eingesetzt:**
1. Impressum („also nur was wir bezüglich des Impressums gemacht haben“): Phase 3 (`9408d2d`) per Revert (Phase 7), also
   ohne „Haftung für Inhalte“, ohne den dritten Satz bei „Haftung für Links“, ohne „Urheberrecht“ und „Bildnachweise“.
   Keine dieser Angaben verlangt § 5 DDG.
2. Datenschutzerklärung („Nee Vercel ist doch nicht richtig, da war doch mal ein Stand wo Kupper IT als Hoster genannt
   wurde“): Phase 2 (`c036b17`, `a433165`, `96f7d9c`) per Revert (Phase 8). Wieder die KUPPER IT GmbH als Hoster,
   Stand 23.10.2026, ohne Gutscheinanfrage und ohne Hoster-Schalter.
3. Gutscheinanfrage („Gutscheinanfrage wieder rein, aber ohne Vercel“): Phase 9. Felder und Absatz zur Bestätigung,
   Zahlung und Aufbewahrung wieder im Abschnitt „Anfrageformulare“, Stand 17.12.2026. Hoster bleibt KUPPER IT,
   Formularweg „an unseren Webserver“, kein Wort zu Vercel.

Das Impressum steht byte-gleich wie vor dem Abgleich (31842bd), die Datenschutzerklärung ebenso bis auf die
Gutscheinanfrage. **Das Übrige nicht ungefragt wieder einbauen.** Die Messung
(Auslieferung durch Vercel) bleibt unten dokumentiert; welcher Hoster genannt wird, entscheidet der User. Die gelben
Markierungen (Phase 4) hatte Kentokyo schon am 17.12. um 00:48 mit `5b2ffc0` von der Testseite genommen; sie stehen nur
noch in der Historie (`5e54a6f`).

---

## Gemessen am 17.12.2026 (vor dem Schreiben)

| Was | Ergebnis | Folge |
|---|---|---|
| `www.carcare-center.de` | CNAME `0bdfc1d469e7d6f7.vercel-dns-017.com`, Antwort `Server: Vercel`, `X-Vercel-Id: fra1::…`; `carcare-center.de` A `216.198.79.1` | **Die Website ist live bei Vercel.** Die Erklärung nannte die KUPPER IT GmbH als Hoster: live falsch |
| `/api/anfrage` (GET) | `X-Vercel-Id: fra1::iad1::…` | Die Formularfunktion läuft in den USA (`iad1`), keine `regions` in `vercel.json` |
| MX | `carcarecenter-de01i.mail.protection.outlook.com` | Post weiter bei Microsoft 365, Absatz stimmt |
| Nameserver | `nsa8–nsd8.schlundtech.de` | Domain weiter über KUPPER IT verwaltet |
| Cookies, Speicher | kein `Set-Cookie` auf `/`, `/gutschein`, `/karriere`; im Code nur `sessionStorage` `cc-preloader-v1`; keine Vercel-Analyse-Skripte | „Keine Cookies“ und „ein Eintrag für die Startanimation“ stimmen weiter |
| Testseite | `https://carcare-center-test.vercel.app` (Branch `test`) | Gelbe Markierungen nur dort, nicht auf `main` (= Kundendomain) |
| Vercel | Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA (Privacy Notice, gültig ab 01.06.2026); EU-US DPF zertifiziert; DPA gilt für Pro und Enterprise; Hobby nur nicht kommerziell; Laufzeit-Logs 1 Stunde (Hobby), 1 Tag (Pro), 3 Tage (Enterprise) | Tarif und Vertragspartner des Vercel-Kontos sind offen (gelb) |

## Abgleich: Impressum Igelbrink gegen unser Impressum

Quelle: `https://lackiertechnik-igelbrink.de/impressum/`, gelesen am 17.12.2026. Lackiertechnik Igelbrink ist ein anderer
Betrieb (Einzelunternehmen in Dülmen); übernommen werden nur **Bausteine**, keine Firmendaten.

| Baustein | Igelbrink | CarCare Center vorher | Ergebnis |
|---|---|---|---|
| Angaben gemäß § 5 DDG: Name, Anschrift, Vertretung | ja | ja (GmbH, Sitz, Geschäftsführer) | ✅ vorhanden |
| Telefon, E-Mail | ja | ja | ✅ |
| USt-IdNr. | ja („§ 27 a UStG“) | ja („§ 27a“) | ✅ |
| Registereintrag | fehlt (Einzelunternehmen) | Amtsgericht Leipzig, HRB 23667 | ✅ bei uns Pflicht und vorhanden |
| Kammer, Berufsbezeichnung, HwO | **fehlt** | vorhanden | ✅; „Karosserie- und Fahrzeugbauer“ weiter unbestätigt → 🟨 |
| Verbraucherstreitbeilegung (§ 36 VSBG) | **fehlt** | vorhanden | ✅ |
| Redaktionell verantwortlich (§ 18 Abs. 2 MStV) | **fehlt** | vorhanden | ✅ |
| Haftung für Inhalte | ja, **mit falschen Normen**: „§ 7 Abs. 1 DDG“ und „§§ 8 bis 10 DDG“ | fehlte | ➕ ergänzt, ohne Normzitate (siehe unten); ↩️ 17.12. zurückgenommen |
| Haftung für Links | ausführlich | zwei Sätze (Kundentext) | ➕ um die Zusage ergänzt, rechtswidrige Links umgehend zu entfernen; ↩️ 17.12. zurückgenommen |
| Urheberrecht | ja | fehlte | ➕ ergänzt, eigene Fassung; ↩️ 17.12. zurückgenommen |
| Bildquellen | Stockportale | nur KI-Verzeichnis | ➕ „Bildnachweise“ ergänzt; Urheber der Fotos und Videos → 🟨; ↩️ 17.12. zurückgenommen |
| KI-Verzeichnis | fehlt | vorhanden | ✅ |

**Warum nicht wörtlich übernommen:** Die Vorlage ist ein verbreitetes Muster, in dem nach der Umbenennung des TMG nur
„TMG“ durch „DDG“ ersetzt wurde. Im DDG regelt § 7 aber die beschränkte Verantwortlichkeit von Zugangsanbietern, § 8 den
Anspruch auf Sperrung, §§ 9 und 10 betreffen Anbieter audiovisueller Mediendienste (Inhaltsverzeichnis auf
gesetze-im-internet.de, 17.12.). Die frühere Haftungsregel der §§ 8 bis 10 TMG steht heute in Art. 4 bis 6 DSA, das Verbot
allgemeiner Überwachungspflichten in Art. 8 DSA. Falsche Normzitate wären ein neuer Fehler im Impressum; der Text kommt
deshalb ohne sie aus. Den Mustertext haben wir auch aus urheberrechtlichen Gründen nicht abgeschrieben.

## Offene Punkte vom 23.10. gegen die Vorlage

🟨 = auf der Testseite gelb markiert · 📄 = nur in der Doku (kein Seitentext). Seit dem Reset der Testseite (`5b2ffc0`,
17.12.) ist keine Markierung mehr zu sehen; die Punkte selbst bleiben offen.

| Offener Punkt | In der Vorlage? | Ergebnis |
|---|---|---|
| Handwerksrolle (Berufsbezeichnung) | nein | 🟨 „Karosserie- und Fahrzeugbauer“ im Impressum |
| Urheber der Fotos und Videos (neu durch die Vorlage) | nein (dort Stockportale) | 🟨 Bildnachweise im Impressum; ↩️ ohne Stelle, seit die Bildnachweise zurückgenommen sind |
| Datenschutzbeauftragter | nein | 🟨 Abschnitt in der Datenschutzerklärung |
| Vertrag zur Auftragsverarbeitung Hosting | nein | 🟨 jetzt **Vercel** (Tarif, Vertragspartner), nicht mehr KUPPER IT |
| Vertrag zur Auftragsverarbeitung PDR.cloud | nein | 🟨 Abschnitt Schadenmeldung |
| Speicherdauer der Logdateien | nein | 🟨 Server-Logdateien (je nach Vercel-Tarif) |
| Löschfrist Bewerbungen | nein | 🟨 „sechs Monate“ |
| Einwilligungen KI-bearbeitete Fotos (Higgsfield) | nein | 📄 |
| AGB oder Reparaturbedingungen | nein | 📄 |
| Innung (freiwilliger Satz) | nein | 📄 |
| § 37 VSBG, Profile-Links, Signatur | nein | 📄 Mail vom 23.10. |
| Kopien im netcup-Versandpostfach | nein | 📄 bei OALAB |
| Betriebshaftpflicht, redaktionell Verantwortlicher | nein | ✅ laut User am 23.10. geregelt, nicht markiert |

---

### ✅ Phase 1 — Bestand, Messung, Abgleich
**Ziel:** Vorlage lesen, Bausteine und offene Punkte vergleichen, den Live-Stand messen, bevor etwas geändert wird.
* [x] Impressum von lackiertechnik-igelbrink.de vollständig gelesen (Tabelle oben).
* [x] DDG-Inhaltsverzeichnis gegen die Normzitate der Vorlage gehalten: §§ 7 bis 10 DDG regeln anderes.
* [x] Live-Stand gemessen: Website und Formularfunktion bei Vercel, Post bei Microsoft 365, Domain über KUPPER IT.
* [x] Vercel-Angaben belegt (Anschrift, DPF, DPA nur Pro/Enterprise, Hobby nicht kommerziell, Log-Aufbewahrung).
**Referenzen:**
`pages/ImpressumPage.tsx`
`pages/DatenschutzPage.tsx`

### ↩️ Phase 2 — Datenschutzerklärung: Hosting bei Vercel (umgesetzt, am 17.12. zurückgenommen, Phase 8)
**Ziel:** Die Erklärung beschreibt den Live-Betrieb, ohne gelbe Markierung, damit der Commit allein auf `main` kann.
* [x] „Hosting und E-Mail“: Vercel Inc. mit Anschrift, Aufrufe aus Deutschland in der Regel aus Frankfurt, Formulare über eine Serverfunktion in den USA, DPF und Art. 45 DSGVO; Domain bei KUPPER IT; Microsoft 365 unverändert.
* [x] „Anfrageformulare“: Serverfunktion bei Vercel statt „unser Webserver“.
* [x] **Zusätzlich gefunden:** Die Gutscheinanfrage (OA-14, live seit November) fehlte in der Erklärung. Felder aus `data/gutschein.ts` übernommen (Pakete oder Betrag, Name, Firma, Anschrift, E-Mail, Telefon, abweichende Versandanschrift), Bestätigungsmail an die anfragende Person, keine Zahlung über die Website, Aufbewahrung der Rechnungsangaben nach Handels- und Steuerrecht.
* [x] Kopfkommentar: Hoster gemessen, alte KUPPER-IT-Angabe als überholt erklärt; Stand-Datum 17.12.2026. `tsc` grün.
**Referenzen:**
`pages/DatenschutzPage.tsx`
`data/gutschein.ts`
`api/anfrage.ts`

### ↩️ Phase 3 — Impressum: Bausteine aus der Vorlage (umgesetzt, am 17.12. zurückgenommen, Phase 7)
**Ziel:** Was die Vorlage hat und wir nicht, steht sachlich richtig in unserer Form da.
* [x] „Haftung für Inhalte“ ohne Normzitate und ohne „keine Gewähr“ (neben Preisen und Leistungsangaben).
* [x] „Haftung für Links“: Kundentext bleibt, dazu die Zusage, rechtswidrige Links umgehend zu entfernen.
* [x] „Urheberrecht“ in eigener Fassung.
* [x] „Bildnachweise“ (`#bildnachweise`): KI-bearbeitete Bilder mit Verweis aufs KI-Verzeichnis; Logos aus den Partnerlisten abgeleitet (nur Einträge mit `logo`, heute riparo) und das BVAT-Siegel aus `data/mitgliedschaften.ts`.
* [x] **Zusätzlich gefunden:** Das Gutscheinbild (`/assets/gutschein/gutschein-weihnachtsgeschenk-fahrzeugpflege-leipzig.webp`, live seit 30.11.) steht nicht in `data/bildherkunft.ts`, hat keine Plakette und keine Herkunftsmetadaten. Nach Augenschein nicht eingetragen (Regel dort); offen in Phase 4.
* [x] `tsc` grün, Impressum 309 Zeilen.
**Referenzen:**
`pages/ImpressumPage.tsx`
`data/partners.ts`
`data/mitgliedschaften.ts`

### ↩️ Phase 4 — Offene Angaben gelb (nur Testseite, eigener Commit; mit dem Reset der Testseite entfernt)
**Ziel:** Alles, was die Vorlage nicht klärt, steht sichtbar gelb an seiner Stelle und geht nicht unbemerkt live.
* [x] `data/rechtstexteOffen.ts`, Baustein `Offen` in `components/Rechtstext.tsx`, Markierungen im Impressum (3) und in der Datenschutzerklärung (5), Wächter `scripts/check-dummies.mjs` angeschlossen (`5e54a6f`, per Merge `06960be` auf `test`).
* [x] **Entfernt am 17.12. um 00:48:** Kentokyo hat die Testseite auf den Live-Stand zurückgesetzt (`5b2ffc0`, Baum gleich `main` a42a907). Auf `main` lag nie etwas davon.

### ↩️ Phase 5 — Build, Prüfer, Aufnahmen
* [x] Auf dem Stand von Phase 4 grün (Belege in der Fassung dieses Plans in `5e54a6f`); mit dem Reset gegenstandslos.

### ✅ Phase 6 — Doku, Backlog, Memory
* [x] Memory nachgezogen. Die Verweise in Vorgängerplan und Backlog (R5/R6) standen nur auf `test` und sind mit dem Reset entfallen.

### ✅ Phase 7 — Rücknahme des Impressum-Teils (17.12., Wunsch des Users)
**Ziel:** Das Impressum steht wieder wie vor dem Abgleich; die Datenschutzerklärung (Phase 2) bleibt zunächst (bis Phase 8).
* [x] Revert von `9408d2d` auf Branch `2026-12-17-impressum-zurueck` (von `origin/main` a42a907). `pages/ImpressumPage.tsx` byte-gleich mit 31842bd; keine andere Seite verweist auf `#bildnachweise` oder die übrigen Abschnitte.
* [x] Dieser Plan nicht mechanisch zurückgedreht, sondern als zurückgenommen gekennzeichnet: Abgleich und DDG-Befund bleiben als Wissen, falls das Thema wiederkommt.
* [x] `npm run build` am 17.12. um 02:55 grün: `tsc`, Nummernräume, Weiterleitungen, Prerender 30/30, FAQ 29/29, Platzhalter-Wächter ohne unbekannte, Gedankenstriche 0. Ausgeliefertes Impressum ohne „Haftung für Inhalte“, „Urheberrecht“, „Bildnachweise“ und den Zusatzsatz; „Haftung für Links“ (Kundentext) und KI-Verzeichnis bleiben. Datenschutzerklärung unverändert (Stand 17.12.2026, Vercel, Gutscheinanfrage).
**Referenzen:**
`pages/ImpressumPage.tsx`

### ✅ Phase 8 — Rücknahme der Datenschutzerklärung (17.12., Wunsch des Users)
**Ziel:** Die Erklärung nennt wieder die KUPPER IT GmbH als Hoster, wie vor dem Abgleich.
* [x] Revert von `96f7d9c`, `a433165` und `c036b17` auf Branch `2026-12-17-datenschutz-zurueck` (von `origin/main` f03b15d). `pages/DatenschutzPage.tsx` byte-gleich mit 31842bd (Stand 23.10.2026); der Code ist damit insgesamt wieder gleich 31842bd, nur die Doku weicht ab.
* [x] Mit zurück: Gutscheinanfrage (OA-14), geteilter Formularsatz, Hoster-Schalter. Die Gutscheinanfrage fehlt damit wieder in der Erklärung, wie vor dem Abgleich.
* [x] `npm run build` am 17.12. um 03:10 grün: Nummernräume, Weiterleitungen, Prerender 30/30, FAQ 29/29, Platzhalter-Wächter ohne unbekannte, Gedankenstriche 0. Ausgelieferte Erklärung: „Stand: 23.10.2026“, „hostet die KUPPER IT“, Formularweg „an unseren Webserver“, kein Vercel, keine Gutscheinanfrage. Impressum unverändert zurückgenommen.
**Referenzen:**
`pages/DatenschutzPage.tsx`

### ✅ Phase 9 — Gutscheinanfrage wieder in die Erklärung, ohne Vercel (17.12., Wunsch des Users)
**Ziel:** Die live laufende Gutscheinanfrage (OA-14) ist in der Erklärung beschrieben; Hoster und Formularweg bleiben wie gewählt (KUPPER IT, „unser Webserver“).
* [x] Aus `c036b17` und `a433165` nur die Gutschein-Teile übernommen: „oder einen Gutschein anfragen“, die Felder als eigener Satz (Pakete oder Betrag, Name, gegebenenfalls Firma, Anschrift, E-Mail, Telefon, abweichende Versandanschrift) und der Absatz zu Bestätigungsmail, Zahlung außerhalb der Website und Aufbewahrung nach Handels- und Steuerrecht. Nicht übernommen: Kopfkommentar, Hosting-Absatz und Formularweg mit Vercel.
* [x] Gegen den Code geprüft: Felder in `data/gutschein.ts`, Bestätigung an die anfragende Person in `api/anfrage.ts` (Zeile 243), kein Shop, keine Zahlung über die Website.
* [x] `STAND` auf 17.12.2026 (inhaltliche Änderung).
* [x] `npm run build` am 17.12. um 03:16 grün (Prerender 30/30, FAQ 29/29, Platzhalter-Wächter ohne unbekannte, Gedankenstriche 0). `npm run lektorat -- datenschutz`: 0 K, 4 H (dieselben langen Sätze wie vor dem Abgleich; der Formularsatz hat 44 Wörter, die Gutschein-Felder stehen in eigenem Satz). Ausgeliefert: „Stand: 17.12.2026“, „hostet die KUPPER IT“, „an unseren Webserver“, Gutscheinanfrage samt Bestätigungsabsatz, kein Vercel.
**Referenzen:**
`pages/DatenschutzPage.tsx`
`data/gutschein.ts`
`api/anfrage.ts`

---

## Kommentare

### Phase 1
**Eingehalten:** erst messen, dann schreiben ✅, nur Bausteine aus fremdem Impressum, keine fremden Daten ✅, Normzitate gegen den Gesetzestext geprüft ✅, Live-Stand von der Testseite getrennt ✅, fremde Änderungen im Projektordner unberührt ✅.
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch (live):** Die Datenschutzerklärung auf www.carcare-center.de nennt die KUPPER IT GmbH als Hoster, ausgeliefert wird aber von Vercel, und die Formulare samt Bewerbungen laufen über eine Serverfunktion in den USA. Empfänger und Drittlandübermittlung fehlen (Art. 13 Abs. 1 lit. e und f DSGVO). Phase 2 behebt das in einem eigenen Commit, der allein auf `main` kann.
2. 🟠 **Hoch:** Der Vercel-Tarif ist unbekannt. Hobby ist nur für nicht kommerzielle Nutzung erlaubt und der Vercel-DPA gilt für Pro und Enterprise. Läuft die Firmenwebsite im Hobby-Tarif, fehlen Nutzungsrecht und Auftragsverarbeitung.
3. 🟡 **Mittel:** Die Vorlage zitiert §§ 7 bis 10 DDG falsch (siehe oben); nicht übernommen.

### Phase 7
**Eingehalten:** Revert statt Umschreiben der Historie ✅, nur der Impressum-Teil (Datenschutz bleibt) ✅, Impressum byte-gleich mit dem Stand vor dem Abgleich ✅, Build mit allen Wächtern grün ✅, fremde Änderungen im Projektordner unberührt ✅.
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel:** Die Testseite hatte Kentokyo um 00:48 schon auf den Live-Stand gesetzt (`5b2ffc0`), rund sechs Minuten bevor der Vercel-Build mit den gelben Markierungen (`eae1877`) im Dashboard abgebrochen wurde. Vor jedem Push auf `test` erst `origin/test` holen.
2. 🟢 **Niedrig:** Keine Pflichtangabe betroffen: § 5 DDG verlangt weder Haftungs- noch Urheberrechtshinweise noch Bildnachweise.

### Phase 8
**Eingehalten:** Revert statt Umschreiben der Historie ✅, Stand byte-gleich mit 31842bd ✅, Plan nicht gelöscht, sondern gekennzeichnet ✅, fremde Änderungen im Projektordner unberührt ✅.
**Auffälligkeiten (nach Schwere):**
1. 🟠 **Hoch (Entscheidung des Users, nur festgehalten):** Gemessen liefert Vercel die Seite aus (Tabelle oben), die Erklärung nennt die KUPPER IT GmbH; auch der Formularweg („an unseren Webserver“) beschreibt nicht die Serverfunktion in den USA. Bleibt so, bis der User es anders entscheidet oder der Umzug zu netcup die Lage ändert.
2. 🟡 **Mittel:** Die Gutscheinanfrage (live seit November) steht wieder nicht in der Erklärung. ✅ **Behoben in Phase 9** (auf Wunsch des Users, ohne Vercel).
