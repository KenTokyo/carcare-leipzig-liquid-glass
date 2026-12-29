# Schleife 3 – Backlog

Quelle: Kundenreview mit André Bosse, geliefert als Gesamtliste am 2026-09-06
(`docs/backlog/quelle/2026-09-06-alle-schleifen.csv`, Block „3. Schleife", 37 Punkte).

> **Diese Datei ist eine Rekonstruktion, kein Original.** Die Quelle trägt keine
> Nummern. Die Zuordnung 3.1–3.37 ist aus der Sortierung der Liste abgeleitet und am
> einzigen bekannten Anker geprüft: **3.17** wird in `schleife-1.md` zitiert als
> „der Formularbau erfolgt zuletzt" — und genau das steht hier unter 3.17.
> Die Ableitungsregel ist in
> `docs/backlog/tasks/2026-09-06-schleifen-2-3-import-tasks.md` belegt.

> ✅ **Nummernkollision aufgelöst (2026-09-06/07).** Die Nummern **3.32 bis 3.40** waren im
> Repository ein zweites Mal vergeben worden, für eigene Befunde — ausgerechnet unter
> 3.33 und 3.34 waren die Livegang-Blocker an André kommuniziert. Die Repo-Befunde heißen
> seitdem **R4–R12**; in dieser Datei stehen ausschließlich Kundennummern. Zuordnung:
> `docs/backlog/offene-punkte-konsolidiert.md`

> **Schleife 5 (2026-09-25):** 3.6, 3.10, 3.19, 3.23 und 3.36 sind in Schleife 5 aufgegangen (🔁, hier gestrichen);
> 3.25 und 3.27 geliefert, 3.28 entfällt, 3.30 freigegeben, 3.32 beantwortet, **3.11 wieder offen** (5.10). Zuordnung: `schleife-5.md`.
>
> **Statusabgleich (2026-10-06):** 3.13, 3.16, 3.31 und 3.37 hat der User als erledigt gemeldet. Offen bleibt **3.22**
> (Wissensdatenbank). Plan: `docs/backlog/tasks/2026-10-06-statusabgleich-user-tasks.md`.

**Aufgabentext ist unverändert aus der Quelle übernommen.** Ergänzungen von uns stehen
kursiv in der Spalte „Stand im Projekt".

Status je Aufgabe laut Kunde: `offen` · `erledigt` · `Klärung` · `Prinzip` · `vereinbart` · `Recherche`.

---

## Global (3.1 – 3.3)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.1 | Scroll-/Sticky-Effekt (5 Kacheln): Verhalten ist gewollt, aber Ablauf flüssiger machen – auch auf Tablet und Handy testen | Oalab | ✅ **erledigt** | *Ursache gefunden und behoben (2026-09-06): Track und Bühne rechneten in `vh`. Auf dem Telefon ändert die ein-/ausfahrende Browserleiste genau diesen Wert — die Trackhöhe sprang mitten im Scrollen. Jetzt `svh`, dieselbe Lehre wie bei `BackdropLayout`. Zusätzlich federt die Karte auf Touchgeräten straffer (`pointer: coarse`), weil der weiche Nachlauf beim Fingerscrollen als Verzögerung auffiel.* |
| 3.2 | Grundsatz: jeder technische Begriff wird perspektivisch mit Wissensbeitrag unterfüttert; nicht unterfütterbare Inhalte auf Nutzen prüfen | Oalab | Prinzip | *Steht bereits als Vorgabe in `CLAUDE.md`, Abschnitt „Inhaltliche SEO-Vorgaben des Kunden".* |
| 3.3 | Wissensdatenbank wird nach Deploy sukzessive gefüllt, kein Livegang-Blocker | Oalab | vereinbart | *Entscheidung, keine Aufgabe. Entlastet den Livegang.* |

---

## Mainpage (3.4 – 3.5)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.4 | Bild 5 (Ersatzwagen nach Verfügbarkeit) durch Foto eines eigenen Mietwagens ersetzen (nice to have) | Oalab / André | ✅ **erledigt 2026-09-21** | *2026-09-21: Foto der eigenen Mietwagenflotte (B23), zusammen mit 2.21.* *Deckt sich mit 2.21. Braucht Motiv.* |
| 3.5 | Optionalen „Jetzt bewerben"-Banner schaltbar machen | Oalab | ✅ **erledigt** | *`BEWERBEN_BANNER_AKTIV` in `data/jobs.ts`, gelesen von `components/JobBanner.tsx`. Bewusst ein **zweiter** Schalter neben `STELLEN_POPUP_AKTIV`: „wir suchen niemanden" ergibt sich aus den Daten, „wir wollen das Banner nicht zeigen, obwohl wir suchen" ist eine Gestaltungsentscheidung. 2026-09-06* |

---

## Aufbereitung (3.6)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.6 | ~~Parallax-Bereich: keine „dreckig/sauber"-Vergleiche, sondern Endbilder bzw. Bilder kurz vor Fertigstellung / während der Arbeit~~ | Oalab | 🔁 **in 5.37 aufgegangen** | *2026-09-25 (Schleife 5): Die Galerie wird mit den gelieferten Fotos gefüllt (5.37).* *Passt zur Fotogrundregel im Block „ohne Schleifenzuordnung": Handyfotos während der Bearbeitung, keine reinen Ergebnisbilder.* *Gegengeprüft 2026-09-10: Die Parallax-Galerie (`components/DetailingGallery.tsx`) zeigt derzeit Platzhalterkacheln, keine Vorher-/Nachher-Bilder — zu entfernen gibt es nichts. Dieselbe Fläche wie **2.2**; gefüllt wird sie mit dem Fotopaket **3.23**.* |

---

## Unfallinstandsetzung (3.7 – 3.9)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.7 | Text „Alle Marken" ändern in: „Als markenunabhängiger Meisterbetrieb bearbeiten wir alle Fabrikate unter Verwendung von ausschließlich Originalersatzteilen." | Oalab | ✅ **erledigt** | *`pages/AccidentRepairPage.tsx`, Karte im Block „Schadenfall". Wortlaut **wörtlich** übernommen und im Code als kundenfreigegeben markiert, damit ihn niemand „schöner" macht. 2026-09-06* |
| 3.8 | Sektion „Schadenaufnahme": Hintergrundbild ändern, ruhigeres Motiv im Stil der Aufbereitungsseite | Oalab | ✅ **erledigt 2026-09-21** | *2026-09-21: Schritt 02 (B20) zeigt ein ruhigeres Motiv — ein Mitarbeiter mit Tablet am silbernen Wagen statt Kundin und gelbem Sportwagen; auf Wunsch des Users das frühere Unfall-Kachelbild. Abnahme durch André beim nächsten Review. 2.18 (Transparenz) bleibt offen.* *Zusammen mit 2.18 (gleiche Sektion, Transparenz).* *Abgleich 2026-09-17: Die Sektion ist Schritt 02 der scroll-gepinnten Schadenreise auf der Startseite (`AccidentDamageSection` → `ScrollPinnedProcess`), Motiv `schadenaufnahme-leipzig-carcare.webp` — unverändert. Von 2.1 bewusst nicht erfasst.* |
| 3.9 | Prüfen, ob der obere Block auf jeder Serviceseite wiederholt werden muss oder einmal auf der Subseite reicht | Oalab | ✅ **beantwortet und umgesetzt** | *Gemessen, siehe „Befund zu 3.9" unten. Kurz: Der wiederholte Block ist die USP-Sektion „Warum CarCare Center Leipzig". **Empfehlung: behalten, aber je Seite unterschiedlich formulieren.** **Umgesetzt in Paket G (2026-09-06):** Die wortgleichen Karten sind je Seite eigenständig formuliert, Titel und Kernaussagen (Meisterbetrieb, 1998, 3.000 m²) blieben. Im nächsten Review zur Abnahme zeigen.* |

---

## Serviceseiten (3.10 – 3.15)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.10 | ~~Smart-Repair-Foto ersetzen – zeigt Kratzerentfernung/Aufbereitung, nicht Smart Repair~~ | Oalab | 🔁 **in 5.6 aufgegangen** | *2026-09-25 (Schleife 5): Motiv geklärt: der weiße Porsche Macan aus 3.25, geführt als 5.6.* *Motiv kommt über 3.25.* |
| 3.11 | Dellenentfernung: sauberes Bild hinterlegen | Oalab | ✅ **erledigt 2026-09-21** | *2026-09-25 (Schleife 5): ⚠️ André gefällt das Motiv nicht (Delle nicht erkennbar, Fußabtreter im Hintergrund): neues Bild in 5.10.* *2026-09-21: echtes Foto, Delle unter der Reflexionslampe (B13 und alle Dellenstellen). Motiv aus 3.24.* *Motiv kommt über 3.24.* |
| 3.12 | Hagelschadenreparatur: BVAT-Logo einbinden + kurzer Hinweis zur Mitgliedschaft | Oalab | ✅ **erledigt** | *✅ 2026-09-16: Offizieller Name **„Bundesverband Ausbeultechnik und Hagelinstandsetzung e.V."** — am Impressum des Verbands geprüft (bvat.de, AG Charlottenburg VR 29872 B), **ohne „für"**; die hier zuvor notierte Fassung mit „für" war falsch, die Langform aus 4.13 ebenso. Offizielles Siegel von bvat.de, **unverändert**, verlinkt, deckend hinterlegt. Hagelseite: Satz mit Namen + Siegel darunter; Über uns: Siegel (4.13). Daten `data/mitgliedschaften.ts`, Vorgehen `docs/partnerlogos/README.md`. Vorher: Hinweissatz ohne Langform, Logo offen.* |
| 3.13 | Autoglas: Angaben PKW/LKW-Neuverglasung inhaltlich prüfen | Oalab / André | ✅ **erledigt** (06.10., User) | **2026-10-06 (User):** als erledigt gemeldet. *2026-09-25 (Schleife 5): Im Meeting nicht besprochen; zur Autoglasseite allgemein siehe 3.30.* *Hängt mit 3.30 zusammen (Vintech-Klärung).* *Abgleich 2026-09-17: „Neuverglasung für PKW, LKW und Bus" ist der Standard-Leistungstext des WINTEC-Autoglas-Netzes und stammt von der Altseite. Zu bestätigen: Bieten wir LKW und Bus selbst bzw. über den Partner an?* |
| 3.14 | Caravan-Segment nicht bewerben (nur vereinzelt für Bestandskunden) | – | erledigt | *2026-09-25 (Schleife 5): Bestätigt: Caravan weder aufbereiten noch reparieren.* *Entscheidung, keine Aufgabe.* |
| 3.15 | Leasingrückgabe: Text bleibt; Seite wird von Fuhrpark/Autohaus und Privat angesteuert | – | erledigt | *Bestätigt die Sonderrolle der Seite: sie ist bewusst nicht auf `ServiceLayout` migriert.* |

---

## Geschäftskunden (3.16)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.16 | Partner nach Freigabe direkt verlinken („geschenkte Leads") | Oalab | ✅ **erledigt** (06.10., User) | **2026-10-06 (User):** als erledigt gemeldet. Status vorher: 🟨 **teilweise** · 2026-09-27: VW und Audi verlinkt (5.16). *2026-09-25 (Schleife 5): Dazu Volkswagen Automobile Leipzig und Audi Zentrum Leipzig, nur Link (5.16).* *2026-09-16: Freigaben für **riparo** (Schadensteuerer — Logo + Link) und **Porsche Zentrum Leipzig** (Link; das Logo ist nicht verwendbar, die Wortmarke gehört der Porsche AG — `docs/partnerlogos/README.md`). Weitere Partner folgen mit weiteren Freigaben, Vorgehen dort.* *Vorher:* ⚠️ *„Nr. 78" ist eine Nummer aus der globalen Durchnummerierung der Originalliste und **nicht rekonstruierbar** (die CSV ist umsortiert). Inhaltlich naheliegend gemeint: **3.31** (Freigaben Partner-Logos). Als Lesart gekennzeichnet, nicht als Fakt.* |

---

## Formular (3.17)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.17 | Formularbau zum Schluss, nachdem alle Inhalte stehen | Oalab | terminiert | ⚠️ **Bewusst abgewichen.** *Paket E hat die Formulare in Schleife 1 gebaut. Der Konflikt ist in `schleife-1.md` benannt und war dort schon bekannt.* |

---

## Karriere (3.18 – 3.19)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.18 | Nicht nur Benefits zeigen, sondern den Betrieb (Drohnen-/Rundgangvideo) | Oalab | ✅ **erledigt** | *Ausschnitt 46,3–75,9 s aus derselben Quelle: Lackierkabine, Teilevorbereitung, Politur, Hebebühne, Reifenraum. 3,35 MiB. Standbild von 71,1 s — zwei Kollegen am Fahrzeug; auf einer Karriereseite zählen Menschen bei der Arbeit. Die Überschneidung mit 3.21 ist gewollt, `data/videos.ts` verlangt ausdrücklich „denselben Rundgang, auf den Arbeitsplatz hin geschnitten".*|
| 3.19 | ~~Mitarbeiterstimmen anonymisiert – nur Berufsbezeichnung + kurzer Kommentar, keine Namen~~ | Oalab | 🔁 **in 5.28 aufgegangen** | **2026-10-03 (User): Vorgabe „keine Namen“ aufgehoben.** Die Karten zeigen jetzt Vorname, Beruf, Aussage und Foto; die Mitarbeitenden haben eingewilligt (5.28). *2026-09-25 (Schleife 5): Weiter ohne Namen, neu: auf Wunsch ein kleines Foto (Einwilligung); geführt als 5.28.* **Präzisiert 1.26.** *Sektion „Aus dem Team" steht seit 2026-09-06 auf `/karriere` mit drei Platzhaltern. **Anonym per Bauart:** `components/Stimmen.tsx` kennt kein Namensfeld — die Vorgabe ist damit eine Eigenschaft des Codes, keine Bitte. Fehlen nur noch die echten Aussagen (1.26).* |

---

## Über uns (3.20 – 3.21)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.20 | Statisches Hero-Foto durch Video ersetzen, das beim Scrollen im Hintergrund weiterläuft | Oalab | ✅ **erledigt** | *Material am 2026-09-07 geliefert und eingehängt. Ausschnitt 9,0–21,2 s aus `2. Video/CarCare .mov` — die längste schnittfreie Einstellung des Films; die beiden Luftaufnahmen tragen das Firmenlogo im Bild und schieden dadurch aus. Stumm, 1280 breit, **2,12 MiB statt 115,6 MiB**. Standbild aus dem ersten Bild der Schleife, damit beim Anlaufen nichts umspringt. ~~Bei reduzierter Bewegung bleibt es beim Standbild (WCAG 2.2.2).~~ **Am 2026-09-07 nach Kundenrückmeldung zurückgenommen:** Das Video läuft immer, auch bei gemeldeter reduzierter Bewegung (kein `motion-reduce:hidden` mehr, `components/PhotoBackdrop.tsx`). **Offen:** eine Anhalte-Möglichkeit nach WCAG 2.2.2 — siehe Betriebsvideo-Plan, Phase 6. Pipeline: `npm run video`. Doku: `docs/betriebsvideo/tasks/2026-09-07-betriebsvideo-tasks.md`.*|
| 3.21 | Drohnen-/Betriebsvideo: Anflug, Vogelperspektive, langsamer Durchflug durch alle Bereiche | Oalab / André | ✅ **erledigt** | *Material am 2026-09-07 geliefert. Ausschnitt 21,5–52,2 s aus `2. Video/CarCare .mov`: Waschplatz, Schadenaufnahme, Werkstatthalle, Karosseriearbeit, Lackierkabine. Stumm (`autoplay` erlaubt nur stumm), 1280 breit, 3,38 MiB. Standbild von 31,1 s ~~— bei reduzierter Bewegung ist das Standbild alles, was zu sehen ist~~ *(seit 2026-09-07 überholt: Das Video läuft auch bei reduzierter Bewegung; Anhalten nach WCAG 2.2.2 offen)*. **Die Luftaufnahmen des Films tragen das Firmenlogo im Bild** und schieden dadurch aus; der geforderte Anflug steckt damit nicht drin. **Folgepunkt 4.14 (2026-09-10):** Dem Kunden fehlt der Schwenk durch die Karosserieabteilung; er wünscht das vollständige Video.*|

---

## Sonstiges (3.22)

| Nr. | Aufgabe | Verantw. | Status | Stand im Projekt |
|---|---|---|---|---|
| 3.22 | Wissensdatenbank-Seite bleibt vorerst Platzhalter, wird komplett neu gestaltet | Oalab | offen | *2026-09-25 (Schleife 5): Bestätigt: erst nach dem Livegang (5.2).* *Zusammen mit 3.3 zu lesen: kein Livegang-Blocker. Laut Auftrag zu Paket G erst nach dem offiziellen Deployment.* *2026-12-29: Gestaltung vom User abgenommen und als `/wissen` auf dem Branch `2026-12-25-blog-redesign` eingebaut, noch nicht live. Stand: `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md`.* |

---

## Bringschuld André – Fotos und Freigaben (3.23 – 3.31)

Neun Zulieferungen. **Als ein Paket anfordern**, nicht einzeln.

> **Stand 2026-09-10:** Eine Fotolieferung ist bei Oalab eingegangen und wird gesichtet. Welche der Punkte
> 3.23–3.29 sie abdeckt, wird nach der Sichtung hier eingetragen — bis dahin nicht als erledigt führen.
> Zusätzlich liegen seit 2026-09-07 12 Drohnen- und 16 Rohclips vor, aus denen sich Standbilder ziehen ließen.
>
> **Stand 2026-09-25 (Schleife 5):** 3.24, 3.25, 3.26, 3.27 und 3.29 geliefert, 3.28 entfällt, 3.23 teilweise
> geliefert (Rest in 5.39), 3.30 freigegeben. Offen: 3.31.

| Nr. | Aufgabe | Verantw. | Status |
|---|---|---|---|
| 3.23 | ~~Fotopaket Aufbereitung: Versiegelung, Felgenreinigung, Politur, Keramikapplikation während der Arbeit (Termin Dienstag)~~ | André | 🔁 **teilweise geliefert, in 5.37 und 5.39 aufgegangen** · *Felgenreinigung und Politur liegen vor (5.37), die Keramikversiegelung fotografiert André (5.39).* |
| 3.24 | Foto: Delle, während sie entfernt wird | André | ✅ **geliefert 2026-09-21** — eingebaut an B13 und allen Dellenstellen |
| 3.25 | Foto: Smart Repair, echte Nahaufnahme | André | ✅ **geliefert** (Meeting 2026-09-25): weißer Porsche Macan, Fotoserie aller Reparaturschritte; Einbau 5.6 |
| 3.26 | Foto: Neu-/Reparaturlackierung – Stoßstange beim Schleifen, angeschliffenes Teil oder Lackierkabine | André | ✅ **geliefert 2026-09-21** — Foto an allen Lackierstellen, Video auf der Startseite (B11) |
| 3.27 | Foto: Hagelschaden (Archiv oder anstehendes Fahrzeug) | André | ✅ **geliefert** (Meeting 2026-09-25): Dellentechniker am Dach mit Dellenlampe; Einbau 5.7 |
| 3.28 | Foto: Felge in Reparatur / beim Lackieren (vorhanden nur beschädigte Felgen) | André | ✅ **entfällt** (Meeting 2026-09-25): Das vorhandene Foto der beschädigten Cupra-Felge bleibt, laut André realistisch und „das Maximum" |
| 3.29 | Bilder Innenaufbereitung: exklusives Fahrzeug, kein Transporter | André | ✅ **geliefert 2026-09-21** — Innenraumfoto an B27, B45, B67 |
| 3.30 | Klärung Vintech – ob und wie der Autoglaspartner genannt werden darf; Inhalte Autoglas-Subseite zuliefern | André | ✅ **freigegeben** (Meeting 2026-09-25, vom User bestätigt): keine Einwände gegen „ISO 9001 zertifiziert, 30 Jahre Garantie, WINTEC-Partner"; der Name bleibt · *Abgleich 2026-09-17: „Vintech" ist sehr wahrscheinlich **WINTEC** (Autoglas-Partnernetz). Der Name steht bereits **18× in 9 Dateien** — auch in Title, Meta-Description und Schema von `/autoglas-leipzig`, übernommen von der Altseite. Sagt André „nicht nennen", sind alle 18 Stellen zugleich zu ändern.* |
| 3.31 | Freigaben Partner-Logos (Autohäuser, Versicherungen, Agenturen) für Logo-Nutzung und Verlinkung einholen | André | ✅ **erledigt 2026-10-06** (User) · vorher: 🟨 teilweise — riparo, Porsche Zentrum Leipzig (2026-09-16), siehe `docs/partnerlogos/README.md` · 2026-09-25: dazu VW und Audi, nur Link (5.16) · 2026-09-27: VW und Audi als Link eingebaut |

*Ergänzung: 3.23–3.29 bedienen direkt 3.10, 3.11, 2.15 und 2.16. Die Fotogrundregel
(Handyfotos, unbearbeitet, während der Bearbeitung) steht im Block ohne
Schleifenzuordnung. **3.31 blockiert 3.16** — ohne Freigabe dürfen die Logos nicht stehen.*

---

## Offene Fragen – blockieren Umsetzung (3.32 – 3.37)

Alle sechs sind Entscheidungen, die nur der Kunde treffen kann.
*Stand 2026-09-16: 3.33, 3.34 und 3.35 sind beantwortet — offen bleiben 3.32, 3.36 und 3.37.*
*Stand 2026-09-25 (Schleife 5): 3.32 beantwortet, 3.36 in 5.4 aufgegangen — offen bleibt 3.37.*
*Stand 2026-10-06: 3.37 vom User als erledigt gemeldet. Keine der sechs Fragen ist mehr offen.*

| Nr. | Frage | Verantw. | Status | Was daran hängt |
|---|---|---|---|---|
| 3.32 | Ausbildungsstellen: widersprüchlich – erst „nein", dann „haben wir aktuell auch schon". Vor Umsetzung der Karrierekarten klären | André | ✅ **beantwortet** (2026-09-25) | *2026-09-25 (Schleife 5): Alle drei Ausbildungsberufe werden aktiv, Karosserie und Lack mit Beginn Sommer 2027, Industriekaufmann/-frau ohne Hinweis. Umsetzung 5.26.* *Die drei Ausbildungsberufe stehen auf `/karriere` mit Schleier und Initiativ-Aufruf. Nach einer Zusage ist es ein Wort in `data/jobs.ts`. **Teilantwort 2026-09-10 (4.19):** „Ausbildungsbetrieb im Lackierhandwerk und Karosseriebauhandwerk" — die Richtung ist also „ja". Offen: Werden im kommenden Jahrgang Plätze besetzt, und bleibt Industriekaufmann/-frau (in 4.19 nicht genannt)?* |
| 3.33 | Bilder-Upload im Formular: Entscheidung „raus" steht, André sieht aber Nutzen zur Ersteinschätzung → finales Go, alternativ über reparatur.info kommunizieren | André | ✅ **beantwortet** | *2026-09-16: Fotos zur Ersteinschätzung gehen über die Schadenseite auf reparatur.info („Daten hochladen", 2.23). Das eigene Schadenformular ist abgeschaltet.* *Vorher:* *Die Upload-Felder sind am 2026-09-05 entfernt worden; an ihre Stelle trat eine Vorgangsnummer mit vorbereitetem E-Mail-Weg. **Diese Frage entscheidet, ob das so bleibt.*** |
| 3.34 | reparatur.info / PDR Cloud: Wird aktiv genutzt? Falls nein, kippt die Logik aus „Nr. 66 und 103" | André | ✅ **beantwortet: ja** | *2026-09-16: reparatur.info wird genutzt — der Kunde gibt `https://reparatur.info/bs-carcare-gmbh` als Ziel für „Schaden melden" vor. 2.23 umgesetzt.* *Vorher:* ⚠️ *„Nr. 66/103" nicht rekonstruierbar. Inhaltlich hängen daran sicher **2.23** (Weiterleitung statt eigenem Formular) und **3.33**. Als Lesart gekennzeichnet.* |
| 3.35 | Preisdarstellung Zusatzleistungen: „nicht bepreisen" vs. „Ab-Preise wären aus Kundensicht wünschenswert" – final entscheiden | André | ✅ **entschieden** | *2026-09-16: Zusatzleistungen werden **bepreist** — Festpreis, wo es einen gibt, sonst **„Preis nach Absprache"**. Umsetzung mit 2.26/2.11 (später). Festgehalten im Kopf von `data/zusatzleistungen.ts`; Schema ohne Festpreis ohne Preisfelder.* *Vorher:* *Betrifft 2.26 und 2.11 — die Liste kommt mit oder ohne Preise. Richtung aus Schleife 4 (2026-09-10): „exklusiv" und Lackaufbereitung künftig „nach Absprache/Aufwand" (4.4, 4.9), Aufpreise für Geländewagen/Transporter noch offen (4.7). Für die Zusatzleistungen selbst ist das **noch keine Entscheidung**.* |
| 3.36 | ~~Slogan-Wortlaut: Richtung klar, exakte Formulierung noch offen~~ | Oalab / André | 🔁 **in 5.4 aufgegangen** | *2026-09-25 (Schleife 5): André arbeitet einen Slogan zu; Layout und Vorgaben stehen in 5.4.* **Blockiert 2.7 und 2.8.** |
| 3.37 | „Bildtechnisch noch was ändern" (Teil 1) – unklar, ob Bildgrößen/-formate oder Darstellung gemeint waren | André | ✅ **erledigt 2026-10-06** (User) · vorher: Klärung | *2026-09-25 (Schleife 5): Im Meeting nicht besprochen.* *Rückfrage nötig — der Satz ist im Protokoll unvollständig.* |

