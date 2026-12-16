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

### ⬜ Phase 4 — Offene Angaben gelb (nur Testseite, eigener Commit)
**Ziel:** Alles, was die Vorlage nicht klärt, steht sichtbar gelb an seiner Stelle und geht nicht unbemerkt live.
* [ ] `data/rechtstexteOffen.ts` (reine Daten, `istPlatzhalter: true`) und Baustein `Offen` in `components/Rechtstext.tsx`.
* [ ] Markierungen im Impressum (2) und in der Datenschutzerklärung (5).
* [ ] Wächter `scripts/check-dummies.mjs`: Quelle angeschlossen, Wendung „Angabe offen:“ im Textnetz, alle Einträge in `ANERKANNT` (laut gemeldet, nicht fatal; ein ungemeldeter neuer bricht den Vercel-Build).

### ⬜ Phase 5 — Build, Prüfer, Aufnahmen
* [ ] `npm run build`, Ausgabe des Wächters, ausgeliefertes HTML.
* [ ] `npm run lektorat -- impressum datenschutz`, `npm run mobil -- /impressum /datenschutz`, `npm run kontrast` je Route (Gelb!), `npm run meta`.
* [ ] Aufnahmen der markierten Stellen.

### ⬜ Phase 6 — Doku, Backlog, Memory
* [ ] Vorgängerplan Phase 6 und Backlog R5/R6 verweisen hierher; Memory nachziehen.

---

## Kommentare

### Phase 1
**Eingehalten:** erst messen, dann schreiben ✅, nur Bausteine aus fremdem Impressum, keine fremden Daten ✅, Normzitate gegen den Gesetzestext geprüft ✅, Live-Stand von der Testseite getrennt ✅, fremde Änderungen im Projektordner unberührt ✅.
**Auffälligkeiten (nach Schwere):**
1. 🔴 **Kritisch (live):** Die Datenschutzerklärung auf www.carcare-center.de nennt die KUPPER IT GmbH als Hoster, ausgeliefert wird aber von Vercel, und die Formulare samt Bewerbungen laufen über eine Serverfunktion in den USA. Empfänger und Drittlandübermittlung fehlen (Art. 13 Abs. 1 lit. e und f DSGVO). Phase 2 behebt das in einem eigenen Commit, der allein auf `main` kann.
2. 🟠 **Hoch:** Der Vercel-Tarif ist unbekannt. Hobby ist nur für nicht kommerzielle Nutzung erlaubt und der Vercel-DPA gilt für Pro und Enterprise. Läuft die Firmenwebsite im Hobby-Tarif, fehlen Nutzungsrecht und Auftragsverarbeitung.
3. 🟡 **Mittel:** Die Vorlage zitiert §§ 7 bis 10 DDG falsch (siehe oben); nicht übernommen.
