// THEMENPLAN: 23 Vorschläge für neue Artikel. Recherche vom 2026-12-25; jede Quelle wurde geöffnet und gelesen.
// Suchvolumen nennt keine Quelle. Reihenfolge, Format und Baustein sind unser Vorschlag.
// `welle`: 1 = Werkstatt kann alles selbst prüfen, 2 = vor dem Veröffentlichen anwaltlich prüfen, 3 = erst Angebot oder Verfahren klären.
// `bereich` steuert die drei Bereichsblöcke der Übersicht, `cluster` die Themenblöcke.

export const WELLEN = {
  1: { titel: 'Zuerst', text: 'Hier kann die Werkstatt jeden Satz aus eigener Erfahrung prüfen.' },
  2: { titel: 'Danach', text: 'Hier geht es auch um Recht. Vor dem Veröffentlichen liest eine Anwältin oder ein Anwalt gegen.' },
  3: { titel: 'Später', text: 'Hier ist erst zu klären, ob und wie der Betrieb die Leistung anbietet.' },
};

// Die ersten drei gibt es schon auf der Website (gleiche Kennung), die übrigen kommen dazu.
export const CLUSTER = [
  { id: 'unfall', titel: 'Karosserie & Unfall', text: 'Gutachten, Werkstattwahl, Wertminderung und Rost: was nach einem Schaden gilt.', neu: true },
  { id: 'lackierung', titel: 'Lack & Lackierung', text: 'Pflege nach dem Lackieren, Folie oder Lack und Lackieren vor Sensoren.', neu: true },
  { id: 'grundlagen', titel: 'Grundlagen & Pflege' },
  { id: 'smart-repair', titel: 'Smart Repair & kleine Schäden' },
  { id: 'glas-felgen', titel: 'Glas & Felgen', text: 'Steinschlag in der Scheibe und Bordsteinschaden an der Felge.', neu: true },
  { id: 'werterhalt', titel: 'Werterhalt & Leasing' },
];

