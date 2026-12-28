// Inhalt der Ansicht „Konzept“: Gründe, Vergleich, Vorbilder, Bewegung, Entscheidungen, nächste Schritte.

export const IDEEN = [
  { zeichen: 'blocks', titel: 'Ein Spaltmaß für alles', text: 'Alle Blöcke liegen mit demselben Abstand nebeneinander, wie Türen und Hauben an einem gut gebauten Auto. Mehr Schmuck braucht das Raster nicht.' },
  { zeichen: 'message-circle-question-mark', titel: 'Jeder Block beantwortet etwas', text: 'Die Antwort steht im Block, nicht erst hinter dem nächsten Klick. Leser finden sie sofort, und Suchmaschinen können sie als eigenen Absatz lesen.' },
  { zeichen: 'sliders-horizontal', titel: 'Werkzeuge statt Textwand', text: 'Kratzertiefe einstellen, Delle prüfen, Farbton kippen: Jeder Artikel bekommt einen eigenen Baustein, den es nur hier gibt.' },
  { zeichen: 'trending-up', titel: 'Wächst mit', text: 'Das Raster sieht mit sieben Artikeln voll aus und mit dreißig geordnet. Neue Beiträge rücken einfach ein.' },
];

export const VERGLEICHSZEILEN = [
  ['Fotos und Clips', 'keine', 'echte Aufnahmen aus der Werkstatt in fast jedem Block, drei kurze Clips'],
  ['Wege zum Artikel', 'drei Themenkarten und eine Liste', 'Suche, Bereiche, Themen, Foto mit Punkten, Fragen, Fachwörter'],
  ['Kratzer, Dellen, Farbton', 'nur beschrieben', 'zum Ausprobieren'],
  ['Fachwörter', 'im Text verstreut, nirgends erklärt', '24 Begriffe mit Erklärung, mit den Artikeln verbunden'],
  ['Datum und Verantwortlicher', 'fehlen', 'stehen sichtbar an jedem Artikel'],
  ['Artikelseite', 'sechs gleiche Textkarten', 'Kurzantwort, Foto, eigener Baustein, Ablauf, Kosten, Fragen'],
  ['Heutige Texte', 'vorhanden', 'alle übernommen, keiner gekürzt'],
];

// Muster aus der Recherche vom 25.12.2026: was, wie hier umgesetzt, wo gesehen. Nur Seiten, die wirklich geöffnet wurden;
// die ganze Liste mit Messwerten steht in der Planungsdatei. Quelle: [Name, Adresse].
export const VORBILDER = [
  { muster: 'Ein Aufmacher, dann kleinere Karten', umsetzung: 'Die Größe zeigt, was zuerst gelesen werden soll. Im Vorschlag führt ein großer Artikel, die übrigen füllen das Raster.', quellen: [['Figma', 'https://www.figma.com/blog/'], ['Shopify', 'https://www.shopify.com/blog'], ['Apple', 'https://www.apple.com/newsroom/']] },
  { muster: 'Themen und Suche stehen ganz oben', umsetzung: 'Wer eine Frage hat, soll nicht blättern müssen. Im Vorschlag steht das Suchfeld direkt unter der Überschrift und findet auch Fachwörter.', quellen: [['Linear', 'https://linear.app/now'], ['Vercel', 'https://vercel.com/blog'], ['The Pudding', 'https://pudding.cool/']] },
  { muster: 'Themen als Fotokacheln', umsetzung: 'Ein Bild zeigt schneller als ein Wort, worum es geht. Im Vorschlag sind es kurze Clips aus Karosserie, Lack und Aufbereitung.', quellen: [['Carwow', 'https://www.carwow.de/automagazin']] },
  { muster: 'Ausprobieren statt nur lesen', umsetzung: 'Ein Regler zeigt, was sonst mehrere Absätze braucht. Im Vorschlag bei Kratzertiefe, Farbton und Vorher-Nachher-Bild.', quellen: [['Bartosz Ciechanowski', 'https://ciechanow.ski/internal-combustion-engine/'], ['Josh W. Comeau', 'https://www.joshwcomeau.com/css/bevel-corners/']] },
  { muster: 'Das Wichtigste vor dem Text', umsetzung: 'Kurzantwort, Lesezeit und Datum stehen am Anfang. Das Inhaltsverzeichnis bleibt beim Lesen daneben stehen.', quellen: [['Porsche Newsroom', 'https://newsroom.porsche.com/de/2026/sport-gesellschaft/porsche-jugendfoerderung-turbo-fuer-talente-jahresrueckblick-2026-44042.html'], ['Vercel', 'https://vercel.com/blog/how-we-built-vercel-racing-club']] },
  { muster: 'Hinter jedem Text steht ein Name', umsetzung: 'Im Vorschlag nennt jeder Artikel, wer verantwortlich ist und wann er zuletzt geändert wurde.', quellen: [['Stripe', 'https://stripe.com/de/blog/introducing-stripe-vault'], ['Notion', 'https://www.notion.com/blog']] },
  { muster: 'Bewegung ohne Zusatzprogramme', umsetzung: 'Alle drei steuern Bewegungen beim Scrollen über Stilregeln des Browsers. Der Vorschlag macht es genauso, das hält die Seite schlank.', quellen: [['Linear', 'https://linear.app/now'], ['Vercel', 'https://vercel.com/blog'], ['Notion', 'https://www.notion.com/blog']] },
  { muster: 'Laufende Bilder haben einen Pausenknopf', umsetzung: 'Nicht jeder mag Bewegung am Rand. Im Vorschlag hält ein Knopf alle Clips auf einmal an.', quellen: [['Porsche Newsroom', 'https://newsroom.porsche.com/de.html'], ['Figma', 'https://www.figma.com/blog/']] },
];

