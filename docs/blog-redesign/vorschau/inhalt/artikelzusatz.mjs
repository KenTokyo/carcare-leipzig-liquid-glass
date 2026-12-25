// Zusätze je Artikel für die neue Vorlage. Die Artikeltexte selbst kommen unverändert aus data/knowledgeArticles.ts.
// `stand` = letzte inhaltliche Änderung laut Git (2026-12-25 ausgelesen), `baustein` = eigener Block des Artikels.

export const VERANTWORTLICH = 'André Bosse'; // Impressum, „Redaktionell verantwortlich“ nach § 18 Abs. 2 MStV

export const ZUSATZ = {
  'was-ist-autoaufbereitung': { stand: '2026-10-08', baustein: 'vergleich', ablaufBild: 'waesche', tippBild: 'versiegeln', preis: true, leistung: ['Fahrzeugaufbereitung Leipzig', '/fahrzeugaufbereitung-leipzig'] },
  innenaufbereitung: { stand: '2026-10-08', baustein: 'vorher', ablaufBild: 'pinsel', tippBild: 'leder', preis: true, leistung: ['Innenaufbereitung Leipzig', '/innenaufbereitung-leipzig'] },
  lackaufbereitung: { stand: '2026-10-08', baustein: 'lackschnitt', ablaufBild: 'maschine', tippBild: 'endkontrolle', ohnePreis: 'aufwand', leistung: ['Außenaufbereitung Leipzig', '/aussenaufbereitung-leipzig'] },
  'leasingrueckgabe-vorbereiten': { stand: '2026-09-06', baustein: 'checkliste', ablaufBild: 'felge', tippBild: 'rundum', leistung: ['Leasingrückgabe Leipzig', '/leasingrueckgabe-leipzig'] },
  'dellen-ohne-lackieren-entfernen': { stand: '2026-09-06', baustein: 'dellencheck', ablaufBild: 'heck', tippBild: 'endkontrolle', leistung: ['Dellenentfernung Leipzig', '/dellenentfernung-leipzig'] },
  'spot-repair': { stand: '2026-10-06', baustein: 'flaeche', ablaufBild: 'maschine', tippBild: 'schweissen', leistung: ['Smart Repair Leipzig', '/smart-repair-leipzig'] },
  farbtongenauigkeit: { stand: '2026-09-29', baustein: 'farbton', ablaufBild: 'lackglanz', tippBild: 'sportheck', leistung: ['Autolackierung Leipzig', '/autolackierung-leipzig'] },
};

// Für Artikel ohne Paketpreis: Überschrift und Satz, beides aus den Antworten der Website abgeleitet (data/faqs.ts).
export const OHNE_PREIS = {
  voranschlag: ['Für Reparaturen gibt es keinen Listenpreis.', 'Der Aufwand hängt vom Schadenbild ab. Sie erhalten dafür einen Kostenvoranschlag.'],
  aufwand: ['Lackaufbereitung berechnen wir nach Aufwand.', 'Sie geht über die Politur der Brillant Außenpflege hinaus. Dieses Paket gibt es ab 169 €.'],
};

// Preise stehen so auf der Leistungsseite (inklusive Mehrwertsteuer, Aufpreise nach Fahrzeuggröße).
export const PREISE = {
  titel: 'Diese Pakete haben einen festen Einstiegspreis.',
  zeilen: [['Brillant Außenpflege', 'ab 169 €'], ['Intensiv Innenraumreinigung', 'ab 199 €'], ['Premiumpflege innen und außen', 'ab 299 €']],
  hinweis: 'Inklusive gesetzlicher Mehrwertsteuer. Aufpreis für SUV und Großraumlimousine 20 %, für Transporter 50 %.',
};

export const VERGLEICH = {
  titel: 'Autowäsche oder Aufbereitung?',
  text: 'Die Wäsche holt den Schmutz herunter. Die Aufbereitung kümmert sich um das, was danach noch zu sehen ist.',
  zeilen: [
    ['Schmutz auf Lack und Scheiben', 'ja', 'ja'],
    ['Felgen, Falze und Türrahmen von Hand', 'nein', 'ja'],
    ['Polster, Leder und Cockpit', 'nein', 'ja'],
    ['Flugrost, Teer und Harz vom Lack lösen', 'nein', 'ja'],
    ['Waschspuren auspolieren', 'nein', 'ja, wenn der Klarlack es zulässt'],
    ['Lack versiegeln', 'nur kurz haltbar', 'auf vorbereitetem Lack'],
    ['Gerüche an der Ursache behandeln', 'nein', 'ja'],
  ],
};

