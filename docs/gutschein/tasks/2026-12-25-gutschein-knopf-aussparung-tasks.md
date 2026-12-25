# Gutschein: eigener Knopf oben rechts statt Pop-up

**Angelegt:** 2026-12-25 · **Branch:** `2026-12-25-gutschein-knopf` · **Ausgangsstand:** `75b1c92` (origin/main)
**Vorgänger:** `gutschein-aktion-2026-11-23-tasks.md` (OA-14, OA-17), `2026-11-30-gutschein-performance-tasks.md` (R35)

## Auftrag (User, 2026-12-25)
> „Ich möchte, dass die Anfrage und Funktion, einen Gutschein zu erwerben, weiterhin auf der Website bleibt, jedoch soll er
> separat als Button oben rechts neben den anderen beiden CTA-Buttons erscheinen. Der Pop-up soll dadurch dann wieder
> deaktiviert werden.“

**Auslegung**
- Pop-up der Startseite entfällt
- Leiste am rechten Rand („Hier Gutschein kaufen“) entfällt mit: Sie war das zugeklappte Pop-up, sonst stünden zwei Gutschein-Knöpfe gleichzeitig im Bild
- Anfragefenster (vier Schritte), Gutschein-Bereich der Startseite, Direktlink `/#gutschein` und Versand (`api/anfrage.ts`) bleiben unverändert
- Unter 1024 px gibt es oben rechts keine Knöpfe, sondern das Menü → Gutschein steht dort im Menü; sonst wäre er am Handy nur noch im Startseiten-Bereich zu finden

## Lösungswege, gemessen am Build vom 25.12.2026, 03:57
Luft zwischen Navbar-Reiter und Aussparung: Regel mindestens 20 px.

| Weg | Ergebnis | Urteil |
|---|---|---|
| A: dritte Pille im Stapel, Höhe 100 px bleibt | 3 × 28 px + Abstände = 92 px, 4 px Rand | verworfen, gequetscht |
| B: Stapel aus drei Pillen à 32 px, Aussparung 120 px | Lücke 25 bis 27 px bei 1024 bis 1536 | ✅ unter 1715 px |
| C: Kachel links neben den beiden Pillen, 84 × 78 px | Lücke −65 px (1280 bis 1536), −11 px (1720), 89 px (1920) | ✅ ab 1715 px mit schmalerem Reiter |
| D: Kachel überall, Navbar unter 1500 px als Hamburger | MacBook (1440) verlöre die sichtbaren Menüpunkte | verworfen |
| E: nur Geschenk-Symbol neben „Schaden melden“ | passt überall | verworfen, User lehnt Knöpfe ohne Beschriftung ab |

**Gewählt: B + C.** Ab 1715 px (Full HD des Users) steht die Kachel wörtlich „neben“ den beiden Knöpfen, darunter als dritter im selben Stapel.

### ✅ Phase 1: Knopf und Anordnung
* [x] `AktionsAussparung.tsx`: dritter Knopf „Gutschein anfragen“ mit Geschenk-Symbol, Hinweis beim Zeigen „Paket oder Wunschbetrag per Post“
* [x] `styles/aussparung.css`: unter 1715 px Stapel aus drei Pillen à 32 px (Aussparung 120 px hoch), ab 1715 px Kachel mit zweizeiliger Beschriftung links neben den beiden Pillen (100 px hoch wie bisher)
* [x] Navbar-Reiter ab 1715 px `clamp(928px, 100vw − 787px, 1000px)`, damit neben der Kachel mindestens 20 px frei bleiben
**Referenzen:**
`components/AktionsAussparung.tsx`
`styles/aussparung.css`