export const BEWEGUNG = [
  ['Beim Laden', 'Die Blöcke des Einstiegs setzen sich nacheinander ein, einmal und in unter einer Sekunde.'],
  ['Beim Öffnen eines Artikels', 'Das Foto der Karte wächst zum Titelbild des Artikels.'],
  ['Beim Filtern', 'Die Karten gleiten an ihren neuen Platz, statt zu verschwinden und neu aufzutauchen.'],
  ['Beim Scrollen', 'Blöcke rücken um wenige Pixel ein. Nichts bleibt leer, bis jemand scrollt.'],
  ['Clips', 'Sie laden erst, wenn man sie sieht, und halten an, sobald sie aus dem Bild sind. Ein Knopf hält alle an.'],
  ['Weniger Bewegung', 'Wer das am Gerät eingestellt hat, sieht alles sofort und ruhig.'],
];

// `entschieden` = Datum, an dem der User der Empfehlung gefolgt ist
export const ENTSCHEIDUNGEN = [
  { frage: 'Welche Adresse bekommt die Seite?', heute: '/autoaufbereitung-wissen', entschieden: '29. Dezember 2026', rat: 'Auf /wissen umziehen, mit Weiterleitung. Karosserie und Lack passen nicht unter „Autoaufbereitung“, und mit acht Adressen ist der Umzug noch klein.' },
  { frage: 'Bleibt die Überschrift?', heute: '„Autoaufbereitung, Fahrzeugpflege und Werterhalt verständlich erklärt.“', entschieden: '29. Dezember 2026', rat: '„Autoaufbereitung, Karosserie und Lack verständlich erklärt.“ nennt alle drei Bereiche des Betriebs.' },
  { frage: 'Wer liest die Fachtexte gegen?', heute: 'nicht festgelegt', rat: 'Eine feste Person je Bereich in der Werkstatt, für Unfallthemen zusätzlich eine Anwaltskanzlei.' },
  { frage: 'Wohin gehört „Farbtongenauigkeit“?', heute: 'Smart Repair & kleine Schäden', rat: 'In den neuen Themenblock Lack & Lackierung, sobald dort weitere Artikel stehen.' },
  { frage: 'Auch auf Englisch?', heute: 'nur Deutsch', rat: 'Erst den deutschen Bestand aufbauen, er wirkt auch in Österreich und der Schweiz. Danach die meistgelesenen Artikel übersetzen.' },
];

export const SCHRITTE = [
  ['Gestaltung freigeben', 'Welche Blöcke bleiben, was soll anders aussehen?'],
  ['Auf der Testseite einbauen', 'Mit den heutigen sieben Artikeln, noch ohne neue Texte.'],
  ['Erste Welle schreiben', 'Acht Artikel, jeder von der Werkstatt gegengelesen.'],
  ['Live schalten und messen', 'Welche Fragen bringen Besucher? Danach richtet sich die zweite Welle.'],
];