export const VORHER = {
  titel: 'Speckig oder samtig: derselbe Stoff, einmal gereinigt.',
  text: 'Alcantara am Lenkrad glänzt mit der Zeit speckig, weil Hautfett die Fasern verklebt. Nach der Schaumreinigung stehen sie wieder auf. Ziehen Sie die Trennlinie zur Seite.',
};

export const CHECKLISTE = {
  titel: 'Ihre Checkliste vor der Rückgabe.',
  text: 'Haken Sie ab, was erledigt ist. Am besten beginnen Sie einige Wochen vor dem Termin.',
  gruppen: [
    ['Planen', ['Rückgabetermin notieren', 'Im Vertrag nachlesen, was als normale Abnutzung gilt', 'Einschätzung vom Fachbetrieb einholen']],
    ['Außen', ['Auto waschen, damit Schäden sichtbar werden', 'Lack auf Kratzer und Steinschläge ansehen', 'Dellen, Felgen und Scheiben prüfen']],
    ['Innen', ['Flecken und Gerüche behandeln lassen', 'Polster, Leder und Kofferraum reinigen', 'Private Gegenstände herausnehmen']],
    ['Mitgeben', ['Alle Schlüssel', 'Serviceunterlagen', 'Zubehör und Ladekabel']],
  ],
};

export const DELLENCHECK = {
  titel: 'Geht es bei Ihrer Delle ohne Lackieren?',
  text: 'Vier Fragen für eine erste Einordnung. Sie ersetzt keine Prüfung am Fahrzeug.',
  fragen: [
    { id: 'lack', frage: 'Ist der Lack an der Stelle unbeschädigt?' },
    { id: 'lage', frage: 'Liegt die Delle auf einer freien Fläche, also nicht auf einer Kante oder Sicke?' },
    { id: 'form', frage: 'Ist sie klein und flach, etwa vom Parkplatz oder vom Hagel?' },
    { id: 'zugang', frage: 'Käme man von innen an die Stelle heran?' },
  ],
  ergebnis: {
    offen: ['Beantworten Sie die vier Fragen.', 'Mit jeder Antwort wird die Einordnung genauer.'],
    gut: ['Gute Voraussetzungen.', 'Solche Dellen lassen sich oft drücken oder ziehen, der Originallack bleibt erhalten.'],
    lack: ['Drücken allein reicht hier nicht.', 'Ist der Lack gerissen oder abgeplatzt, muss er neu aufgebaut werden, je nach Fläche als Spot-Repair oder als Lackierung des Bauteils.'],
    grenze: ['Möglich, aber anspruchsvoller.', 'Kanten, tiefe Dellen und schwer erreichbare Stellen begrenzen die Methode. Ob es geht, zeigt der Blick vor Ort.'],
  },
};

export const FLAECHE = {
  titel: 'Der Unterschied liegt in der Fläche.',
  text: 'Der Schaden ist derselbe. Umschalten zeigt, wie viel Lack jeweils neu aufgebaut wird.',
  spot: { knopf: 'Spot-Repair', titel: 'Nur die Schadstelle', punkte: ['Der umgebende Originallack bleibt erhalten', 'Der Übergang läuft unsichtbar in den Altlack aus', 'Geeignet mitten im Bauteil, abseits von Kanten und Sicken'] },
  ganz: { knopf: 'Ganzes Bauteil', titel: 'Die komplette Tür', punkte: ['Richtig bei großen Schäden und Schäden über eine Kante', 'Richtig, wenn der Altlack verwittert ist oder Rost gebildet hat', 'Ab mehreren Stellen auf einem Teil oft die sinnvollere Lösung'] },
};

export const FARBTON = {
  titel: 'Von vorn passt es. Und von der Seite?',
  text: 'Effektlack ändert seine Helligkeit mit dem Blickwinkel. Ein Ton, der von vorn stimmt, kann flach betrachtet auffallen. Kippen Sie das Blech.',
  code: ['Nur nach Farbcode', 'Der Ton stammt aus der Dose. Alterung und Variante des Fahrzeugs fehlen, an der Bauteilkante bleibt eine harte Grenze.'],
  gemessen: ['Gemessen und beilackiert', 'Der Ist-Ton ist am Fahrzeug ermittelt, der neue Lack läuft weich in die Nachbarfläche aus.'],
};