### ✅ Phase 2: Pop-up und Seitenleiste abschalten
* [x] `GutscheinDialog.tsx`: nur noch Anfragefenster und Auslöser `#gutschein` (auch Direktaufruf `/#gutschein`); Pop-up-Zeitsteuerung samt `webdriver`-Weiche entfernt
* [x] `GutscheinSeitenleiste.tsx`, `styles/gutschein.css` und Ereignis `carcare:startseite` entfernt; letzter Stand damit: Commit `75b1c92`
* [x] Formular lädt bei Absicht vor (Zeigen, Fokus, Berühren), vorher auf jeder Seite
* [x] Bildkonstanten des Startseiten-Bereichs nach `GutscheinBereich.tsx`; Bereich selbst samt Weihnachtsbild und „Schon ein Geschenk?“ unverändert
**Referenzen:**
`components/gutschein/GutscheinDialog.tsx`
`components/gutschein/GutscheinBereich.tsx`

### ✅ Phase 3: Smartphone und Tablet
* [x] „Gutschein anfragen“ oben im mobilen Menü (unter 1024 px); schließt das Menü und öffnet das Fenster
**Referenzen:**
`components/Navbar.tsx`

### ✅ Phase 4: Prüfwerkzeuge
* [x] `check-leerlauf.mjs`: Besucherdurchgang ohne Pop-up; meldet hart, wenn auf `/` ein Fenster von selbst aufgeht; Gegenprobe dazu
* [x] `check-aussparung.mjs`: 28 Breiten (neu 1714, 1715, 1728, 1786, 1787), Beschriftung auch in der Höhe, zwei neue Gegenproben
* [x] `check-navigation.mjs`: fünf Fälle, Knopf sichtbar und treffbar, Fenster mit Formular, Escape, Seite danach frei
**Referenzen:**
`scripts/check-leerlauf.mjs`
`scripts/check-aussparung.mjs`
`scripts/check-navigation.mjs`

### 🟨 Phase 5: Messen und Bilder (offen: `zeichnen` am Mac, echte Anfrage)
Alles am Build vom 25.12.2026, 04:03:46 (`npm run build` ohne Fehler). In diesem Ordner lagen auch ältere, nicht committete Änderungen vom Oktober.

**Gegenprüfung am reinen Commit `a0e14a7`** (eigener Checkout, Build 25.12.2026, 09:41:00, ohne Fehler): `nav` 91 von 91, `aussparung` in Ordnung, `leerlauf --besucher` in Ordnung (2 bis 7 Bilder, kein Fenster von selbst).

| Werkzeug | Ergebnis |
|---|---|
| `aussparung` | 29 Routen × 3 Fenster ohne Dauerüberdeckung; 28 Breiten, kleinste Lücke 22,3 px (1715 bis 1787); Gegenprobe 7 von 7 |
| `nav` | 91 von 91 |
| `leerlauf` | 29 Routen × 2 Fenster ohne Bilder im Leerlauf; Gleiten in Ordnung; als Besucher 3 bis 7 Bilder (vorher mit Pfeil 69 bis 88 am Desktop); kein Fenster geht von selbst auf; Gegenprobe (Besucherteil) meldet alles |
| `kontrast` | 6452 Textstellen, keine unter WCAG AA |
| `mobil` | 0 harte Befunde, 258 Hinweise (Schrift unter 12 px) |
| `zielgruppen` | alle Karten in Ordnung |
| `lektorat` (globale Texte) | 0 Korrekturen, 2 Hinweise |
| `tote-dateien` | in Ordnung |
| `test:email` | in Ordnung, samt Gutschein-Mails (Versand nachgestellt, nichts verschickt), mit der noch nicht committeten Testdatei vom Oktober. ⚠️ Mit der Testdatei auf `main` schlägt er fehl, siehe Auffälligkeit 4 |
| `meta` | 29 Seiten im Korridor |
| `zeichnen` | ⚠️ **kein Urteil:** 29 Routen × 4 Fenster ohne Meldung, aber die Gegenprobe schlägt auf diesem Windows-Rechner fehl (eingespielter Fehler: Lücke 0,0 %, 0 Masken). Nachholen am Mac |
| `cls` | 0 harte Befunde, 8 Hinweise (0,010 bis 0,054, Verursacher `body` nach etwa 300 bis 465 ms; 0,054 und 0,043 standen so schon am 16.10. im Protokoll) |

