# Push-Stand

> **Automatisch erzeugt** mit `npm run push-stand` am 29.12.2026, 13:45, vor dem Push — nicht von Hand bearbeiten.
> Wird bei jedem Push neu erzeugt und mitcommittet (Regel: `CLAUDE.md`, Abschnitt „Push-Stand").
> Der oberste Commit eines Pushs ist diese Übersicht selbst („Docs: Push-Stand …"). Frühere Pushes: [verlauf.md](verlauf.md).

Repository `KenTokyo/carcare-leipzig-liquid-glass` · Hauptbranch `main` · Remote-Stand: 29.12.2026, 13:44 (`git fetch`)

## 1. Branches: lokal und GitHub

| Branch | Lokal | GitHub | Stand |
|---|---|---|---|
| `main` | `31842bd` | `9ec1570` | 26 hinter GitHub (erst pullen) |
| `2026-11-30-seiten-code-aufteilen` | `c816a86` | — | neu, 1 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `2026-12-29-altdomains-formulare-frankfurt` | `8416c88` | — | neu, 1 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `2026-12-29-koordinaten-google-pin` | `e7b94d6` | — | neu, 1 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `claude/sharp-lumiere-dbe748` | `4dbab5a` | — | neu, 2 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `test` | `1e55fd2` | `409e195` | 4 vor GitHub (kommt mit dem Push) |
| 3 weitere lokale Branches | – | – | gleich mit GitHub |
| 15 weitere Branches nur auf GitHub | – | – | alle in `main` enthalten |

## 2. Commits in diesem Push

| Commit | Datum | Autor | Inhalt | Dateien | Abhängigkeiten | Auf GitHub |
|---|---|---|---|---|---|---|
| `8416c88` | 29.12.2026, 13:39 | oalabhypercode | Alte Zweitdomains auf die neuen Seiten, Formularfunktion in Frankfurt | 10 | — | **kommt mit diesem Push** |
| `dad48cf` | 29.12.2026, 13:44 | oalabhypercode | Merge: Alte Zweitdomains und Formularfunktion in Frankfurt auf die Testseite | 10 | — | **kommt mit diesem Push** |
| `e7b94d6` | 29.12.2026, 13:27 | oalabhypercode | SEO: Koordinaten im JSON-LD auf den Pin des Google-Profils korrigiert | 1 | — | **kommt mit diesem Push** |
| `1e55fd2` | 29.12.2026, 13:44 | oalabhypercode | Merge: Koordinaten vom Google-Pin auf die Testseite | 1 | — | **kommt mit diesem Push** |

Dazu als oberster Commit: diese Übersicht.

## 3. Nach dem Pull an anderen Standorten

| Schritt | Warum |
|---|---|
| `git fetch --prune`, `git checkout test` | holt den Branch; `main` ändert sich mit diesem Push nicht |
| kein `npm install` nötig | Abhängigkeiten und Lockfile ändern sich mit diesem Push nicht |
| Konfiguration geändert | `vercel.json` |
| Kontrolle | `git log --oneline -5 test`: oben „Docs: Push-Stand …", darunter `1e55fd2`, `e7b94d6`, `dad48cf`, `8416c88` |

## 4. Nur auf dem Rechner, von dem gepusht wurde

| Was | Stand |
|---|---|
| Unversioniert | `docs/livegang-pruefung/` |
| Uncommittete Änderungen | keine |
| Lokale Branches ohne GitHub-Gegenstück | 11, alle Commits schon auf GitHub: `2026-10-17-mobil-akkordeon-faq`, `2026-10-18-ablauf-schleier`, `2026-10-18-akkordeon-bewegung`, `2026-10-19-akkordeon-mittig-maus`, `2026-10-19-mac-zeichenluecken`, `2026-10-19-nav-mobil-menue`, `2026-10-19-vite-worktrees-ignorieren`, `2026-11-30-gutschein-performance`, `claude/gifted-goldberg-939324`, `claude/quizzical-driscoll-12ff68`, `worktree-service-links-fix` |
| Weitere Worktrees | 4 |
| Stash-Einträge | 1 |

## 5. Inhaltlich offen

### Folgepunkte aus den Planungen dieses Pushs

| Punkt | Planung |
|---|---|
| O1 — Formularversand beim Hosting über KUPPER IT (🟠 hoch; seit 23.10. laut User geregelt, Live-Test nach dem… | `docs/rechtsseiten/tasks/2026-10-04-impressum-datenschutz-ki-optimierung-tasks.md` |
| O2 — Kopien im Versandpostfach (🟡 mittel, seit 23.10. dringlicher) | `docs/rechtsseiten/tasks/2026-10-04-impressum-datenschutz-ki-optimierung-tasks.md` |
| O2 — Rund um die DNS-Umstellung · OALAB mit KUPPER IT | `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md` |
| O3 — Leder-, Stoff- und Kunststoffreparatur (Fund 2) · André | `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md` |
| O4 — Branchenverzeichnisse mit alten Daten (Fund 3) · André oder OALAB mit Zugang | `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md` |
| O5 — Belege der Altseite nutzen (Fund 4) · Vorschlag, nur auf Zuruf des Users | `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md` |
| O6 — Alte Zweitdomains beim Domainanbieter (Phase 6, Fund 1) · KUPPER IT | `docs/weiterleitungen-altseite/tasks/2026-10-16-weiterleitungen-altseite-optimierung-tasks.md` |

### Backlog gesamt: 18 offene Punkte

Automatisch aus `docs/backlog/` — dort gepflegt, hier nur abgelesen.

<details>
<summary>Schleife 2: 1 offen</summary>

| Nr | Aufgabe | Status | Wer |
|---|---|---|---|
| 2.27 | Liste lokaler Jobbörsen / Arbeitsamt / Recruiting-Portale notieren – für spätere Weiterleitung auf die offizi… | offen | André |

Quelle: `docs/backlog/schleife-2.md`

</details>

<details>
<summary>Schleife 3: 1 offen</summary>

| Nr | Aufgabe | Status | Wer |
|---|---|---|---|
| 3.22 | Wissensdatenbank-Seite bleibt vorerst Platzhalter, wird komplett neu gestaltet | offen | Oalab |

Quelle: `docs/backlog/schleife-3.md`

</details>

<details>
<summary>Schleife 4: 0 offen</summary>


Quelle: `docs/backlog/schleife-4.md`

</details>

<details>
<summary>Schleife 5: 7 offen</summary>

| Nr | Aufgabe | Status | Wer |
|---|---|---|---|
| 5.1 | Projekt: Livegang in der Woche ab 28.09.2026 vorbereiten. Dieses Meeting ist die letzte Abstimmung davor; KUP… | offen | OALAB |
| 5.11 | Alle Seiten › Fuhrparkservice: Fuhrparkfoto ohne die generierte Person. Links im Bild wurde eine Person hinzu… | offen | OALAB |
| 5.12 | Startseite › Schadenreise, Schritt 02: Eine echte Schadenaufnahme fotografieren. André: „Ich kann auch eine s… | offen | André |
| 5.35 | Fahrzeugaufbereitung: Foto einer Heißvernebelung mit sichtbarem Dampf. André: Das „kann ich auch noch mal ver… | offen | André |
| 5.37 | Fahrzeugaufbereitung › „Ergebnisse, die man sieht": Die Galerie mit den gelieferten Fotos füllen: Innenaufber… | offen | OALAB |
| 5.42 | Fahrzeugaufbereitung › Galerie: Foto Endkontrolle: ein Mitarbeiter prüft den Lack eines fertigen Fahrzeugs. A… | offen | André |
| 5.43 | Unfallinstandsetzung › Reparaturleistungen: Neue Karte „Classic Cars (Old- und Youngtimer)". Bilder: der vorh… | offen | OALAB (Karte, Text) · André (… |

Quelle: `docs/backlog/schleife-5.md`

</details>

<details>
<summary>Schleife 6: 2 offen</summary>

| Nr | Aufgabe | Status | Wer |
|---|---|---|---|
| 6.10 | Livegang › Google: Indexierung der neuen Unterseiten mit Falk klären. Die vielen neuen Unterseiten müssen bei… | offen | OALAB · KUPPER IT |
| 6.19 | Livegang › alte Website: Inhalte der alten Website sichern lassen (Backup), bevor umgestellt wird. | ⏸️ zurückgestellt (User, 28.09.) | OALAB · KUPPER IT |

Quelle: `docs/backlog/schleife-6.md`

</details>

<details>
<summary>Repo-Befunde, Schleife 1 und Querschnitt: 7 offen</summary>

| Nr | Aufgabe | Status | Wer |
|---|---|---|---|
| R5 | Impressumsangaben vervollständigen. Vier Angaben fehlen: Telefonnummer (Altseite nennt zwei), Handwerkskammer… | offen · Berufsbezeichnung geliefert (4.11: „Meisterbetrieb… | André |
| R6 | Datenschutzerklärung schreiben. `/datenschutz` ist ein Gerüst. Faktenblatt liegt bereit, mit technischem Nach… | offen · Zeitpunkt: zum Schluss (User 2026-09-16) · neues Pf… | André + Datenschutzbeauftragt… |
| – | Anhalte-Möglichkeit für die drei automatisch laufenden Videos (WCAG 2.2.2: Bewegung über 5 s braucht Pause/St… | offen, aufgenommen 2026-09-10 (`docs/betriebsvideo/tasks/20… | OALAB |
| – | Drohnen- und Rohclips aus der Lieferung vom 2026-09-07 sind ungenutzt. Sie decken die offenen Fotopunkte 3.23… | 🟨 teilweise — am 2026-09-23 sind 3 der 12 Drohnenclips als… | OALAB |
| R17 | Der Kontrastwächter kann Text am Verlaufsrand der Partnerliste melden. Am 2026-09-21 meldete ein Lauf „Porsch… | offen, aufgenommen 2026-09-21 | OALAB |
| – | `ITEMS` gegen `serviceCatalog` prüfen, ableiten oder bewusst trennen; Wächter erwägen | offen | OALAB |
| – | Visueller Nachweis des gepinnten Zustands wurde nie erbracht | offen | OALAB |

Quelle: `docs/backlog/offene-punkte-konsolidiert.md`

</details>
