# Offene Punkte, konsolidiert

**Stand:** 2026-09-06, gegen den Code nachgezogen am **2026-09-07**; **2026-10-06** (Statusabgleich mit dem User: R7, R9, R11, R12 und Partnerlogos abgehakt, bei R7 zeigt der Code noch das Stockfoto — `docs/backlog/tasks/2026-10-06-statusabgleich-user-tasks.md`); **2026-10-03** (R15 erledigt: Herkunft aller Fotos geklärt — `docs/backlog/tasks/2026-10-03-bildtausch-und-plaketten-tasks.md` (Phase 4)); **2026-09-25** (Schleife 5 aus dem Meeting mit André — `docs/backlog/schleife-5.md`); **2026-09-23** (R18 erledigt — `docs/betriebsvideo/tasks/2026-09-23-bereichsvideos-tasks.md`); **2026-09-14** (2.1, 2.3, 4.2, 4.18 erledigt — `docs/schleife-2-4-karten-ablauf-flaeche/`); **2026-09-16** (Kundenentscheidungen: R13 erledigt, R12 ruht, R9 für Schäden gelöst, Partnerlogos teilweise — `docs/preise-partner-schadenlink/`); **2026-09-17** (R14 erledigt — `docs/zielgruppen-partner-sichtbarkeit/`; danach Abgleich nach dem Pull, mit Gesamtliste — `docs/backlog/tasks/2026-09-17-abgleich-offene-punkte-tasks.md`); **2026-09-21** (Fotolieferung eingebaut: R2, R16, 3.8 und sieben weitere Fotopunkte erledigt, R17 und R18 neu — `docs/bilder/tasks/2026-09-21-bildtausch-lieferung-september-tasks.md`); Abschnitt 1 und 3 am

**Statusabgleich 2026-10-14 (User):** R3, R4 und 1.26 erledigt. Eine eigene Seite „Versicherungen & Agenturen“
wird nicht gebraucht (Vorgabe aus dem Juli damit hinfällig). 5.42 bleibt offen, 5.21 kommt beim Mobile-Check dran.
**Mobile-Check 2026-10-15:** 5.21 umgesetzt (`docs/mobile-check/tasks/2026-10-14-mobile-check-tasks.md`), damit auch
die Footer-Icons entschieden (sichtbar, gemessen ab 5,35 : 1). Zähltabelle unten um den 14. und 15.10. nachgezogen.
**2026-09-10** (Netcup-Versand, Videos — `docs/backlog/tasks/2026-09-10-abgleich-offene-aufgaben-tasks.md`);
Abschnitt 1 und 2 am **2026-09-10** mit den Antworten aus **Schleife 4** (`schleife-4.md`, 4.1–4.21)

> **Neu: Schleife 5** (Meeting mit André, 2026-09-25) — 44 Punkte in `docs/backlog/schleife-5.md`, dort geführt.
> Übernommen wird hier nur, was Schleife 5 an Punkten dieser Datei ändert: R1 (letztes Jahr), R4, R5 (Telefon),
> R9 (Bewerbung), R10 (Empfänger), R15 (neun Dateien), Partnerlogos (VW, Audi); **1.18/2.26** und der
> Stimmen-Teil von **1.26** sind in Schleife 5 aufgegangen. ⚠️ **Livegang in KW 40 geplant — R5 und R6
> wurden im Meeting nicht besprochen.**

> **Neu: Schleife 4** (Feedbackliste von André, 2026-09-10) — 21 Punkte mit **originaler** Nummerierung in
> `docs/backlog/schleife-4.md`. Sie werden dort geführt, nicht hier. Diese Übersicht übernimmt nur, was
> Schleife 4 an Punkten dieser Datei **beantwortet**: R1 (fast vollständig), R4, R5, 1.18/2.26 (teilweise),
> dazu der neue Repo-Befund **R13**.
**Quellen:** `docs/backlog/schleife-1.md`, `schleife-2.md`, `schleife-3.md`,
`nicht-relevant.md`, alle Optimierungspläne aus Paket A–E, die
Task-Dateien mit offenen Kästchen, sowie die während Schleife 1 entstandenen Befunde.
**Methode:** Jeder offene Punkt wurde **gegen den Code geprüft**, nicht aus der
Dokumentation übernommen — mehrere Kästchen waren veraltet (siehe Abschnitt 4).

---

## ✅ Erledigt: Nummernkollision aufgelöst

**Am 2026-09-06 hat der Kunde die vollständige Aufgabenliste geliefert**
(`docs/backlog/quelle/2026-09-06-alle-schleifen.csv`, 103 Einträge). Schleife 2 und 3
liegen seitdem im Repo: `schleife-2.md` (2.1–2.27) und `schleife-3.md` (3.1–3.37).
Beide bisher toten Verweise lösen sich wortgenau auf — **2.26** ist die
Zusatzleistungsliste, **3.17** ist „Formularbau zuletzt".

Dadurch wurde sichtbar, dass **zwölf Nummern doppelt belegt** waren: Sie waren hier im
Repo für eigene Befunde vergeben worden, existieren beim Kunden aber mit anderer
Bedeutung. Fünf davon kollidierten hart — darunter die zwei Punkte, die André als
Livegang-Blocker kennt.