const ADAC_ANSPRUECHE = ['ADAC, Ansprüche nach einem Unfall', 'https://www.adac.de/rund-ums-fahrzeug/unfall-schaden-panne/unfall/ansprueche-nach-verkehrsunfall/'];
const ADAC_SMART = ['ADAC, Smart Repair', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/smart-repair/'];
const ADAC_KOSTEN = ['ADAC, Reparaturkosten im Vergleich', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/gestiegene-reparaturkosten-vergleich/'];
const GDV_BINDUNG = ['GDV, Werkstattbindung', 'https://www.dieversicherer.de/versicherer/auto/news/spar-tipp-werkstattbindung-in-der-kfz-versicherung-vereinbaren-185374'];
const BGH_2024 = ['BGH, Pressemitteilung 7/2024', 'https://www.bundesgerichtshof.de/SharedDocs/Pressemitteilungen/DE/2024/2024007.html'];
const BGH_KASKO = ['BGH, 09.09.2026, IV ZR 235/25', 'https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/IV_ZS/2025/IV_ZR_235-25.pdf?__blob=publicationFile&v=1'];
const ZKF_KUERZUNG = ['ZKF, Kürzung der Werkstattrechnung', 'https://www.zkf.de/aktuelles/news-detailseite/darf-eine-versicherung-die-werkstattrechnung-insbesondere-im-haftpflichtschadenfall-einfach-kuerzen'];

export const THEMEN = [
  /* ---------------------------------------------------------------- WELLE 1 */
  {
    welle: 1, cluster: 'lackierung', bereich: 'lack', titel: 'Frisch lackiert: Ab wann darf das Auto in die Waschanlage?',
    baustein: 'Zeitleiste von der Abholung bis zur ersten Wäsche',
    fakten: ['Glasurit rät zu vier bis sechs Wochen nur mit klarem Wasser, ohne Zusätze.', 'Danach sind Waschanlage und Hochdruckreiniger möglich.'],
    braucht: 'Aktuelles Datenblatt des verwendeten Klarlacks. Die gefundene Broschüre ist von 2016.',
    quellen: [['Glasurit, Lackschadenratgeber', 'https://www.toplac.de/media/bf/a3/d3/1675158414/Glasurit%20Lackschadenratgeber.pdf']],
  },
  {
    welle: 1, cluster: 'grundlagen', bereich: 'aufbereitung', titel: 'Vogelkot, Harz und Insekten: Wie schnell leidet der Lack?',
    baustein: 'Uhr zum Drehen: sofort, nach 20 Minuten, am nächsten Tag',
    fakten: ['Bei Hitze kann Vogelkot dem Lack laut ADAC manchmal schon nach 10 bis 20 Minuten schaden.', 'Eingebrannten Kot erst mindestens 15 Minuten einweichen, dann abnehmen.'],
    braucht: 'Fotos von Ätzschäden und die Erfahrung, wann eine Politur noch reicht.',
    quellen: [['ADAC, Vogelkot entfernen', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/vogelkot-vom-auto-entfernen/'], ['ADAC, Baumharz entfernen', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/baumharz-entfernen/']],
  },
  {
    welle: 1, cluster: 'grundlagen', bereich: 'aufbereitung', titel: 'Wachs, Nano oder Keramik: Was hält länger?',
    baustein: 'Balkenvergleich der Haltbarkeit mit Pflegeaufwand',
    fakten: ['Nano hält laut AUTO ZEITUNG sechs bis zwölf Monate, Keramik bei schonender Pflege bis zu fünf Jahre.', 'Weder Wachs noch Keramik schützt laut ADAC dauerhaft vor Vogelkot.'],
    braucht: 'Datenblätter der verwendeten Produkte. Nur deren Haltbarkeit wird genannt.',
    quellen: [['AUTO ZEITUNG, Lackversiegelung', 'https://www.autozeitung.de/lackversiegelung-ratgeber-201888.html'], ['AUTO BILD, Test Sprühversiegelungen', 'https://www.autobild.de/produkttests/spruehwachs-keramikversiegelung-auto-test-19476143.html']],
  },
  {
    welle: 1, cluster: 'smart-repair', bereich: 'karosserie', titel: 'Riss im Stoßfänger: reparieren oder ersetzen?',
    baustein: 'Kurzprüfung mit vier Fragen, wie bei den Dellen',
    fakten: ['Der ADAC beschreibt, wie Risse mit einem eingeschmolzenen Metallnetz überbrückt werden.', 'Das Teil bleibt dabei geschwächt. Maßgeblich sind die Vorgaben des Herstellers.'],
    braucht: 'Eigene Reparaturgrenzen, Fotos und der Umgang mit Sensoren hinter dem Stoßfänger.',
    quellen: [ADAC_SMART, ['ZKF, Reparieren vor Ersetzen', 'https://www.zkf.de/aktuelles/news-detailseite/logisch-aber-dennoch-oft-umstritten-reparieren-vor-ersetzen']],
  },
  {
    welle: 1, cluster: 'smart-repair', bereich: 'karosserie', titel: 'Hagelschaden: reparieren oder auszahlen lassen?',
    baustein: 'Beispielrechnung mit eigener Selbstbeteiligung',
    fakten: ['Hagel ist ein Fall für die Teilkasko, ohne Hochstufung.', 'Bei der Auszahlung fehlt die Mehrwertsteuer, die Selbstbeteiligung geht zusätzlich ab.', 'Bis etwa 50 Dellen je Bauteil geht es meist ohne Lackieren.'],
    braucht: 'Ablauf der Abrechnung mit der Versicherung, mit und ohne Werkstattbindung.',
    quellen: [['HUK-COBURG, Hagelschaden', 'https://www.huk.de/fahrzeuge/ratgeber/news/hagelschaden-reparieren-oder-auszahlen-lassen.html'], ['Lackkommission, Hagelresolution', 'https://www.azt-automotive.com/_Resources/Persistent/e0935d9483f1fc503cc35249a5f2231d3cfbac22/resolutionhagel.pdf']],
  },
  {
    welle: 1, cluster: 'glas-felgen', bereich: 'karosserie', titel: 'Steinschlag in der Scheibe: reparieren oder tauschen?',
    baustein: 'Scheibe zum Antippen: Lage und Größe ergeben die Einschätzung',
    fakten: ['Tauschen heißt es laut ADAC bei mehr als 2 cm, im Sichtfeld oder näher als 10 cm am Rahmen.', 'Eine zweite ADAC-Seite nennt nur rund 5 mm. Genau das ordnet der Artikel ein.'],
    braucht: 'Grenzwerte des eigenen Reparatursystems und der Ablauf der Kamerakalibrierung.',
    quellen: [['ADAC, Steinschlag', 'https://www.adac.de/fahrzeugwelt/magazin/versicherung/steinschlag-schadensabwicklung-autoversicherung/'], ADAC_SMART, ADAC_KOSTEN],
  },
  {
    welle: 1, cluster: 'glas-felgen', bereich: 'lack', titel: 'Bordsteinschaden an der Alufelge: Was darf repariert werden?',
    baustein: 'Felge mit Zonen: erlaubt, nur Lack, verboten',
    fakten: ['Im Metall sind höchstens 1 mm Tiefe und 10 % der Felgenhornbreite erlaubt, und nur bis 50 mm vom Außenhorn.', 'Schweißen, Erwärmen und Zurückbiegen sind verboten, ebenso maschinelles Abdrehen glanzgedrehter Räder.'],
    braucht: 'Beschreibung und Fotos des eigenen Verfahrens, fachlich freigegeben.',
    quellen: [['Bundesministerium für Digitales und Verkehr, Richtlinie vom 05.12.2022 (Abdruck der KÜS)', 'https://www.hardwareluxx.de/community/attachments/tm2303001-pdf.900120/'], ['ADAC, Felgen reparieren', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/felgen-reparieren/']],
  },
  {
    welle: 1, cluster: 'werterhalt', bereich: 'aufbereitung', titel: 'Vor dem Autoverkauf reparieren: Was lohnt sich?',
    baustein: 'Checkliste zum Abhaken, nach Aufwand sortiert',
    fakten: ['Der ADAC rät, Schönheitsmängel auszubessern, zu waschen und zu polieren.', 'Kostet die Reparatur mehr als die Hälfte des Restwerts, lässt man sie besser.'],
    braucht: 'Preise und Bilder vorher und nachher. Eine Wertsteigerung wird nicht versprochen.',
    quellen: [['ADAC, Checkliste Autoverkauf', 'https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/verkaufen-tipps/checkliste/'], ADAC_SMART],
  },

  /* ---------------------------------------------------------------- WELLE 2 */
  {
    welle: 2, cluster: 'unfall', bereich: 'karosserie', titel: 'Unfall ohne eigene Schuld: Darf ich die Werkstatt selbst wählen?',
    baustein: 'Weiche: Haftpflicht, Kasko oder Auszahlung',
    fakten: ['In der Regel ja, sagt der ADAC. Eine Werkstattbindung gibt es nur in der Kasko.', 'Wer sich das Geld auszahlen lässt, kann auf eine gleichwertige freie Werkstatt verwiesen werden.'],
    braucht: 'Ablauf der Unfallannahme, vom ersten Anruf bis zum Kostenvoranschlag.',
    quellen: [ADAC_ANSPRUECHE, GDV_BINDUNG, ['BGH, 20.10.2009, VI ZR 53/09', 'https://lexetius.com/2009,3641']],
  },
  {
    welle: 2, cluster: 'unfall', bereich: 'karosserie', titel: 'Gutachter nach dem Unfall: Ab welcher Schadenhöhe?',
    baustein: 'Preisband: typische Schäden mit Foto und Rechnungsbetrag',
    fakten: ['Eine feste Grenze gibt es nicht. Genannt werden 700 € bis rund 1.000 €.', 'In der Kasko sucht der Versicherer den Sachverständigen aus.'],
    braucht: 'Drei Beispielschäden um 1.000 € mit Foto und Endbetrag.',
    quellen: [ADAC_ANSPRUECHE, ['BGH, 30.11.2004, VI ZR 365/03', 'https://lexetius.com/2004,3154'], ['ADAC Nordrhein, Anspruch auf Gutachten', 'https://presse.adac.de/regionalclubs/nordrhein-westfalen/unfallschaden-adac-nordrhein-erklaert-anspruch-auf-gutachten.html']],
  },
  {
    welle: 2, cluster: 'unfall', bereich: 'karosserie', titel: 'Wertminderung nach dem Unfall: Wann steht sie mir zu?',
    baustein: 'Regler für Alter und Kilometerstand',
    fakten: ['Der ADAC nennt fünf Jahre und 100.000 km als Obergrenze.', 'Gerichte sehen darin nur einen Anhaltspunkt und sprachen sie auch für ältere Fahrzeuge zu.'],
    braucht: 'Ein anonymisiertes Gutachten als Beispiel.',
    quellen: [ADAC_ANSPRUECHE, ['BGH, 23.11.2004, VI ZR 357/03', 'https://lexetius.com/2004,3020'], ['AnwaltOnline zu OLG Frankfurt, 14 U 124/24', 'https://www.anwaltonline.com/verkehrsrecht/urteile/42041/merkantiler-minderwert-auch-aeltere-fahrzeuge-mit-hoher-laufleistung-koennen-wertminderung-beanspruchen']],
  },
  {
    welle: 2, cluster: 'unfall', bereich: 'karosserie', titel: 'Unfallschaden auszahlen lassen statt reparieren: Was gilt?',
    baustein: 'Rechenbeispiel: mit und ohne Reparatur nebeneinander',
    fakten: ['Geld statt Reparatur ist möglich. Umsatzsteuer gibt es nur, wenn sie wirklich anfällt.', 'Wer später repariert, sollte das dokumentieren, falls dieselbe Stelle wieder getroffen wird.'],
    braucht: 'Eine Beispielrechnung aus dem Alltag, ohne Kundendaten.',
    quellen: [['§ 249 BGB', 'https://www.gesetze-im-internet.de/bgb/__249.html'], ADAC_ANSPRUECHE],
  },
  {
    welle: 2, cluster: 'grundlagen', bereich: 'aufbereitung', titel: 'Kratzer nach der Waschanlage: Wer haftet?',
    baustein: 'Merkzettel für den Moment nach der Wäsche',
    fakten: ['Bei serienmäßiger Ausstattung haftet laut Stiftung Warentest zunächst der Betreiber.', 'Wichtig ist, den Schaden sofort vor Ort aufnehmen zu lassen.'],
    braucht: 'Fotos typischer Waschkratzer und was sich davon auspolieren lässt.',
    quellen: [['Stiftung Warentest, Autowaschanlagen', 'https://www.test.de/Autowaschanlagen-Wer-bei-Schaeden-haftet-4561604-0/']],
  },
  {
    welle: 2, cluster: 'smart-repair', bereich: 'karosserie', titel: 'Parkrempler: Reicht ein Zettel an der Scheibe?',
    baustein: 'Schrittfolge für die ersten 30 Minuten',
    fakten: ['Nein. Mindestens 30 Minuten warten, dann die Polizei rufen, sagt der GDV.', 'Den Schaden am eigenen Auto trägt nur die Vollkasko, mit Höherstufung.'],
    braucht: 'Typische Reparaturwege nach Parkremplern mit Preisrahmen.',
    quellen: [['GDV, Parkrempler', 'https://www.dieversicherer.de/versicherer/auto/news/parkrempler-versicherung-142524']],
  },
  {
    welle: 2, cluster: 'werterhalt', bereich: 'karosserie', titel: 'Autoverkauf: Muss ich einen reparierten Unfall angeben?',
    baustein: 'Beispiele zum Einordnen: Lackkratzer, Delle, Rahmenschaden',
    fakten: ['Ja, auch kleine Schäden und ungefragt, sagt der ADAC.', 'Ausgenommen sind nur ganz geringfügige Lackschäden. Blechschäden zählen nicht dazu.'],
    braucht: 'Muster einer Reparaturdokumentation, die Kunden beim Verkauf mitgeben können.',
    quellen: [['ADAC, Kfz-Kaufvertrag', 'https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/gebrauchtwagenkauf/kfz-kaufvertrag/'], ['BGH, 10.10.2007, VIII ZR 330/06', 'https://haufe.de/id/entscheidung/bgh-urteil-vom-10102007-viii-zr-33006-HI1842270.html']],
  },
  {
    welle: 2, cluster: 'werterhalt', bereich: 'karosserie', titel: 'Unfall mit dem Leasingauto: Wer entscheidet über die Reparatur?',
    baustein: 'Ablauf mit drei Beteiligten: Sie, Leasinggeber, Werkstatt',
    fakten: ['Das Auto gehört dem Leasinggeber. Er wird informiert, die Reparatur mit ihm abgestimmt.', 'Häufig schreibt der Vertrag eine autorisierte Werkstatt vor.'],
    braucht: 'Liste der Leasinggeber, für die der Betrieb zugelassen ist.',
    quellen: [['ADAC, Unfall mit Leasingauto', 'https://www.adac.de/fahrzeugwelt/magazin/finanzierung/unfall-mit-leasingauto/'], GDV_BINDUNG],
  },

  /* ---------------------------------------------------------------- WELLE 3 */
  {
    welle: 3, cluster: 'unfall', bereich: 'karosserie', titel: 'Abtretungserklärung in der Werkstatt: Was unterschreibe ich da?',
    baustein: 'Beispielformular mit Erklärung je Zeile',
    fakten: ['Der ADAC rät von pauschalen Abtretungen ab.', 'Nach der Abtretung trägt der neue Gläubiger das Risiko einer überhöhten Rechnung.'],
    braucht: 'Das eigene Formular. Der Betrieb ist hier selbst Partei, das sagt der Artikel offen.',
    quellen: [ADAC_ANSPRUECHE, BGH_2024, ZKF_KUERZUNG],
  },
  {
    welle: 3, cluster: 'unfall', bereich: 'karosserie', titel: 'Versicherung kürzt die Rechnung: Wer zahlt den Rest?',
    baustein: 'Gegenüberstellung Haftpflicht und Kasko',
    fakten: ['In der Haftpflicht liegt das Werkstattrisiko grundsätzlich beim Schädiger.', 'In der Kasko bleibt es laut BGH in der Regel beim Versicherungsnehmer. Das Urteil ist vom September 2026.'],
    braucht: 'Das heutige Vorgehen, wenn gekürzt wird.',
    quellen: [BGH_KASKO, BGH_2024, ['ADAC, Werkstattrisiko in der Kasko', 'https://www.adac.de/news/recht-werkstattrisiko-kaskoversicherung/']],
  },
  {
    welle: 3, cluster: 'unfall', bereich: 'karosserie', titel: 'Rost am Auto: Wann gibt es keine Plakette?',
    baustein: 'Unterboden mit tragenden Teilen zum Antippen',
    fakten: ['Starker Rost an tragenden Teilen ist ein erheblicher Mangel.', 'Beginnende Roststellen sind nur ein Hinweis.'],
    braucht: 'Klärung, ob Rostreparaturen angeboten werden. Die Website nennt sie nicht.',
    quellen: [['TÜV Rheinland, Mängelklassen', 'https://www.tuv.com/germany/de/lp/lp-haupt-und-abgasuntersuchung/distribution-pages/m%C3%A4ngelklassen/']],
  },
  {
    welle: 3, cluster: 'unfall', bereich: 'karosserie', titel: 'Unfallreparatur beim Elektroauto: Was macht sie teurer?',
    baustein: 'Kostenvergleich Verbrenner und Elektro',
    fakten: ['Vollkaskoschäden sind laut GDV 15 bis 20 % teurer, dafür 10 bis 15 % seltener.'],
    braucht: 'Angaben zur Hochvolt-Qualifikation.',
    quellen: [['GDV, Studie E-Autos', 'https://www.gdv.de/gdv/medien/medieninformationen/gdv-studie-e-autos-und-verbrenner-gleichen-sich-in-schadenhoehe-und-haeufigkeit-an-190552'], ['firmenauto, Reparaturkosten', 'https://www.firmenauto.de/management/mobilitaet/e-auto-reparaturkosten-im-vergleich-zum-verbrenner-was-fuhrparks-wissen-muessen/']],
  },
  {
    welle: 3, cluster: 'lackierung', bereich: 'lack', titel: 'Stoßfänger mit Radarsensor: Darf man ihn nachlackieren?',
    baustein: 'Lackschnitt, durch den das Radarsignal läuft',
    fakten: ['Viele Hersteller verbieten es laut ADAC.', 'Entscheidend sind Farbton und Lacksystem, nicht allein die Lackdicke.'],
    braucht: 'Herstellervorgaben, Messgerät und Weg der Kalibrierung.',
    quellen: [ADAC_KOSTEN, ['AZT, Radartransparenz lackierter Bauteile', 'https://www.azt-automotive.com/_Resources/Persistent/384ee13ed165a8e44ba2fd167186e64d8a5e1144/Radartransparenz%20bei%20lackierten%20Bauteilen%20sicherstellen.pdf']],
  },
  {
    welle: 3, cluster: 'lackierung', bereich: 'lack', titel: 'Folieren oder lackieren: Was passt zu Ihrem Auto?',
    baustein: 'Vergleich nach Kosten, Haltbarkeit und Rückbau',
    fakten: ['Eine Vollfolierung kostet laut ADAC bis zu 5.000 € und kommt nach zwei bis zehn Jahren wieder herunter.', 'Folie braucht einen intakten Lack darunter.'],
    braucht: 'Aktuelle Preise und Klärung, ob ganze Fahrzeuge foliert werden.',
    quellen: [['ADAC, Auto folieren', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/auto-folieren/'], ['GTÜ, Regeln für Lack und Folie', 'https://www.gtue.de/news/technik/farbe-bekennen-aber-richtig-regeln-fuer-lack-und-folierung']],
  },
  {
    welle: 3, cluster: 'werterhalt', bereich: 'aufbereitung', titel: 'Firmenwagen zurückgeben: Welche Spuren sind erlaubt?',
    baustein: 'Tabelle mit Grenzwerten je Leasinggeber',
    fakten: ['VW Financial Services lässt bei Nutzfahrzeugen Dellen bis 20 mm ohne Lackschaden zu, höchstens zwei je Bauteil.', 'Zu zahlen ist laut ADAC nur der tatsächliche Minderwert.'],
    braucht: 'Kataloge weiterer Leasinggeber und eine klare Abgrenzung zum vorhandenen Leasingartikel.',
    quellen: [['VW Financial Services, Schadenkatalog', 'https://vwfs.de/content/dam/bluelabel/valid/www-vwfs-de/schadenkatalog/Schadenkatalog_VWN_02_2025.pdf'], ['ADAC, Fahrzeugrückgabe', 'https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/finanzierung-leasing/fahrzeugrueckgabe/']],
  },
];