* [x] Sichtprüfung: Ecke an acht Breiten, Startseite 1920 × 945, mobiles Menü, Anfragefenster am Handy, bei 1024 und 1920
* [ ] Nicht geprüft: echte Gutscheinanfrage bis ins Postfach, echtes Gerät, Safari, Deployment

### ✅ Phase 6: Bereich der Gutscheinaktion entfernt
**Auftrag (User, 2026-12-25):** keine Informationen zur Aktion mehr, nur die Möglichkeit, einen Gutschein zu bestellen; ganze Seite nach Resten absuchen.
* [x] Bereich „Gutscheinaktion“ der Startseite entfernt (Kicker, „Fahrzeugpflege als Geschenk.“, Ablauf, Weihnachtsbild mit „Schon ein Geschenk?“); letzter Stand: Commit `f0c0ebd`
* [x] Weihnachtsbild aus `public/assets/gutschein/` entfernt; es stand nur dort
* [x] Suche über alle 30 Seiten im Browser (Text, Alternativtexte, Meta, JSON-LD, Suchindex): vorher Reste nur auf der Startseite, danach keine. Übrig sind der Knopf oben rechts, der Eintrag im mobilen Menü und die Sätze zur Gutscheinanfrage in der Datenschutzerklärung
* [x] Formular und Mails waren schon ohne Bezug zur Aktion oder zu Weihnachten, unverändert
* [x] Build 25.12.2026, 19:08:18: `nav` 91 von 91, `leerlauf --besucher` in Ordnung, `/` in `mobil`, `cls` und `kontrast` ohne harte Befunde, `tote-dateien` in Ordnung
* [ ] Folge: Die Seitensuche findet zu „Gutschein“ nichts mehr. Löst sich mit einer eigenen Gutscheinseite (Vorschlag liegt beim User)
**Referenzen:**
`pages/HomePage.tsx`
`components/gutschein/GutscheinDialog.tsx`

## Kommentare
**Eingehalten:** unter 700 Zeilen je Datei ✅, Mobile-First (Eintrag im Menü) ✅, keine Gedankenstriche im sichtbaren Text ✅, Knopf beschriftet statt nur Symbol ✅, gemessen statt geschätzt ✅, keine neuen Backlog-Nummern ✅, Prüfwerkzeuge mit Gegenprobe ✅
**Auffälligkeiten (nach Schwere):**
1. 🟡 **Mittel:** `npm run zeichnen` erkennt auf dem Windows-Rechner den eingespielten Fehler gar nicht, weder als Lücke noch an den Ebenen (`--gegenprobe`, 25.12., Exit 1). Ein Lauf ohne Befund belegt dort also nichts, obwohl das Werkzeug „Ebenen in Ordnung“ meldet; Ursache nicht untersucht, passt zu R32-b in `docs/mac-zeichenluecken/tasks/2026-10-19-mac-zeichenluecken-optimierung-tasks.md`
2. 🟢 **Gering:** Zwischen 1024 und 1714 px ist neben den beiden Pillen kein Platz (Lücke −65 px), dort steht der Gutschein darunter statt daneben. Daneben ginge nur mit kürzeren Menüpunkten oder Hamburger-Menü.
3. 🟢 **Gering:** O2 bis O6 der Performance-Optimierung sind durch den Wegfall des Pop-ups erledigt, nachgetragen in `2026-11-30-gutschein-performance-optimierung-tasks.md`. O7 (Haupt-Bundle aufteilen) bleibt offen.
4. 🟢 **Gering:** `npm run test:email` schlägt auf `main` fehl, unabhängig vom Gutschein: Die Testdatei erwartet ein normales Leerzeichen vor „€“, die Preise tragen seit dem Lektorat (Oktober) ein geschütztes. Der Versand selbst ist in Ordnung (mit angepasstem Muster geprüft). Die Korrektur liegt in den nicht committeten Oktober-Änderungen an `scripts/test-email.tsx`.