**Am 2026-09-06 umbenannt.** Die Kundennummern bleiben unangetastet; die repo-lokalen
Befunde tragen jetzt das Kürzel `R<n>` („Repo-Befund"), das mit keinem Nummernraum des
Kunden kollidieren kann. 207 Nennungen in 36 Dateien.

### Zuordnung alt → neu

| neu | vorher belegt | Inhalt des Repo-Befunds | beim Kunden bedeutet die alte Nummer |
|---|---|---|---|
| **R1** | ~~1.27~~ | Meilensteine für den Zeitstrahl | *nichts — Schleife 1 endet bei 1.26* |
| **R2** | ~~1.28~~ | Eigene Bildmotive Leasingrückgabe/Außen | *nichts* · **doppelt mit 2.14/2.15** |
| **R3** | ~~1.29~~ | Erklärtexte für die sieben Leistungsseiten | *nichts* |
| **R4** | ~~3.32~~ | Ausbildung bestätigen + Eckdaten | Ausbildungsstellen klären — **dasselbe Thema**, zufällig |
| **R5** | ~~3.33~~ | 🔴 **Impressumsangaben vervollständigen** | Bilder-Upload im Formular: finales Go |
| **R6** | ~~3.34~~ | 🔴 **Datenschutzerklärung schreiben** | reparatur.info / PDR Cloud: wird das genutzt? |
| **R7** | ~~3.35~~ | Echtes Vorschaubild statt Stockfoto | Preisdarstellung Zusatzleistungen |
| **R8** | ~~3.36~~ | Reparaturseiten führten ins falsche Formular | Slogan-Wortlaut festlegen |
| **R9** | ~~3.37~~ | Anhänge mitsenden | „Bildtechnisch noch was ändern" |
| **R10** | ~~3.38~~ | 🔴 **Zugangsdaten für den Formularversand** | *nichts — Schleife 3 endet bei 3.37* |
| **R11** | ~~3.39~~ | Felder der übrigen Formularvarianten datengetrieben | *nichts* |
| **R12** | ~~3.40~~ | Feldliste der Schadenmeldung durchgehen | *nichts* |

### Für die Kundenkommunikation

**Die drei Livegang-Blocker waren André unter 3.33, 3.34 und 3.38 genannt worden** —
Nummern, unter denen er in seiner Liste etwas anderes findet. Sie heißen jetzt
**R5**, **R6** und **R10**. Beim nächsten Kontakt die Punkte **im Klartext** benennen
(Impressum, Datenschutz, Zugangsdaten) statt über eine Nummer; bei drei Punkten ist das
kürzer als jede Nummernerklärung.

### Regel ab jetzt

Eigene Befunde bekommen **immer** ein `R`-Kürzel, nie eine freie `x.y`-Nummer. Steht
auch in `CLAUDE.md`. Ein Wächter prüft das bei jedem Build:
`scripts/check-nummernraeume.mjs`.

### Zwei R-Befunde doppeln Kundenpunkte

* **R2** deckt sich inhaltlich mit **2.14** („Leasingrückgabe braucht ein eigenes Bild")
  und **2.15/3.29** (Innenaufbereitung: kein Transporter). Bei der Fotoanforderung als
  **ein** Punkt behandeln, sonst wird dieselbe Lieferung zweimal angefragt.
* **R4** und der echte **3.32** meinen beide die Ausbildungsfrage. R4 ist die
  Zulieferliste dazu (Beginn, Dauer, Voraussetzungen), 3.32 die Grundsatzfrage.

### Ein Punkt widerspricht einer bereits getroffenen Entscheidung

**2.23** verlangt „Unfallinstandsetzung → Weiterleitung zu PDR Cloud / reparatur.info,
kein eigenes Formular". Gebaut wurde am 2026-09-05 das Gegenteil: ein vollwertiges
Schadenformular im Haus. **Am 2026-09-06 von Oalab als bewusste Entscheidung
bestätigt** — bleibt vorerst so, wird im Nachgang angepasst. Hängt zusätzlich an der
offenen Kundenfrage **3.34** (wird reparatur.info überhaupt genutzt?).

---

## 1. 🔴 Blockiert den Livegang (3)

> **Audit 2026-10-16** (Livegang-Liste mit dem User): drei neue Repo-Befunde **R22** (Weiterleitungen der Altseite),
> **R23** (Layout-Sprung der Fußzeile) und **R24** (404-Seite), alle gemessen. Dazu R7: `og:image` und JSON-LD zeigen
> weiter das Unsplash-Foto (Zeile in Abschnitt 2). Reihenfolge laut User: Blocker nach und nach, begonnen mit R22.
> Bei R23 am selben Abend gefunden: **R28** (Pop-up-Rest auf `/karriere`).

> **Wichtig für die Einordnung:** Was hier deployt wird, geht **nur in die
> Preview-Umgebung** (`carcare-center.vercel.app`), in der die Zwischenstände mit dem
> Kunden besprochen werden. Unter `www.carcare-center.de` läuft weiterhin der alte
> Auftritt. Diese drei Punkte blockieren den **späteren echten Livegang** — sie halten
> weder ein Deployment noch die Weiterarbeit auf. Fehlende Rechtstexte werden markiert
> und als „zu hinterlegen" ausgewiesen, nicht abgewartet.
>
> **Stand 2026-09-25:** Der Livegang ist für die Woche ab 28.09.2026 geplant (Schleife 5, 5.1). Damit ist
> „zum Schluss" (Entscheidung 2026-09-16) erreicht — R5 und R6 müssen jetzt kommen.


| Nr. | Bereich | Aufgabe | Verantwortlich | Blocker | Status |
|---|---|---|---|---|---|
| **R5** | Recht | **Impressumsangaben vervollständigen.** Vier Angaben fehlen: Telefonnummer (Altseite nennt zwei), Handwerkskammer, gesetzliche Berufsbezeichnung samt Verleihungsstaat, Erklärung zur Verbraucherstreitbeilegung | André | § 5 DDG; Kammer-Angaben fehlen **auch auf der Altseite** | offen · **Berufsbezeichnung geliefert** (4.11: „Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk"), Rest fehlt; siehe R13 · **Zeitpunkt: zum Schluss** (Entscheidung User 2026-09-16) · **Telefon geklärt 2026-09-25:** 0341 261 77 90, die zweite Nummer ist das Fax und entfällt (5.30) · ⚠️ **Livegang in KW 40 geplant (5.1): „zum Schluss" ist jetzt** · 2026-09-27: Telefon im Impressum eingetragen, Fax entfernt (5.30) · **2026-09-28 (Schleife 6):** Handelsregister und USt-ID der alten Seite gelten (André: „Ja, die passt"), die alte Nummer mit 29620 nicht mehr nennen; Ali schickt André den Impressumstext als Word-Datei, vorher Prüfung auf bedenkliche Stellen · **2026-10-04:** Firmendaten vom User bestätigt und eingetragen (Rechtsform GmbH, Sitz Leipzig, Geschäftsführer, HRB). Aus seinem Block bewusst **nicht** übernommen: Tel. 222 96 20 und Fax (Entscheidungen 25./28.09.) und „USt-IdNr. DE 231/106/12214“ (Format einer Steuernummer, André hat am 28.09. die USt-ID der Altseite bestätigt). KI-Verzeichnis im Impressum (6.21). **Später am 04.10. auf Anweisung des Users ergänzt:** Handwerkskammer zu Leipzig, Berufsbezeichnung „Karosserie- und Fahrzeugbauer, Maler und Lackierer“ (aus 4.11 abgeleitet, ⚠️ gegen die Handwerksrolle prüfen), Deutschland, HwO; § 36 VSBG „nicht bereit und nicht verpflichtet“ (⚠️ anders, falls Innungsbetrieb mit Kfz-Schiedsstelle). Damit stehen alle Angaben (`docs/rechtsseiten/tasks/2026-10-04-impressum-datenschutz-ki-tasks.md`) · **2026-10-23 Rechtsprüfung:** jede Angabe gegen § 5 DDG, § 36 VSBG, § 18 Abs. 2 MStV und die DL-InfoV geprüft, USt-IdNr. in VIES gültig. Ergänzt: Link zur Kammer, „Redaktionell verantwortlich“ (André Bosse). Berichtigt: Eine Kfz-Schiedsstelle ist keine Verbraucherschlichtungsstelle, der VSBG-Satz bleibt auch für einen Innungsbetrieb; Wortlaut „KI-bearbeitet“ im KI-Verzeichnis. Offen beim Kunden: Handwerksrolle; Betriebshaftpflicht (DL-InfoV) und Person nach MStV laut User geregelt (`docs/rechtsseiten/tasks/2026-10-23-impressum-rechtspruefung-tasks.md`, Phase 6). **2026-10-23 (User, „ganz wichtig“):** Berufsbezeichnung „Fahrzeuglackierer“ statt „Maler und Lackierer“, im Impressum sofort berichtigt |
| **R6** | Recht | **Datenschutzerklärung schreiben.** `/datenschutz` ist ein Gerüst. Faktenblatt liegt bereit, mit technischem Nachtrag vom 2026-09-08 | André + Datenschutz&shy;beauftragter | muss den **laufenden** Datenfluss nennen: Vercel (USA) und Netcup-SMTP über ein Postfach auf `oalab.de` mit Weiterleitung an `carcare-center.de` — ~~Resend~~ ist seit 2026-09-08 nicht mehr im Spiel. **Dringlicher geworden:** Der Versand ist scharf, die Erklärung fehlt | offen · **Zeitpunkt: zum Schluss** (User 2026-09-16) · **neues Pflichtthema:** Schadenmeldung über reparatur.info — Verarbeitung im Auftrag, Faktenblatt Abschnitt 3a. Reine Partnerlinks brauchen **keinen** Abschnitt (geprüft 2026-09-16) · ⚠️ **Livegang in KW 40 (5.1)** · neu zu nennen: Bewerbungsunterlagen als Anhang (5.29) · **2026-09-28 (Schleife 6):** Matomo mit KUPPER IT klären (6.20); allgemeiner KI-Hinweis (6.21) · 🟨 **2026-10-04: Volltext steht** auf `/datenschutz` (kein Gerüst mehr, `noindex` entfernt, in der Sitemap): Hoster laut User **KUPPER IT GmbH** (Website, Domain, Postfächer; Vercel nur Vorschau, ⚠️ Formularversand muss beim Umzug mit), netcup, reparatur.info, Bewerbungen, Matomo „unter Vorbehalt“ (6.20), KI bei Bildern (6.21). Einwilligung der Personen auf KI-bearbeiteten Fotos bestätigt (User 04.10.). **Offen:** Bestätigung DSB-Postfach, AV-Verträge (KUPPER IT, netcup, PDR.cloud), anwaltliche Prüfung vor dem Livegang · **2026-10-23:** Matomo-Abschnitt entfernt (User: „Matomo wird erstmal rausgenommen“). **Die Postfächer liegen bei Microsoft 365** (MX), nicht bei KUPPER IT: „Hosting und E-Mail“ berichtigt, Microsoft als Empfänger mit Hinweis auf das Data Privacy Framework. KI-Abschnitt nennt nur Engine und Hersteller, Bewerbungen stützen sich zuerst auf Art. 6 Abs. 1 lit. b DSGVO, Stand 23.10.2026. Neu offen: AV-Vertrag mit OALAB (Versandpostfach, Kopien abschalten), Speicherdauer der Logdateien bei KUPPER IT |
| **R10** | Technik / Recht | **Zugangsdaten für den Formularversand** in Vercel hinterlegen | ~~André~~ OALAB | ~~hängt an R6~~ — **Reihenfolge gekippt:** Freischaltung erfolgte vor R6 | ✅ **hinterlegt 2026-09-08** (Netcup-SMTP statt Resend, 7 Secrets, nur Production; am 2026-09-10 geprüft: `/api/anfrage` → `bereit: true`). **2026-10-22 live gesendet** (carcare-center.vercel.app, echtes Formular per Puppeteer, André vorab informiert, Antwortadresse `funktionstest@example.com`): Termin `CC-1022-6QR23` (23:35:30), Geschäftskunden `CC-1022-2YPTT` (23:35:44), Bewerbung mit PDF `CC-1022-2EAPV` (23:35:58); alle drei HTTP 200, SMTP angenommen. **2026-10-23:** Die Bewerbung kam laut User bei **info@** an statt bei bewerbung@. Ursache: `ANFRAGE_EMPFAENGER_BEWERBUNG` fehlte im Produktions-Deployment; der Code fällt dann absichtlich auf info@ zurück. Das Postfach bewerbung@carcare-center.de ist auf der Altseite (/karriere) öffentlich genannt. `/api/anfrage` meldet zusätzlich `bewerbungspostfach: true/false` (auf `main` seit 2026-12-25). ✅ **Empfang bestätigt 2026-10-23** (User): Termin bei info@, Geschäftskunden bei abosse@. Das Vercel-Projekt `carcare-center` liegt im Team `kentokyos-projects` (Konto KenTokyo), nicht im OALAB-Team; das dortige Projekt „carcare“ (carcare-coral.vercel.app) ist ein altes, anderes. **Noch am 2026-10-23** Variable in Vercel (Production) gesetzt, neu ausgerollt und mit `CC-1023-A9EMM` nachgetestet (`docs/formulare/2026-10-23-bewerbung-postfach.md`). **Offen:** André bestätigt den Eingang bei bewerbung@. ~~Live-Test der **drei** Formulararten mit eigenem Versand~~ (Schaden läuft seit 2026-09-16 über reparatur.info) + Empfangsnachweis der Weiterleitungen (`docs/netcup-email/tasks/2026-09-08-netcup-email-tasks.md`, Phase 3) · Empfänger am 2026-09-25 von André bestätigt (Geschäftskunden an seine Adresse, Aufbereitung an info@) |
| **R22** | Technik / SEO | **Weiterleitungen der alten Adressen.** Die Altseite hat 48 Seitenadressen und 6 verlinkte PDFs; auf der neuen Seite antworteten alle mit 404 (gemessen 2026-10-16, z. B. `/jobangebote.html`). Beim Livegang auf derselben Domain gingen Rankings, Lesezeichen und Fremdlinks verloren | OALAB | für die echte Domain: Hosting-Entscheidung (Vercel oder KUPPER IT) | ✅ **umgesetzt und live geprüft 2026-10-16** (Push 19:12, `npm run weiterleitungen -- --live` gegen die Vorschau: 52 von 52 Adressen 301 aufs richtige Ziel, Ziele 200, EU-PDF 200). Rund um die DNS-Umstellung bleibt Optimierung O2 (Inventar neu, bei KUPPER IT die Übergabe einspielen, Live-Prüfung gegen die echte Domain), siehe `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md`. Umgesetzt wurden: 52 Weiterleitungen (301) aus einer Liste (`scripts/lib/weiterleitungen.mjs`), Zuordnung nach Inhalt, vier Fälle vom User entschieden; EU-Projektbeschreibung `/images/EU_POS.pdf` bleibt unter ihrer Adresse und ist im Förderhinweis verlinkt; Wächter im prebuild (`npm run weiterleitungen`, Gegenprobe 10/10); fertige Regeln für Apache und nginx (`docs/weiterleitungen-altseite/uebergabe/`) (`docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-tasks.md`) |
| **R23** | Technik / SEO | **Layout-Sprung (CLS) 1,0 mobil durch die Fußzeile.** Seit dem Mobile-Check (15.10.) rendert die Fußzeile zuerst fixiert und springt nach der Messung (`useEffect` mit rAF in `components/Footer.tsx`) in den Seitenfluss. Gemessen 2026-10-16 auf der Vorschau bei 412 px: 1,0 auf der Startseite, unter Handy-Drosselung auch auf Karriere, Aufbereitung und Unfall; Desktop 0. Google-Grenzwert 0,1 | OALAB | — | ✅ **umgesetzt und live geprüft 2026-10-17** (Vorschau, CPU 4×: auf sechs Seiten bei 360 und 390 px 36 von 36 Läufen 0,000 statt 1,0). Messung vor dem ersten Bild (`useLayoutEffect`, erste Messung synchron). Neues Messwerkzeug `npm run cls` (29 Routen × 4 Fenster, CPU 4×): alter Build **26 harte Befunde** (alle 1,0, Fußzeile), neuer Build **0**. Nach dem Zusammenführen mit „Startseite mobil“ (17.10.) weiter 0 (harte Befunde seitdem einzeln bestätigt; Lastspitzen am Desktop stehen als Hinweise). Planung: (`docs/cls-layoutspruenge/tasks/2026-10-16-cls-layoutspruenge-tasks.md`) |
| **R28** | Technik / Bedienung | **Statische Kopie des Stellen-Pop-ups bleibt auf `/karriere` stehen.** Der Prerender hielt das Pop-up (Portal in `<body>`, außerhalb von `#root`) mitten in der Einblend-Animation fest; der Flash-Guard leert nur `#root`. Live gemessen 2026-10-16: Kopie mit 22 % Deckkraft über den Stellen-Links, nicht schließbar, fängt Taps ab; bleibt nach dem Schließen des echten Pop-ups. Dazu Layout-Sprung 0,14 bei 1024 × 700 | OALAB | — | ✅ **umgesetzt und live geprüft 2026-10-17** (Vorschau: keine Kopie, ein Pop-up, schließt sich ganz; `/karriere` am Desktop 0 bis 0,054 statt 0,130). Prerender übernimmt aus `<body>` nur die Vorlage (`#cc-boot`, `#root`) und genau einen Guard (vorher 57 auf 29 Seiten); `/karriere` ohne Kopie, Pop-up erscheint einmal und schließt sich ganz (390 und 1440 px). Vor dem Push live gemessen: `/karriere` 0,130 bei 1024 durch die Kopie. |
| **R24** | Technik / SEO | **Eigene 404-Seite wird nicht ausgeliefert.** Unbekannte Adressen zeigen Vercels Textseite „NOT_FOUND“ (79 Byte) statt `pages/NotFoundPage.tsx` (SEO-GEO-STANDARDS 2.4: 404-Seite mit Navigation) | OALAB | — | ✅ **umgesetzt und live geprüft** (gepusht mit dem Merge vom 19.10., Push-Stand `1e1ab77`; am 30.10. auf der Vorschau: `npm run smoke` „404 mit eigener Seite“, `/cc-tippfehler`, `/karriere/alte-stelle` und `/leistungen/gibt-es-nicht` je HTTP 404 mit unserer Seite, 39 KB, ohne Kanonisch-Link). Der Prerender schreibt `dist/404.html` aus `NotFoundPage` (Navbar, Fußzeile, Ausgänge, `noindex`, ohne Kanonisch-Link, nicht im Suchindex); Vercel liefert sie für unbekannte Adressen mit Status 404 aus. `npm run smoke` prüft beides am Deployment; Übergabe an KUPPER IT um `ErrorDocument`/`error_page` ergänzt. Planung: `docs/404-seite/tasks/2026-10-17-404-seite-tasks.md` |

---

## 2. 🟠 Wartet auf Zulieferung von André (13)

> **Fotos (2026-09-10):** Eine Fotolieferung ist bei Oalab eingegangen und wird gesichtet. Für R2 und R7
> (und die Fotopunkte der Schleifen) wartet es damit auf die **Zuordnung nach der Sichtung**, nicht mehr
> zwingend auf André — was die Lieferung abdeckt, steht erst danach fest.
>
> **Fotos (2026-09-21):** Lieferung „Neue Fotos Schleife September“ eingebaut — 11 Fotos und ein
> Lackiervideo, je B-Nummer nach Vorgabe des Users (`docs/bilder/tasks/2026-09-21-bildtausch-lieferung-september-tasks.md`).
> Erledigt damit **2.14, 2.15/3.29, 2.16, 2.20, 2.21/3.4, 3.8, 3.11/3.24, 3.26** und **R2**. Neu: **R18**.

| Nr. | Bereich | Aufgabe | Verantwortlich | Blocker | Status |
|---|---|---|---|---|---|
| **R12** | Formulare | **Feldliste der Schadenmeldung durchgehen.** 12 sichtbare Felder + 4 bei Versicherungsfällen. Vorlage zum Streichen liegt bereit, mit vier Rückfragen | André | — | ✅ **erledigt 2026-10-06** (User) · vorher: ⏸️ **ruht** — das eigene Schadenformular ist seit 2026-09-16 abgeschaltet („Schaden melden" → reparatur.info, 2.23). Nur relevant, falls zurückgeschaltet |
| **R3** | Inhalt | **Erklärtexte für sieben Leistungsseiten**, je 2–3 Absätze „Was ist X?" | André | blockiert **1.15** — die Sektion steht auf sieben Seiten und ist leer | ✅ **erledigt 2026-10-14 (User)** · vorher: offen · im Meeting 2026-09-25 nicht besprochen |
| **R1** | Inhalt | **Meilensteine für den Zeitstrahl:** Jahr + ein Satz je Station | André | ~~drei Platzhalter~~ noch **einer** auf `/ueber-uns` | ✅ **geliefert 2026-09-10** (4.16–4.20). Eingebaut: 1998, 2000, 2026 am 2026-09-11; **2013 am 2026-09-14**, entsperrt durch die Flächenentscheidung 4.2. **5 von 6 Stationen stehen.** Offen nur noch das **Jahr für Meilenstein 3** (4.19) · **2026-09-25: Jahr geliefert** — 2017, „Eintritt in die Schadensteuerung" (5.24) · **2026-09-27: Station 2017 eingesetzt — 6/6** (5.24) |
| **1.18** = **2.26** | Inhalt | ~~**Liste der Zusatzleistungen** fürs Aufbereitungsformular. Dabei klären: Was ist Paket, was Zusatz~~ | André | zwei Platzhalter im Formular | 🔁 **in 5.20 aufgegangen** — Teilliste 2026-09-25 (Geruchsneutralisierung / Ozon / Heißvernebelung / Desinfektion, Cabrio-Verdeckimprägnierung, Motorreinigung); die vollständige Liste schreibt André auf |
| **R4** | Inhalt | **Ausbildung bestätigen** (wird im kommenden Jahrgang ausgebildet?) plus je Beruf Beginn, Dauer, Voraussetzungen, Übernahmechancen | André | — | ✅ **erledigt 2026-10-14 (User)** · vorher: 🟨 **bestätigt 2026-09-25** — Ausbildung aktiv, Karosserie und Lack ab Sommer 2027, Industriekaufmann/-frau ohne Hinweis (5.26); offen nur noch die Eckdaten je Beruf · 2026-09-27: Ausbildung auf der Seite freigeschaltet (5.26) |
| **R13** | Inhalt / Recht | **Seit wann ist der Betrieb Meisterbetrieb?** Die Seite sagt an 12 Stellen (seit 4.11 am 2026-09-11 noch 11) „Meisterbetrieb seit 1998"; laut Chronik aus Schleife 4 begann der Betrieb 1998 als Aufbereitungsbetrieb (4.16), Lackierung und Karosserie kamen 2013 (4.18). Stimmt „seit 1998" für die Meisterqualifikation nicht, ist die Aussage irreführend. Nichts entfernt | André | — | ✅ **erledigt 2026-09-16** — Entscheidung User: 4.18 beschreibt einen Meilenstein, nicht den Beginn des Meisterbetriebs. „Seit 1998" bleibt |
| **1.26** | Inhalt | **Benefits + Mitarbeiterstimmen** für die Karriereseite | André | bündeln mit R4 | ✅ **erledigt 2026-10-14 (User)** · vorher: offen · Mitarbeiterstimmen → 🔁 5.28 (neu: Foto optional; Stimmen am 02.10. eingesetzt, Fotos folgen); **Benefits** weiter offen |
| **R7** | Bild | **Echtes Vorschaubild statt Unsplash-Stockfoto** (`og:image`, JSON-LD). *Deckungsgleich mit dem offenen OG-Bild-Punkt im Preloader-Plan* | André | — | ✅ **erledigt 2026-10-06** (User) · ⚠️ Im Code am 06.10. noch nicht so: `og:image` (`index.html`, `components/SEOHead.tsx`) und `image` in `seo/structuredData.ts` zeigen weiter das Unsplash-Foto. · vorher: offen · im Meeting 2026-09-25 nicht besprochen |
| **R2** | Bild | **Eigene Motive** für Leasingrückgabe und Außenaufbereitung | André | beide teilen sich ein Bild mit anderen Kacheln | ✅ **erledigt 2026-09-21** — „Leasingrückgabe vorbereiten“ (B29) und Außenaufbereitung (B28 Startseite, B46 Aufbereitungsseite, B66 Seitenhintergrund) zeigen eigene, echte Fotos. Offen nur als Gestaltungsfrage: B46 und B47 stehen nebeneinander mit demselben Politurfoto |
| **R15** | Bild / Recht | **Herkunft jedes Fotos bestätigen:** echtes Foto · KI-bearbeitet · KI-generiert. Seit 02.08.2026 gilt die Kennzeichnungspflicht aus Art. 50 KI-VO; dokumentiert ist die Herkunft für kein Foto (Backlog nennt selbst ein „KI-Bild“, 2.15). Liste mit festen Nummern und Motiven: `docs/bilder/README.md` | André *(und OALAB, falls selbst erzeugt)* | vor dem Livegang: je Bild ersetzen oder kennzeichnen | ✅ **erledigt 2026-10-03** (Herkunftsbogen, Angabe des Users „final“): alle Fotos geklärt, 6 echt (Startbild, Footer, Fahrzeugaufbereitung, Leasingrückgabe, Lackierkabine), 10 KI-bearbeitet, keins mehr „KI-generiert“; `data/bildherkunft.ts`, Belege in `docs/bilder/motive.json`, Abweichungen zum Meeting unter 5.9 · aufgenommen 2026-09-18 (Bildinventar) · **2026-09-21:** Kennzeichnung am Bild steht („KI-generiert“ als Vorgabe); die 11 Fotos und das Lackiervideo der neuen Lieferung sind vom User als **echt** bestätigt (`data/bildherkunft.ts`, Metadaten `digitalCapture`). Offen: welche der übrigen Motive nur aufgewertet sind · **2026-09-25 (Meeting):** 4 Dateien echt, 2 KI-bearbeitet, 3 KI-generiert bestätigt → 5.9; offen: Startbild/Footer, `kalkulation`, `versicherungsabwicklung`, `versicherungen-und-agenturen`, `wissensdatenbank`; Plakette dezenter → 5.3 |
| **R16** | Bild / Recht | **Karriere-Video (B110/B111):** Das Kennzeichen eines Kundenfahrzeugs ist im Standbild und im Clip (etwa Sekunde 22–26) lesbar; unkenntlich machen in `npm run video`. Dazu zeigen das Karriere- und das Rundgang-Video (B101/B102) **erkennbar Mitarbeitende**: liegt deren schriftliche Einwilligung vor (§ 22 KUG)? Im Über-uns-Video sind Personen nur klein im Hintergrund. Geprüft an Einzelbildern im Abstand von 1,5–2,5 s, nicht Bild für Bild | OALAB *(Kennzeichen)* · André *(Einwilligungen)* | — | ✅ **erledigt 2026-09-21** — Einwilligung der Mitarbeitenden liegt laut User vollumfänglich vor; damit umgesetzt: bewegte Weichzeichnung in `npm run video`, Bild für Bild am fertigen Video kontrolliert. **Nachgeprüft statt übernommen:** Im Karriere-Video waren es vier Stellen (zusätzlich BMW auf der Hebebühne und der Mercedes am Bildrand), im Rundgang eine (VW up!); Hero ohne lesbares Kennzeichen |
| **R18** | Video | **Drei Bereichsvideos** (Karosserie- und Mechanik-, Lackier-, Aufbereitungsbereich) für `/ueber-uns` und `/karriere`, je drei in einer Reihe im Kartenmuster | ~~André~~ User | — | ✅ **erledigt 2026-09-23** — der User hat drei Clips aus dem **schon gelieferten** Drohnenordner vom 07.09. zugeordnet (Hebebühne → Karosserie, Lackieren → Lack, Polieren → Aufbereitung); es fehlte also keine Lieferung, nur die Zuordnung. 2,88 MiB aus 62,5 MiB, 960 breit (Kartenbreite gemessen), stumm. **Zwei Kundenkennzeichen im Karosserieclip weichgezeichnet** (wie R16), Bild für Bild geprüft. B113–B118 sind am Ort geblieben. `docs/betriebsvideo/tasks/2026-09-23-bereichsvideos-tasks.md` |
| *(ohne Nr.)* | Bild / Recht | **Partnerlogos:** schriftliche Referenzfreigabe je Partner, monochrome Dateien, Vorgaben zu Mindestgröße und Schutzraum | André | ohne Freigabe dürfen die Logos nicht stehen | ✅ **erledigt 2026-10-06** (User) · Zusammen mit 3.31 erledigt. · vorher: 🟨 **teilweise** — riparo (Logo + Link), Porsche Zentrum Leipzig (nur Link — die Wortmarke gehört der Porsche AG), BVAT-Siegel; 2026-09-16. Weitere Freigaben nach `docs/partnerlogos/README.md` · **2026-09-25:** dazu Volkswagen Automobile Leipzig und Audi Zentrum Leipzig, nur Link (5.16) · **2026-09-27:** VW und Audi als Link eingebaut |

**Bündelvorschlag:** Karriere (1.26 + R4) · Leistungstexte (R3) · Bilder (R7 + R2 + Partnerlogos) · Formularfelder (R12 + 1.18).

---

## 3. 🟢 Ohne Zulieferung umsetzbar (11)

| Nr. | Bereich | Aufgabe | Verantwortlich | Blocker | Status |
|---|---|---|---|---|---|
| **R9** | Formulare | **Anhänge mitsenden.** Derzeit ersetzt durch Vorgangsnummer + vorbereitete E-Mail | OALAB | **R10** — erst wenn der Versand läuft, ist absehbar, welcher Weg sich lohnt | ✅ **erledigt 2026-10-06** (User) · Im Code gibt es Anhänge nur bei Bewerbungen (`AnhangFeld`), Termin und Geschäftskunden bleiben ohne. · vorher: 🟨 **für Schäden gelöst** — Fotos gehen seit 2026-09-16 über reparatur.info („Daten hochladen"). Offen nur noch für Termin-, Geschäftskunden- und Bewerbungsanfragen · Bewerbung → 5.29 (Anhang) · **2026-09-27: Bewerbung gelöst** (Anhänge bis 3 MB, 5.29); offen nur noch Termin und Geschäftskunden |
| **R11** | Technik | **Termin-, Geschäftskunden- und Bewerbungsfelder datengetrieben machen.** Beim Schadenformular ist Streichen seit R8 ein Dateneintrag, bei den anderen dreien nicht | OALAB | — | ✅ **erledigt 2026-10-06** (User) · vorher: offen |
| *(ohne Nr.)* | SEO | **19 von 27 Meta-Descriptions außerhalb 140–160 Zeichen** (12 zu lang, 7 zu kurz). Gemessen am ausgelieferten HTML | OALAB | — | ✅ **erledigt** (Paket G, Phase 3). Nachgemessen 2026-09-07 gegen einen frischen Build: **0 von 29** außerhalb |
| *(ohne Nr.)* | SEO | **Titles im selben Durchgang** gegen 50–60 Zeichen prüfen | OALAB | — | ✅ **erledigt**. Nachgemessen 2026-09-07: **0 von 29** außerhalb. ⚠️ Die Messung ist nur so frisch wie `dist/` — der Stand vom 05.09. meldete noch 12/19, weil er älter war als die Korrektur |
| *(ohne Nr.)* | Technik | **Fünf verwaiste Komponenten** — `About`, `AccidentFocus`, `Hero`, `Jobs`, `TargetGroups`, alle **0 Importe** | OALAB | `Hero.tsx` bleibt unangetastet (Vorgabe); `About.tsx` enthält echten Kundentext | ✅ **erledigt** (Paket G, Phase 11). Nachgezählt 2026-09-07: `About`, `AccidentFocus`, `TargetGroups` gelöscht; `Hero.tsx` und `Jobs.tsx` stehen bewusst weiter ohne Import · **2026-10-08: `Hero.tsx` gelöscht** (Auftrag User nach Lektorat L17-17, Vorgabe damit geklärt; Importgraph und Vite-Bundle belegen 0 Verwendungen). `Jobs.tsx` bleibt geparkt, Rückfrage offen. Nachprüfen: `npm run tote-dateien` · `docs/tote-komponenten/tasks/2026-10-08-tote-komponenten-tasks.md` |
| *(ohne Nr.)* | Technik | **`npm run shots` und `npm run kontrast`** ins Repository. Der Kontrastmesser hat gefunden, was drei Sichtprüfungen nicht fanden | OALAB | — | ✅ **erledigt** (Paket G, Phase 2) — aber erst seit 2026-09-07 lauffähig. **Korrektur der eigenen Prüfung von heute Vormittag:** Ich hatte abgehakt, weil beide in `package.json` stehen. Ausgeführt hat sie niemand — `scripts/lib/preview-server.mjs` rief `spawn('npx', …)` auf, und `npx` gibt es unter Windows nicht als ausführbare Datei. Beide brachen mit `ENOENT` ab. Behoben (Aufruf über `process.execPath` + Projekt-Binärdatei), danach nachweislich durchgelaufen |
| *(ohne Nr.)* | A11y | **Kontrastbefunde aus dem Gesamtlauf** | OALAB | — | ✅ **erledigt 2026-09-07.** 17 Befunde → **0**. 16 davon waren Messartefakte: fünf von der fixierten Aktionsleiste überdeckt, vier gesperrte Knöpfe (WCAG 1.4.3 nimmt inaktive Bedienelemente aus), sieben weitere ebenfalls überdeckt. **Der Wächter wurde geschaerft, nicht das Design verändert** — der Fotoschutz aus Paket C blieb unangetastet. Ein Befund war echt (Hero-Subline) und ist behoben |
| *(ohne Nr.)* | Video | **Alle drei Videoplätze** (3.20, 3.21, 3.18) | OALAB | — | ✅ **erledigt 2026-09-07.** Kurze stumme Schnitte aus dem gelieferten Film, zusammen 8,85 MiB statt 115,6 MiB. Der Kunde hat Weg (a) gewählt; der Film **mit Ton** bleibt damit ungenutzt — wer ihn zeigen will, braucht den Umbau von `BetriebsVideo` auf Klick-Wiedergabe |
| *(ohne Nr.)* | A11y | **Anhalte-Möglichkeit für die drei automatisch laufenden Videos** (WCAG 2.2.2: Bewegung über 5 s braucht Pause/Stopp). Seit der Korrektur vom 2026-09-07 laufen sie auch bei gemeldeter reduzierter Bewegung — dieses Flag war bisher die einzige Anhalte-Möglichkeit | OALAB | — | offen, aufgenommen 2026-09-10 (`docs/betriebsvideo/tasks/2026-09-07-betriebsvideo-tasks.md`, Phase 6) · *2026-09-17: Auch das animierte Logo läuft in Endlosschleife ohne Anhalten (Navigation, Zielgruppenkarten, Footer; dekorativ, `aria-hidden`) — beim Lösen mitentscheiden. Lösungsidee für die Filme: 4.14 als Klick-Video* · *2026-09-21: Die zwei neuen Videoarten sind davon ausgenommen — das Kartenvideo der Startseite (B11/B112) läuft nur in der aufgeklappten Karte und hält beim Kartenwechsel an; die Bereichsvideos (R18) spielen erst auf Klick* · 2026-09-25: 4.14 ist mit den Bereichsvideos erledigt (User); die Anhalte-Möglichkeit für die drei laufenden Videos bleibt offen |
| *(ohne Nr.)* | Bild | **Drohnen- und Rohclips** aus der Lieferung vom 2026-09-07 sind ungenutzt. Sie decken die offenen Fotopunkte **3.23–3.29** vermutlich teilweise ab — Einzelbilder daraus wären besser als gar kein Motiv | OALAB | — | 🟨 **teilweise** — am 2026-09-23 sind **3 der 12 Drohnenclips** als Bereichsvideos eingebaut (R18). Offen: die übrigen 9 Drohnenclips und 16 Rohclips. Der Polierclip zeigt Politur bei der Arbeit und trifft damit **3.23** inhaltlich; als Einzelbild noch nicht ausgewertet |
| **R17** | A11y / Messung | **Der Kontrastwächter kann Text am Verlaufsrand der Partnerliste melden.** Am 2026-09-21 meldete ein Lauf „Porsche Zentrum Leipzig“ mit 1,68:1 (mobil, Startseite); der Lauf danach — nach einer kleinen Layoutänderung in derselben Karte — meldete **0 von 5186** Stellen. Die Maske aus **R14** (`styles/scrollverlauf.css`) blendet die jeweils letzte Zeile aus, und welche Zeile das ist, hängt an der gemessenen Scrollposition. Der Befund ist damit **nicht stabil reproduzierbar** und kein Text ist dauerhaft unlesbar — er taucht aber wieder auf, sobald eine Messstelle auf den Verlaufsrand fällt. **Zu entscheiden:** Wächter um maskierte Bereiche schärfen ODER den Verlauf am unteren Rand kürzen | OALAB | — | offen, aufgenommen 2026-09-21 |
| **R14** | Darstellung | **Partner in den Zielgruppenkarten auf Full HD unsichtbar** (Sichtprüfung User 2026-09-17). Ab 1024 px Breite blendete eine Höhen-Query die Listen unter 860 px Fensterhöhe aus — ein maximierter Full-HD-Browser mit Zoom liegt darunter. Dazu: Mausrad erreichte innere Scrollbereiche nicht (Lenis) | OALAB | — | ✅ **erledigt 2026-09-17.** Liste nimmt den Restplatz und scrollt, drei Höhenstufen, breitere Karte, Verweilstrecke; `allowNestedScroll` behebt nebenbei die Karriere-Karten und den Dialog in niedrigen Fenstern. Gemessen über 15 Fenster: `npm run zielgruppen` |
| **T4** | Verlinkung | **Zweiter Knopf auf den Aufbereitungskarten → Wissensbereich** | OALAB | — | ✅ **erledigt** (2026-09-27) durch 5.17: Ratgeber-Zeile unter den Aufbereitungskarten statt eines zweiten Knopfes (die Karte ist selbst ein Link) |
| *(ohne Nr.)* | Paket B | **`ITEMS` gegen `serviceCatalog` prüfen**, ableiten oder bewusst trennen; Wächter erwägen | OALAB | — | offen |
| *(ohne Nr.)* | Design | **Footer-Icons stehen bei Kontrast 1,00:1** auf dunklem Grund | André *(Gestaltungsfrage)* | — | ✅ **erledigt 2026-10-15** mit 5.21: Eisblau 60 % statt `text-gray-400` (Graphit 42 % auf Graphit), gemessen 5,35 bis 9,45 : 1 am Bildschirmfoto (`components/Footer.tsx`) · vorher: offen · mit 5.21 (Fußzeile verkleinern) mitentscheiden |
| *(ohne Nr.)* | Scrollytelling | **Visueller Nachweis des gepinnten Zustands** wurde nie erbracht | OALAB | — | offen |

---

## 4. Was beim Prüfen als erledigt oder überholt herauskam

Diese Punkte stehen in den Dokumenten noch als offen, sind es aber nicht. **Sie sind
nicht in den Tabellen oben enthalten.**

| Wo | Punkt | Befund |
|---|---|---|
| Paket C, 3 Kästchen | `text-blue-700` → `text-blue-600`, `text-gray-400/500` | **Erledigt** in Commit `e77b3b0`. Gemessen: `text-blue-700` kommt **0×** im Code vor. Die Kästchen wurden nie abgehakt |
| Paket A, 3 Kästchen | FAQ-Einträge in eine Datenquelle heben; weitere Blöcke prüfen; Schema gegen sichtbaren Text vergleichen | **Erledigt.** `data/faqs.ts` führt 19 Routen, `check-faq.mjs` und `check-faq-html.mjs` prüfen genau das |
| Verlinkung, T1–T3 | Hero-CTAs, „Schaden jetzt melden", „Partnerschaft anfragen" sollen überarbeitet werden | **Überholt durch 1.20.** Alle drei Sprungziele öffnen jetzt den Anfrage-Dialog statt zu navigieren |
| Preloader-Plan, 4 Kästchen | OG-Bild festlegen, bauen, einbinden, validieren | **Inhaltlich identisch mit R7.** In dieser Übersicht einmal geführt |
| Parallax-Kit, 11 Kästchen | Optimierungen am exportierten Scroll-Kit | **Nicht Teil der Kundenseite.** `parallax-scroll-kit/` ist untracked und läuft gespiegelt in einem anderen Projekt |

**Empfehlung:** Die erledigten Kästchen in Paket A und C abhaken, T1–T3 als überholt
markieren, den Preloader-OG-Punkt auf R7 verweisen. Sonst liest die nächste Sitzung
sie erneut als offen — genau das ist mir heute passiert.

---

## Zusammenfassung

> **Nachtrag 2026-09-07.** Vier Punkte aus Abschnitt 3 waren beim Schreiben dieser
> Übersicht bereits erledigt oder wurden es am selben Tag durch Paket G: die beiden
> Messwerkzeuge, die verwaisten Komponenten, Descriptions und Titles. Alle vier sind
> oben gegen den Code bzw. gegen einen frischen Build nachgeprüft und mit Beleg
> abgehakt. **Lehre — dieselbe wie in Abschnitt 4:** Eine Statusspalte altert schneller
> als der Code. Wer sie liest, misst nach.
>
> **Nachtrag am selben Tag, zweite Lehre.** Bei den Messwerkzeugen habe ich genau den
> Fehler gemacht, vor dem `docs/waechter/2026-09-03-notwendig-aber-nicht-hinreichend.md`
> warnt: Ich habe geprüft, ob der Eintrag in `package.json` steht — nicht, ob der Befehl
> läuft. Er lief nicht, auf keiner Windows-Maschine, seit dem Tag seiner Auslieferung.
> **Ein Werkzeug gilt erst als vorhanden, wenn es einmal durchgelaufen ist.**

| | Anzahl |
|---|---|
| Blockiert den Livegang | **~~3~~ ~~6~~ ~~5~~ ~~6~~ ~~4~~ 3** *(2026-10-30: − R24, live geprüft. 2026-10-16: + R22, R23, R24 aus dem Audit; − R22 am selben Abend umgesetzt und live geprüft; + R28, bei R23 gefunden; 2026-10-17: − R23 und − R28, live geprüft. Davon R10 seit 2026-09-08 nur noch Live-Test)* |
| Wartet auf André | **~~9~~ ~~10~~ ~~8~~ ~~10~~ ~~11~~ ~~10~~ ~~9~~ ~~8~~ ~~6~~ ~~5~~ ~~3~~ 0** *(2026-10-14: − R3, − R4, − 1.26, vom User abgehakt (Statusabgleich). 2026-10-06: − R7 und − Partnerlogos, vom User abgehakt (R12 ruhte und zählte schon nicht); offen R3, R4, 1.26. 2026-10-03: − R15, alle Fotos geklärt. 2026-09-25: − 1.18/2.26, in Schleife 5 aufgegangen (5.20); − R1, letztes Jahr geliefert (5.24). 2026-09-16: R13 erledigt, R12 ruht mit abgeschaltetem Schadenformular; Partnerlogos teilweise; R1 bis auf ein Jahr geliefert; Fotopunkte in Sichtung. 2026-09-18: + R15, R16 aus dem Bildinventar. 2026-09-21: + R18 Bereichsvideos, − R16 und R2 erledigt. 2026-09-23: − R18, vom User aus dem vorhandenen Drohnenmaterial zugeordnet)* |
| Ohne Zulieferung umsetzbar | **~~10~~ ~~6~~ ~~8~~ ~~6~~ 5** *(2026-10-15: − Footer-Icons, mit 5.21 erledigt. 2026-10-06: − R9 und − R11, vom User abgehakt; nachgezählt: Video-Pause, Drohnenclips, R17, `ITEMS`, Footer-Icons, gepinnter Zustand. nachgezählt 2026-09-10: 7 offene Zeilen — die Drohnenclip-Zeile war in der 6 nicht mitgezählt — plus WCAG 2.2.2)* |
| **Summe echt offen** | **~~22~~ ~~18~~ ~~20~~ ~~21~~ ~~19~~ ~~21~~ ~~22~~ ~~23~~ ~~22~~ ~~21~~ ~~20~~ ~~18~~ ~~17~~ ~~12~~ ~~8~~ ~~11~~ ~~10~~ ~~11~~ ~~9~~ 8** *(ohne Schleife 4 bis 6 — die führen ihre Punkte selbst; 2026-10-30: nachgezählt 3 + 0 + 5 (− R24 live geprüft); 2026-10-17: nachgezählt 4 + 0 + 5 (− R23, − R28 live geprüft); 2026-10-16: nachgezählt 6 + 0 + 5 (+ R22, R23, R24 aus dem Audit, − R22 live geprüft, + R28); 2026-10-15: nachgezählt 3 + 0 + 5 (− R3, − R4, − 1.26 am 14.10., − Footer-Icons am 15.10.); 2026-10-06: Statusabgleich mit dem User, nachgezählt 3 + 3 + 6 (`tasks/2026-10-06-statusabgleich-user-tasks.md`); 2026-10-03: − R15; 2026-09-25: − 1.18/2.26 (5.20), − R1 (5.24); 2026-09-18: + R15, R16; 2026-09-21: + R17, + R18, − R16, − R2; 2026-09-23: − R18)* |
| In den Dokumenten offen, tatsächlich erledigt oder überholt | 10 Kästchen |
| Außerhalb des Projekts (Parallax-Kit) | 11 Kästchen |
