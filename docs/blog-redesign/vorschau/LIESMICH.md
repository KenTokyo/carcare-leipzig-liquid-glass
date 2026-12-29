# Vorschau der neuen Blogseite

> **Seit 2026-12-29 nur noch Archiv.** Aus dem abgenommenen Klick-Dummy ist die echte Seite `/wissen` geworden (`components/wissen/`, `data/wissen/`).
> Dieser Entwurf lässt sich weiter bauen, wird aber nicht mehr weiterentwickelt und ist nicht mehr online.

Klickbarer Gestaltungsvorschlag für die Wissensseite und die sieben Artikel. Er steht neben der Website und ändert an ihr nichts.
Planung und Stand: `docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md`

## Blog-Testseite: <https://carcare-blog-vorschlag.vercel.app>

Dort liegt die echte Website mit der neuen Wissensseite, also genau `dist/`. Ohne Anmeldung erreichbar, für Suchmaschinen gesperrt. Die Adresse ohne Pfad führt auf `/wissen`, Formulare verschicken nichts. Eigenes Vercel-Projekt: Live-Seite, Testseite `test` und Git bleiben unberührt.

| Befehl | Wirkung |
|---|---|
| `npm run blog-testseite` | lädt `dist/` hoch und vergleicht danach jede Datei und jede Weiterleitung. Nur auf Wunsch des Users. Braucht die Vercel-CLI; ist sie abgemeldet, öffnet sich die Anmeldung im Browser (OALAB-Konto) |
| `npm run blog-testseite -- --ansehen` | dieselbe Fassung nur am Rechner: <http://localhost:4402> |
| `npm run blog-testseite -- --pruefen` | vergleicht nur, was online steht |
| `ADRESSE=https://carcare-blog-vorschlag.vercel.app npm run wissen` | klickt den Wissensbereich dort durch |

Vorher `npm run build`, sonst bricht der Befehl ab.

## Befehle für den alten Entwurf (aus dem Projektordner)

| Befehl | Wirkung |
|---|---|
| `npx tsx docs/blog-redesign/vorschau/bauen.mjs` | baut die Vorschau nach `output/blog-vorschau/` (`--neu` leert den Ordner vorher) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/pruefen.mjs` | prüft Aufbau, Textregeln, Maße in neun Breiten, Bedienung und Kontrast (etwa 15 s) |
| `npx tsx docs/blog-redesign/vorschau/werkzeug/safari.mjs` | vergleicht die Aufteilung in Safaris Technik mit Chrome, alle Ansichten (etwa 8 s, nur am Mac) |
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

1. Artikel in `data/knowledgeArticles.ts` schreiben, Foto, Zusätze und Werkzeug in `data/wissen/artikel.ts` und `data/wissen/titel.ts`
2. `npm run build`, `npm run wissen`, `npm run lektorat`; für die Notizseite `notizseite.mjs`, `bestand.mjs`
3. Neuen Text auf die Notizseite „Inhalte der Blogseite“ im oalab Hub bringen (Kunde BS CarCare GmbH, Projekt „Aufbau und Erweiterung der Blogseite“): neuen Artikel anhängen oder die ganze Seite ersetzen. Beim Ersetzen vorher lesen und übernehmen, was nur im Hub steht: die genauen Fragen zu Felgen, Hagel und Hochvolt (dieses Repo ist öffentlich). Danach zurücklesen und vergleichen
4. `npm run build`, dann `npm run blog-testseite`

Alles außer dem Hochladen läuft nach `npm install` ohne Zugang. Fehlt den Prüfungen der Browser, holt ihn `node scripts/ensure-chromium.mjs`.