---

## Was Schleife 1 hiervon bereits miterledigt hat

| Nr. | Befund |
|---|---|
| **3.2** | als Prinzip in `CLAUDE.md` verankert |
| **3.5** | halb — Popup schaltbar, Banner nicht · *am 2026-09-06 vervollständigt: Banner ebenfalls schaltbar* |
| **3.15** | bestätigt: Leasingrückgabe bleibt außerhalb von `ServiceLayout` |
| **3.17** | bewusst abgewichen — Formulare wurden vorgezogen |
| **3.31** | im konsolidierten Backlog bereits als Punkt „Partnerlogos" geführt |

## Sofort umsetzbar, ohne jede Zulieferung

~~**3.7** · **3.5** · **3.9**~~ — **alle drei am 2026-09-06 erledigt.**

---

## Befund zu 3.9 — was sich auf den Serviceseiten wirklich wiederholt

**Gemessen am ausgelieferten HTML der sieben Serviceseiten, nicht geschätzt.**

**Erstes Ergebnis, überraschend:** Vollständig **identischer** Fließtext gibt es fast
keinen — nur den Footer (Kontakt, Öffnungszeiten, Datenschutzhinweis), 330 Zeichen je
Seite. Das sind 12,4 % des Fließtextes, und Footer sind naturgemäß gleich.

