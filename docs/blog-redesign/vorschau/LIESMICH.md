# Vorschau der neuen Blogseite

Klickbarer Gestaltungsvorschlag für `/autoaufbereitung-wissen` und die sieben Artikel. Er steht neben der Website und ändert an ihr nichts.
Online: <https://carcare-blog-vorschlag.vercel.app> (ohne Anmeldung, für Suchmaschinen gesperrt)
Planung und Stand: `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md`

## Befehle (aus dem Projektordner)

| Befehl | Wirkung |
|---|---|
| `npx tsx docs/blog-redesign/vorschau/bauen.mjs` | baut die Vorschau nach `output/blog-vorschau/` (`--neu` leert den Ordner vorher) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/pruefen.mjs` | prüft Aufbau, Textregeln, Maße in neun Breiten, Bedienung und Kontrast (etwa 15 s) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/safari.mjs` | vergleicht die Aufteilung in Safaris Technik mit Chrome, alle Ansichten (etwa 8 s, nur am Mac) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/bereitstellen.mjs` | bringt die gebaute Vorschau online und vergleicht jede Datei (`--pruefen` prüft nur; hochladen nur auf Wunsch des Users) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/notizseite.mjs` | schreibt `docs/blog-redesign/hub-notizseite.md`, den Inhalt der Notizseite im oalab Hub |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/bestand.mjs` | vergleicht Vorschau und Notizseite mit den Texten der echten Website |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/aufnahme.mjs <ordner> blog,390,844` | macht Bildschirmfotos |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/vergleichsbilder.mjs` | erneuert die Bilder „Heute“ und „Vorschlag“ in der Ansicht „Konzept“, danach neu bauen |

## Ordner

- `inhalt/`: alle Texte und Daten. `bestand.mjs` hält die heutigen Texte im Wortlaut, `uebersicht.mjs` und `artikelzusatz.mjs` die neuen, `themen.mjs` die 23 Themenvorschläge, `verweise.mjs` die Adressen der Vorschau.
- `vorlage/`: erzeugt daraus das HTML
- `stil/`, `skript/`: Gestaltung und Bedienung, ohne zusätzliche Bibliotheken
- `werkzeug/`: Prüfungen und Aufnahmen
- `bild/`: die zwei Vergleichsbilder

Die Artikeltexte kommen direkt aus `data/knowledgeArticles.ts`. Neue Artikel dort erscheinen nach dem nächsten Bau von selbst; dazu je einen Eintrag in `KARTEN` (`uebersicht.mjs`) und `ZUSATZ` (`artikelzusatz.mjs`) anlegen.

## Neuer Inhalt: Reihenfolge

1. Artikel in `data/knowledgeArticles.ts` schreiben
2. `bauen.mjs`, `pruefen.mjs`, `notizseite.mjs`, `bestand.mjs`
3. Neuen Text auf die Notizseite „Inhalte der Blogseite“ im oalab Hub bringen (Kunde BS CarCare GmbH, Projekt „Aufbau und Erweiterung der Blogseite“): neuen Artikel anhängen oder die ganze Seite ersetzen. Beim Ersetzen vorher lesen und übernehmen, was nur im Hub steht: die genauen Fragen zu Felgen, Hagel und Hochvolt (dieses Repo ist öffentlich). Danach zurücklesen und vergleichen
4. `safari.mjs`, dann `bereitstellen.mjs`

Gegen die Adresse statt gegen den Ordner prüfen: `VORSCHAU_ADRESSE=https://carcare-blog-vorschlag.vercel.app` vor `pruefen.mjs`, `safari.mjs` oder `aufnahme.mjs` setzen.

`bereitstellen.mjs` braucht die Vercel-CLI, angemeldet im OALAB-Konto. Alles andere läuft nach `npm install` ohne Zugang. Fehlt den Prüfungen der Browser, holt ihn `node scripts/ensure-chromium.mjs`.
