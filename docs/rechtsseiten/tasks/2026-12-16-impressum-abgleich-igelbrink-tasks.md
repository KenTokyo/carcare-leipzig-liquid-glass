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

---

## Gemessen am 17.12.2026 (vor dem Schreiben)

| Was | Ergebnis | Folge |
|---|---|---|
| `www.carcare-center.de` | CNAME `0bdfc1d469e7d6f7.vercel-dns-017.com`, Antwort `Server: Vercel`, `X-Vercel-Id: fra1::…`; `carcare-center.de` A `216.198.79.1` | **Die Website ist live bei Vercel.** Die Erklärung nannte die KUPPER IT GmbH als Hoster: live falsch. Laut User (17.12.) ist Vercel nur der Übergang, Ziel ist netcup (Phase 8) |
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
| Haftung für Inhalte | ja, **mit falschen Normen**: „§ 7 Abs. 1 DDG“ und „§§ 8 bis 10 DDG“ | fehlte | ➕ ergänzt, ohne Normzitate (siehe unten) |
| Haftung für Links | ausführlich | zwei Sätze (Kundentext) | ➕ um die Zusage ergänzt, rechtswidrige Links umgehend zu entfernen |
| Urheberrecht | ja | fehlte | ➕ ergänzt, eigene Fassung |
| Bildquellen | Stockportale | nur KI-Verzeichnis | ➕ „Bildnachweise“ ergänzt; Urheber der Fotos und Videos → 🟨 |
| KI-Verzeichnis | fehlt | vorhanden | ✅ |

**Warum nicht wörtlich übernommen:** Die Vorlage ist ein verbreitetes Muster, in dem nach der Umbenennung des TMG nur
„TMG“ durch „DDG“ ersetzt wurde. Im DDG regelt § 7 aber die beschränkte Verantwortlichkeit von Zugangsanbietern, § 8 den
Anspruch auf Sperrung, §§ 9 und 10 betreffen Anbieter audiovisueller Mediendienste (Inhaltsverzeichnis auf
gesetze-im-internet.de, 17.12.). Die frühere Haftungsregel der §§ 8 bis 10 TMG steht heute in Art. 4 bis 6 DSA, das Verbot
allgemeiner Überwachungspflichten in Art. 8 DSA. Falsche Normzitate wären ein neuer Fehler im Impressum; der Text kommt
deshalb ohne sie aus. Den Mustertext haben wir auch aus urheberrechtlichen Gründen nicht abgeschrieben.

## Offene Punkte vom 23.10. gegen die Vorlage

🟨 = auf der Testseite gelb markiert · 📄 = nur in der Doku (kein Seitentext)

| Offener Punkt | In der Vorlage? | Ergebnis |
|---|---|---|
| Handwerksrolle (Berufsbezeichnung) | nein | 🟨 „Karosserie- und Fahrzeugbauer“ im Impressum |
| Urheber der Fotos und Videos (neu durch die Vorlage) | nein (dort Stockportale) | 🟨 Bildnachweise im Impressum |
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

### ✅ Phase 2 — Datenschutzerklärung: Hosting bei Vercel (live-tauglich, eigener Commit)
**Ziel:** Die Erklärung beschreibt den Live-Betrieb, ohne gelbe Markierung, damit der Commit allein auf `main` kann.
* [x] „Hosting und E-Mail“: Vercel Inc. mit Anschrift, Aufrufe aus Deutschland in der Regel aus Frankfurt, Formulare über eine Serverfunktion in den USA, DPF und Art. 45 DSGVO; Domain bei KUPPER IT; Microsoft 365 unverändert.
* [x] „Anfrageformulare“: Serverfunktion bei Vercel statt „unser Webserver“.
* [x] **Zusätzlich gefunden:** Die Gutscheinanfrage (OA-14, live seit November) fehlte in der Erklärung. Felder aus `data/gutschein.ts` übernommen (Pakete oder Betrag, Name, Firma, Anschrift, E-Mail, Telefon, abweichende Versandanschrift), Bestätigungsmail an die anfragende Person, keine Zahlung über die Website, Aufbewahrung der Rechnungsangaben nach Handels- und Steuerrecht.
* [x] Kopfkommentar: Hoster gemessen, alte KUPPER-IT-Angabe als überholt erklärt; Stand-Datum 17.12.2026. `tsc` grün.
**Referenzen:**
`pages/DatenschutzPage.tsx`
`data/gutschein.ts`
`api/anfrage.ts`