**Der eigentliche Fund liegt eine Ebene tiefer:** Wiederholt wird nicht der Wortlaut,
sondern die **Aussage**. Vier Kartentitel stehen auf mehreren Seiten:

| Karte | auf wie vielen Seiten |
|---|---|
| „Full-Service auf über 3.000 m²" | **8** |
| „Meisterbetrieb seit 1998" | **7** |
| „Glasurit-Lackpartner" | 4 |
| „Privat-, Geschäfts- und Flottenkunden" | 3 |

Sie sitzen in der Sektion **„Warum CarCare Center Leipzig"** — in `ServiceLayout` fest
verdrahtet, also auf jeder der sieben Seiten. Das ist der Block, den 3.9 meint. Er steht
**in der Mitte** der Seite, nicht oben und nicht unten.

### Empfehlung: behalten, aber je Seite anders formulieren

**Nicht entfernen.** Der Kunde hat für den analogen Expertise-Block bereits entschieden,
dass er bleibt — Begründung im Backlog ohne Schleifenzuordnung und in `CLAUDE.md`:
Er hebt das Ranking der **Subseite**, und genau darauf zielt jede Leistungsseite
(„Smart Repair Leipzig"). Wer ihn auf eine Seite zusammenzieht, nimmt sechs Seiten
ihr Vertrauenssignal, um Text zu sparen, der Besucher nicht stört.

**Aber:** Drei nahezu wortgleiche Karten auf sieben Seiten sind aus SEO-Sicht das, was
1.15/R3 vermeiden sollen — austauschbarer Text. Der billige Weg ist nicht Löschen,
sondern **Zuschneiden**: „Meisterbetrieb seit 1998" kann auf der Felgenseite die
Felgenkompetenz belegen und auf der Lackseite die Lackkompetenz. Gleiches Signal,
anderer Satz, kein Verlust.

**Aufwand:** rund 20 Kartentexte. Sinnvoll **gemeinsam mit R3** zu machen, wenn die
Erklärtexte kommen — dann wird jede Seite in einem Durchgang eigenständig statt in zwei.

**Entscheidung liegt beim Kunden.** Ohne Freigabe wird hier nichts umgebaut.

**Nachtrag 2026-09-06 (Paket G): umgesetzt.** Nach Auszählung waren es nicht rund 20,
sondern **4 wortgleiche Karten auf 11 Seiten-Instanzen**; die übrigen waren bereits
differenziert. Alle sind jetzt je Seite eigenständig formuliert, „Meisterbetrieb" und
„1998" überall erhalten (Textregel 5). Die Abnahme durch den Kunden steht noch aus.
Beleg: `docs/paket-g-aufraeumen/tasks/2026-09-06-paket-g-tasks.md`, Phase 10.

---

**Verwandte Dateien**
`docs/backlog/README.md` · `docs/backlog/schleife-1.md` · `docs/backlog/schleife-2.md`
`docs/backlog/offene-punkte-konsolidiert.md`
