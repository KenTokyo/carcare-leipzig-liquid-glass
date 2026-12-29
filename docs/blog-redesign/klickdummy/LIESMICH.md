# Klick-Dummy „Wegweiser“, Version 2

Zeigt die neue Aufteilung der Wissensseite zum Durchklicken, bevor etwas auf die Website kommt.
Gewählt hat der User am 2026-12-29 Vorschlag 1 „Wegweiser“ aus `docs/blog-redesign/aufteilung/`, die Darstellung sollte deutlich hochwertiger werden.

## Bauen, ansehen, prüfen

```bash
npx tsx docs/blog-redesign/klickdummy/bauen.mjs     # 6 s, schreibt output/blog-klickdummy/blog-klickdummy.html
npx tsx docs/blog-redesign/klickdummy/pruefen.mjs   # alles, 2 Minuten
```

- Braucht ein `dist/` (`npm run build`), daraus kommt der Suchindex.
- Das Ergebnis ist **eine** Datei (3,7 MB) ohne Netzabruf. Sie geht per Doppelklick auf und liegt nicht im Git.
- Mit Adresse statt Doppelklick: `npx vite preview --outDir output/blog-klickdummy --port 4401 --strictPort --host localhost`, dann `http://localhost:4401`. Unter `http://localhost:4400` läuft der ältere Entwurf (`output/blog-vorschau`).
- Direkt zu einer Ansicht: `blog-klickdummy.html#lackaufbereitung`, am Handy `#handy/lackaufbereitung`.
- Auf einem echten Handy geöffnet entfällt das Handybild, die Seite füllt das Fenster.
- Teile der Prüfung laufen einzeln: `pruefen.mjs rundgang 390,1440`, `pruefen.mjs bedienung`, `pruefen.mjs rahmen`, `pruefen.mjs text`. Was sie nicht sieht, steht im Kopf von `pruefen.mjs`.
- Gegenprobe: Mit `GEGENPROBE=1` davor baut die Prüfung absichtlich Fehler ein, `rundgang` und `rahmen` müssen dann Funde melden.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `ansicht/` | kleine React-App. Kopf, Suche, Anfragefenster, Fragen, Abschluss und Fußzeile sind die **echten Bauteile** der Website, sie werden nur gelesen |
| `ansicht/grund/` | Verzeichnis links (`Wegweiser`), Zeile am Handy (`Ortszeile`), Wechsel zwischen den Ansichten (`wege`), Inhalte (`inhalt`), Ersatz für Adresse und Versand (`umgebung`) |
| `ansicht/uebersicht/`, `ansicht/artikel/`, `ansicht/werkzeuge/` | Übersicht, Artikelseite, die sieben Werkzeuge |
| `buehne/` | Rahmen mit der Leiste unten: ‹ ›, alle Ansichten, Computer oder Handy, „Neu in Version 2“ |
| `pruefung/` | Rundgang (Ort, Maße, Kontrast), Bedienung, Texte |

Texte der Artikel kommen aus `data/knowledgeArticles.ts`, Fotos, Fachwörter und Werkzeugtexte aus `docs/blog-redesign/vorschau/inhalt/`.

## Regeln

- An der Website ändert der Klick-Dummy nichts. Erst auf ein Ja des Users geht die Gestaltung in den Entwurf oder in die Seite.
- Hochladen nur auf Wunsch des Users.
- Bewegungen laufen auch, wenn Windows „Animationen aus“ meldet (Projektregel). Die Prüfung stellt genau das nach.
- Es wird nichts verschickt: Formulare lassen sich ausfüllen, der Versand endet in der Vorschau.
- Nichts Internes hineinschreiben, dieses Repo ist öffentlich.