### ✅ Phase 3 — Impressum: Bausteine aus der Vorlage (live-tauglich, eigener Commit)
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

### ✅ Phase 4 — Offene Angaben gelb (nur Testseite, eigener Commit)
**Ziel:** Alles, was die Vorlage nicht klärt, steht sichtbar gelb an seiner Stelle und geht nicht unbemerkt live.
* [x] `data/rechtstexteOffen.ts`: acht Einträge, reine Daten, `istPlatzhalter: true`, je mit Seite und „bei“ (André oder OALAB); Ablauf „geklärt = drei Schritte“ im Kopf.
* [x] Baustein `Offen` in `components/Rechtstext.tsx`: `<mark>` in `bg-yellow-200`, vorläufiger Text plus Hinweis „Angabe offen: …“; der Hinweis ist von der Suche ausgenommen (`data-suche="aus"`).
* [x] Impressum (3): „Karosserie- und Fahrzeugbauer“ (Handwerksrolle), Bildnachweis „Fotos und Videos“ (Herkunft, Urheber), „Gutscheinbild“ (Herkunft).
* [x] Datenschutzerklärung (5): Datenschutzbeauftragter, Vercel-Tarif und Vertragspartner, Vertrag PDR.cloud, Speicherdauer der Logdateien (je Tarif), Löschfrist Bewerbungen.
* [x] Wächter `scripts/check-dummies.mjs`: Quelle angeschlossen (Netz 1), Wendung „Angabe offen:“ im Textnetz (Netz 2), alle neun Texte in `ANERKANNT` mit Datum und Backlog. Laut gemeldet, nicht fatal; ein neuer, nicht eingetragener Hinweis bricht den Vercel-Build.
**Referenzen:**
`data/rechtstexteOffen.ts`
`components/Rechtstext.tsx`
`scripts/check-dummies.mjs`

### ✅ Phase 5 — Build, Prüfer, Aufnahmen
**Belegt mit dem Build vom 17.12.2026, 00:14:48** (nach der Satzteilung; der Lauf davor um 00:11:19 ergab dasselbe).
* [x] `npm run build` grün: `tsc`, Prerender 30/30, FAQ-HTML 29/29, 0 Gedankenstriche. Wächter: `data/rechtstexteOffen.ts` 8 Einträge, 9 Platzhalter anerkannt und laut gemeldet, keine unbekannten; im harten Modus (`VERCEL=1 node scripts/check-dummies.mjs`) Exit 0.
* [x] Ausgeliefertes HTML: Impressum 3, Datenschutz 5 Markierungen (`data-offen`), alle Hinweise mit `data-suche="aus"` und nicht im Suchindex; „hostet die KUPPER IT“ 0-mal, Vercel-Anschrift 1-mal, falsche DDG-Zitate 0.
* [x] `npm run lektorat`: 0 K; Datenschutz 4 H (lange Sätze, alle schon in L29-12 bewertet). Der Formularsatz war durch die Gutscheinanfrage auf 67 Wörter gewachsen und ist geteilt (wieder 44, eigener Commit).
* [x] `npm run meta` 0 Befunde · `npm run mobil -- /impressum /datenschutz` 0 harte Befunde · `npm run kontrast` ohne Befund (Impressum 197, Datenschutz 202 Textstellen, auch die gelben).
* [x] Aufnahmen per Puppeteer: 7 Abschnitte mit Markierung (Impressum 390 px, Datenschutz 1440 px).
**Referenzen:**
`pages/ImpressumPage.tsx`
`pages/DatenschutzPage.tsx`
`scripts/check-dummies.mjs`

### ✅ Phase 6 — Doku, Backlog, Memory
* [x] Backlog R5 und R6 (`docs/backlog/offene-punkte-konsolidiert.md`) und Vorgängerplan (Phase 6) verweisen hierher.
* [x] Memory: Rechtsseiten auf den Stand vom 17.12., neu „Livebetrieb bei Vercel, Testseite“.

