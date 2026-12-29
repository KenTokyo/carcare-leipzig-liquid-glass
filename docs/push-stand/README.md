# Push-Stand

> **Automatisch erzeugt** mit `npm run push-stand` am 29.12.2026, 15:18, vor dem Push — nicht von Hand bearbeiten.
> Wird bei jedem Push neu erzeugt und mitcommittet (Regel: `CLAUDE.md`, Abschnitt „Push-Stand").
> Der oberste Commit eines Pushs ist diese Übersicht selbst („Docs: Push-Stand …"). Frühere Pushes: [verlauf.md](verlauf.md).

Repository `KenTokyo/carcare-leipzig-liquid-glass` · Hauptbranch `main` · Remote-Stand: 29.12.2026, 15:18 (`git fetch`)

## 1. Branches: lokal und GitHub

| Branch | Lokal | GitHub | Stand |
|---|---|---|---|
| `main` | `9ec1570` | `e3eb802` | 5 hinter GitHub (erst pullen) |
| `2026-12-25-blog-redesign` | `d400929` | `5c3e280` | 19 vor GitHub (kommt mit dem Push) |
| `claude/frosty-chaum-e06c4d` | `318aaee` | — | neu, 1 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `claude/gracious-nightingale-5061fb` | `a04f938` | — | neu, 1 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `startseite-ladezeit` | `a683f58` | — | neu, 13 Commit(s) noch nicht auf GitHub, Branch wird nicht gepusht |
| `test` | `443fb7c` | `be77fcd` | 33 hinter GitHub (erst pullen) |
| 16 weitere lokale Branches | – | – | gleich mit GitHub |
| 1 weitere Branches nur auf GitHub | – | – | alle in `main` enthalten |

## 2. Commits in diesem Push

| Commit | Datum | Autor | Inhalt | Dateien | Abhängigkeiten | Auf GitHub |
|---|---|---|---|---|---|---|
| `f456a85` | 28.12.2026, 23:55 | oalabhypercode | Merge main in 2026-12-25-blog-redesign (Stand 27.12.: Gutschein-Gültigkeit) | 8 | — | **kommt mit diesem Push** |
| `1a124b5` | 29.12.2026, 00:18 | oalabhypercode | Blog-Entwurf: Adresse und Überschrift entschieden, Kopfzeile wie live, Prüfung läuft unter Windows | 15 | — | **kommt mit diesem Push** |
| `7b1ea6d` | 29.12.2026, 01:34 | oalabhypercode | Blog-Entwurf: zwei Aufteilungen zur Auswahl (Wegweiser, Register) | 10 (9 neu) | — | **kommt mit diesem Push** |
| `b349125` | 29.12.2026, 03:07 | oalabhypercode | Blog: Klick-Dummy zum Wegweiser, Version 2 | 55 (54 neu) | — | **kommt mit diesem Push** |
| `5886a93` | 29.12.2026, 03:12 | oalabhypercode | Blog: Klick-Dummy ohne Scrollbalken im Handybild, Prüfung mit Gegenprobe | 6 | — | **kommt mit diesem Push** |
| `b8ba861` | 29.12.2026, 03:19 | oalabhypercode | Blog: Klick-Dummy auch am echten Handy im Rahmen, schnelle Klicks sauber | 5 | — | **kommt mit diesem Push** |
| `f8ebd88` | 29.12.2026, 03:26 | oalabhypercode | Blog: Klick-Dummy mit eigener Ansicht für die Fußzeile, Sprünge aufgeräumt | 6 | — | **kommt mit diesem Push** |
| `a328fe3` | 29.12.2026, 03:31 | oalabhypercode | Blog: Klick-Dummy Version 2 gezeigt, Lackschnitt ohne gestückelte Haarlinien | 2 | — | **kommt mit diesem Push** |
| `a651045` | 29.12.2026, 04:14 | oalabhypercode | Blog: Klick-Dummy unter localhost:4401 erreichbar, Verzeichnis zeigt die Maus überall in lesbarem Blau | 4 | — | **kommt mit diesem Push** |
| `ac2f5a1` | 29.12.2026, 04:19 | oalabhypercode | Blog: Klick-Dummy ohne graue Linie am Rand bei 125 und 150 Prozent Bildschirmgröße | 2 | — | **kommt mit diesem Push** |
| `7ad6966` | 29.12.2026, 05:06 | oalabhypercode | Blog: Klick-Dummy Version 3, jedes Foto liegt groß und durchscheinend auch hinter Text und Bild | 27 (4 neu) | — | **kommt mit diesem Push** |
| `c2c8cc2` | 29.12.2026, 05:44 | oalabhypercode | Blog: Version 3 abgenommen, Prüfung für Google und KI-Suche und Plan für den Einbau in die Wissensseite | 1 | — | **kommt mit diesem Push** |
| `a683f58` | 29.12.2026, 11:47 | oalabhypercode | Blog: Version 3 als echte Wissensseite unter /wissen, geprüft für Google und KI-Suche | 161 (88 neu) | package.json | **kommt mit diesem Push** |
| `d71a169` | 29.12.2026, 14:44 | oalabhypercode | Blog: acht neue Artikel als Entwürfe, nur in der eigenen Entwurfsfassung zu sehen | 79 (33 neu) | package.json | **kommt mit diesem Push** |
| `9a23dcb` | 29.12.2026, 15:04 | oalabhypercode | Blog: Prüfung des Wissensbereichs tippt erst, wenn der Knopf wirklich zu sehen ist | 2 | — | **kommt mit diesem Push** |
| `d400929` | 29.12.2026, 15:17 | oalabhypercode | Blog: neue Wissensseite steht auf der Blog-Testseite und ist dort geprüft | 3 | — | **kommt mit diesem Push** |

Dazu als oberster Commit: diese Übersicht.

## 3. Nach dem Pull an anderen Standorten

| Schritt | Warum |
|---|---|
| `git fetch --prune`, `git checkout 2026-12-25-blog-redesign` | holt den Branch; `main` ändert sich mit diesem Push nicht |
| kein `npm install` nötig | Abhängigkeiten und Lockfile ändern sich mit diesem Push nicht |
| npm-Skripte | neu: `npm run wissensbilder`, neu: `npm run wissen`, neu: `npm run wissen-entwuerfe`, neu: `npm run blog-testseite`, neu: `npm run kopf-assets` |
| Konfiguration geändert | `vercel.json`, `vite.config.ts`, `.gitignore`, `tsconfig.json` |
| Kontrolle | `git log --oneline -9 2026-12-25-blog-redesign`: oben „Docs: Push-Stand …", darunter `d400929`, `9a23dcb`, `d71a169`, `a683f58`, `c2c8cc2`, `7ad6966`, `ac2f5a1`, `a651045` |

## 4. Nur auf dem Rechner, von dem gepusht wurde

| Was | Stand |
|---|---|
| Unversioniert | `parallax-scroll-kit/` |
| Uncommittete Änderungen | 1 Datei(en): `.claude/launch.json` |
| Lokale Branches ohne GitHub-Gegenstück | 34, alle Commits schon auf GitHub: `2026-09-25-schleife-5-import`, `2026-09-27-schleife-5-paket-1`, `2026-09-28-schleife-6-import`, `2026-09-28-schleife-6-umsetzung`, `2026-10-02-stimmen-zusatzregeln`, `2026-10-04-rechtsseiten-und-texte`, `2026-10-05-karriere-fotos`, `2026-10-05-performance-glas`, `2026-10-06-lektorat`, `2026-10-16-r23-fusszeile-cls`, `2026-10-17-r24-404-seite`, `2026-11-19-design-schrift`, `2026-12-25-bewerbungsformular`, `2026-12-25-gutschein-knopf`, `2026-12-25-gutscheinaktion-entfernen`, `2026-12-25-gutscheinseite`, `2026-12-27-gutschein-gueltigkeit`, `aussparung-beschriftete-aktionen`, `claude/affectionate-shirley-ebfce4`, `claude/hopeful-colden-aa3a3f`, `claude/mystifying-heisenberg-57ec44`, `claude/xenodochial-swartz-56b9db`, `fix/dummy-waechter-anerkennung`, `fix/matomo-aussage`, `fix/prerender-vercel`, `nachtraege/versand-und-waechterdoku`, `optimierung/react-typen`, `paket-d/karriere-navigation`, `paket-e/formularversand`, `paket-e/vorauswahl-und-alle-anfragearten`, `paket-e/zusatzleistungen-zeitstrahl-dialog`, `paket-f/schadenformular`, `rechtsseiten/impressum-datenschutz`, `schleife-1/paket-b` |
| Weitere Worktrees | 10 |
| Stash-Einträge | 1 |

## 5. Inhaltlich offen

### Folgepunkte aus den Planungen dieses Pushs

| Punkt | Planung |
|---|---|
| Phase 9: Inhalte | `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md` |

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