### ⬜ Phase 7 — Gelbe Angaben klären (André, OALAB)
**Ziel:** Jede gelbe Markierung wird durch den echten Text ersetzt; erst dann geht dieser Stand auf `main`.
* [ ] **André:** Handwerksrolle (Handwerkskarte) · Herkunft und Urheber der Fotos und Videos · Datenschutzbeauftragter · AV-Vertrag PDR.cloud · Löschfrist Bewerbungen.
* [ ] **OALAB:** bis zum Umzug Vercel-Tarif und Vertragspartner des Kontos (Pro nötig) · Speicherdauer der Logdateien eintragen (Vercel je Tarif, danach netcup) · Herkunft des Gutscheinbilds (mit KI erzeugt: Eintrag in `data/bildherkunft.ts`, dann Plakette am Bild).
* [ ] Nur Doku, kein Seitentext: Einwilligungen der KI-bearbeiteten Fotos (Higgsfield), AGB, Innung, § 37 VSBG, Profile-Links, Signatur, netcup-Kopien, anwaltliche Prüfung (Mail vom 23.10.).
* [ ] Je geklärter Angabe: Eintrag in `data/rechtstexteOffen.ts` löschen, Text einsetzen, `Offen` an der Stelle entfernen, Zeile in `ANERKANNT` löschen; mit der letzten auch „Angabe offen:“.

### ⬜ Phase 8 — Umzug zu netcup (vorbereitet)
**Ziel:** Beim Umzug ändert sich die Erklärung mit einer Zeile, und der Umzug bricht weder Formulare noch Weiterleitungen.
**Anlass:** User am 17.12.: „Die Seite wird aber auf Netcup bald liegen, vercel ist nur gerade ein Test“. Bis dahin muss
Vercel in der Erklärung stehen: Die Domain zeigt auf Vercel, echte Besucher und Anfragen laufen dort durch.
* [x] Schalter `HOSTER` in `pages/DatenschutzPage.tsx` (Commit `96f7d9c`): Hosting-Absatz und Formularweg je Hoster, netcup-Fassung ohne Standortangabe. Steht auf `'vercel'`.
* [ ] **Formularfunktion bei netcup:** `/api/anfrage` ist eine Node.js-Funktion (nodemailer, SMTP-Zugangsdaten als Umgebungsvariablen). Ein netcup-Tarif mit Node.js oder ein Server, sonst eine PHP-Fassung. Ohne das kommen nach dem Umzug keine Anfragen, Bewerbungen und Gutscheinanfragen an (wie O1 vom 04.10. bei KUPPER IT).
* [ ] **Weiterleitungen und Header:** Die 52 Weiterleitungen und die Cache-Regeln stehen heute in `vercel.json`. Für Apache und nginx liegt die Übergabe fertig in `docs/weiterleitungen-altseite/uebergabe/` (R22); nach dem Umzug `npm run weiterleitungen -- --live https://www.carcare-center.de`.
* [ ] **Vertrag:** Wer schließt den netcup-Vertrag (CarCare Center oder OALAB)? Vertrag zur Auftragsverarbeitung mit netcup.
* [ ] **Umstellen:** DNS bei KUPPER IT auf netcup, dann messen (DNS, Antwort-Header, Formular einmal senden), erst danach `HOSTER = 'netcup'`, Stand-Datum, Speicherdauer der Logdateien bei netcup erfragen und eintragen, die gelben Vercel-Hinweise entfernen.

---

## Commits und Weg auf die Seiten

| Commit | Inhalt | Ziel |
|---|---|---|
| `c036b17` | Datenschutz: Hosting bei Vercel, Formulare über Serverfunktion in den USA, Gutscheinanfrage | **main** (berichtigt den Live-Stand) |
| `9408d2d` | Impressum: Haftung für Inhalte, Urheberrecht, Bildnachweise | main |
| `a433165` | Datenschutz: langer Satz geteilt | main |
| `96f7d9c` | Datenschutz: Hoster-Schalter Vercel/netcup | main |
| oberster Commit des Branches | Gelbe Markierungen, Datenbaustein, Wächter, Doku | **nur test** (`carcare-center-test.vercel.app`) |

Die vier ersten Commits tragen keine Markierung und können allein auf `main`; `test` liegt auf GitHub zwei
„zurückgesetzt“-Commits vor `main` und braucht beim Push einen Merge. Der Branch wurde am 17.12. einmal neu geordnet
(der Schalter vor die Markierungen); der frühere Markierungs-Commit `ec64e9b` ist dadurch ersetzt.

---

## Kommentare

### Phase 1
**Eingehalten:** erst messen, dann schreiben ✅, nur Bausteine aus fremdem Impressum, keine fremden Daten ✅, Normzitate gegen den Gesetzestext geprüft ✅, Live-Stand von der Testseite getrennt ✅, fremde Änderungen im Projektordner unberührt ✅.
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch (live):** Die Datenschutzerklärung auf www.carcare-center.de nennt die KUPPER IT GmbH als Hoster, ausgeliefert wird aber von Vercel, und die Formulare samt Bewerbungen laufen über eine Serverfunktion in den USA. Empfänger und Drittlandübermittlung fehlen (Art. 13 Abs. 1 lit. e und f DSGVO). Phase 2 behebt das in einem eigenen Commit, der allein auf `main` kann.
2. 🟠 **Hoch:** Der Vercel-Tarif ist unbekannt. Hobby ist nur für nicht kommerzielle Nutzung erlaubt und der Vercel-DPA gilt für Pro und Enterprise. Läuft die Firmenwebsite im Hobby-Tarif, fehlen Nutzungsrecht und Auftragsverarbeitung.
3. 🟡 **Mittel:** Die Vorlage zitiert §§ 7 bis 10 DDG falsch (siehe oben); nicht übernommen.

### Phase 2
**Eingehalten:** jede neue Aussage gemessen oder belegt (DNS, `X-Vercel-Id`, Vercel Privacy Notice, Formularcode) ✅, live-taugliche Änderung ohne Markierung in eigenem Commit ✅, Stand-Datum ✅, Normzitate mit geschütztem Leerzeichen ✅.
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch (behoben, live erst mit dem Push):** Hoster falsch, siehe Phase 1.
2. 🟠 **Hoch (behoben, live erst mit dem Push):** Die Gutscheinanfrage (OA-14) ging im November live, ohne dass die Erklärung sie nannte.
3. 🟡 **Mittel (offen, Empfehlung):** Das Gutscheinformular verlangt eine Pflicht-Einwilligung („Ich bin einverstanden …“). Die Erklärung stützt Anfragen auf Art. 6 Abs. 1 lit. b DSGVO, die übrigen Formulare zeigen seit 04.10. nur einen Hinweis. Eine erzwungene Einwilligung macht die Verarbeitung ohne Not widerruflich. Empfehlung: Hinweis statt Kästchen. Nicht geändert, weil es eine andere Aufgabe (OA-14) und ein laufendes Verkaufsformular betrifft.

### Phase 3
**Eingehalten:** nur Bausteine übernommen, eigene Fassung ✅, keine falschen Normzitate ✅, Logos aus den Datenquellen statt von Hand ✅, unter 700 Zeilen (Impressum 314) ✅.
**Auffälligkeiten:** 🟠 **Hoch (offen):** Das Gutscheinbild ist seit 30.11. live ohne Herkunftseintrag und ohne Plakette. Wirkt KI-erzeugt; ist es das, fehlt die Kennzeichnung nach Art. 50 KI-VO und der Projektregel.

### Phase 4
**Eingehalten:** bestehenden Wächter erweitert statt neuen gebaut ✅, Hinweise von der Suche ausgenommen ✅, Kontrast gemessen ✅, Ablauf „geklärt“ an Daten, Baustein und Wächter beschrieben ✅.
**Pflichtfrage CLAUDE.md (was besteht, ohne in Ordnung zu sein?):** (1) Gelangen die Markierungen auf `main`, baut auch dort alles grün, denn sie sind anerkannt; Schutz bietet nur der Ablauf (erst `test`) und die laute Meldung bei jedem Build. (2) Entfernt jemand den Baustein an einer Stelle, lässt aber den Datensatz stehen, meldet der Wächter weiter „anerkannt“, obwohl die Seite nichts mehr zeigt; erst wenn alle Hinweise weg sind, bricht die Zeile „Angabe offen:“ als verrottet den Build.

### Phase 5
**Eingehalten:** alle betroffenen Werkzeuge gegen denselben Build, nach der Satzteilung erneut ✅, harter Wächtermodus geprüft ✅, kein `npm run dev` ✅.
**Auffälligkeiten:** keine weiteren.
