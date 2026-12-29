import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'karosserie',
  text: {
    slug: 'riss-im-stossfaenger',
    path: '/wissen/riss-im-stossfaenger',
    stand: '2026-12-29',
    title: 'Riss im Stoßfänger: reparieren oder ersetzen?',
    metaTitle: 'Riss im Stoßfänger: reparieren, ersetzen? | CarCare Center',
    metaDescription:
      'Wann sich ein Riss im Stoßfänger reparieren lässt, wann ein neues Teil besser ist und was Radarsensoren hinter dem Lack bedeuten. Mit Kurzprüfung und Kosten.',
    cardTitle: 'Riss im Stoßfänger',
    cardDescription: 'Wann eine Reparatur genügt, wann ein neues Teil besser ist und was Sensoren ändern.',
    introAnswer:
      'Ein kurzer Riss auf freier Fläche lässt sich oft reparieren. Bei langen Rissen oder gebrochenen Halterungen ist ein neues Teil meist die bessere Wahl. Sitzen Sensoren dahinter, geht die Vorgabe des Herstellers vor.',
    definition: [
      'Was man am Auto als Stoßfänger sieht, ist meist nur eine lackierte Verkleidung aus Kunststoff. Sie trägt Sensoren und verdeckt die Teile, die einen Aufprall abfangen. Ein Riss darin lässt sich verstärken, mit Kunststoff schließen, spachteln und lackieren.',
      'Grenzen setzt die Festigkeit. Laut ADAC sind reparierte Kunststoffteile grundsätzlich geschwächt, und bei Stoßfängern sieht der Club das kritisch. Manche Kunststoffe lassen sich kaum kleben oder schweißen, und bei längeren Rissen kann die nötige Stabilität fehlen. Wir empfehlen grundsätzlich die kleinere Reparaturlösung, wo sie fachlich ausreicht.',
    ],
    whenItPays: [
      'bei einem kurzen Riss vom Einparken',
      'bei Schrammen und Rissen, wenn alle Halterungen heil sind',
      'wenn die Stelle abseits von Kanten und Sensoren liegt',
      'vor dem Verkauf oder der Leasingrückgabe',
      'wenn ein neues, lackiertes Teil deutlich teurer wäre',
    ],
    process: [
      'Schaden, Fugen und Halterungen prüfen, Vorgaben des Herstellers nachsehen',
      'Verkleidung bei Bedarf abnehmen und die Rückseite kontrollieren',
      'Riss mit Metallgewebe verstärken und mit Kunststoff schließen',
      'Stelle schleifen, spachteln und für die Lackierung vorbereiten',
      'Im Farbton des Fahrzeugs lackieren, danach Passung und Sensoren prüfen',
    ],
    costFactors: [
      'Länge und Lage des Risses',
      'ob die Verkleidung abgenommen werden muss',
      'Zustand der Halterungen und der Teile dahinter',
      'Farbton und Größe der Lackierfläche',
      'Sensoren, die geprüft oder neu eingestellt werden müssen',
    ],
    tips: [
      'Fotografieren Sie den Schaden von nah und von weiter weg, dazu die Fugen links und rechts. Das hilft bei der ersten Einschätzung.',
      'Achten Sie auf neue Warnmeldungen, etwa von der Einparkhilfe oder vom Spurwechselassistenten.',
      'Fahren Sie nicht weiter, wenn Teile schleifen oder lose herunterhängen.',
      'Lassen Sie sich Reparatur und neues Teil nebeneinander rechnen. Erst dann sehen Sie, was sich lohnt.',
    ],
    mistakes: [
      'den Riss mit Kleber aus dem Baumarkt schließen und überlackieren',
      'nur die Außenseite ansehen und die Halterungen vergessen',
      'vor einem Radarsensor spachteln lassen, ohne die Vorgabe des Herstellers zu kennen',
      'nach einem Unfall reparieren lassen, bevor der Schaden dokumentiert ist',
      'den Schaden beim Verkauf verschweigen, weil er repariert ist',
    ],
    faqs: [
      { id: 'stabil', question: 'Ist ein reparierter Stoßfänger so stabil wie ein neuer?', answer: 'Nein. Laut ADAC sind reparierte Kunststoffteile grundsätzlich geschwächt. Unabhängige Untersuchungen dazu, wie sie sich bei einem Unfall verhalten, kennt der Club nicht. Deshalb hat die Reparatur klare Grenzen.' },
      { id: 'sensoren', question: 'Muss der Stoßfänger immer ersetzt werden, wenn Sensoren dahintersitzen?', answer: 'Nein, nicht immer. Viele Hersteller verbieten laut ADAC aber, davor nachzulackieren, dann bleibt nur ein neues Teil. Verbindlich ist, was der Hersteller für Ihr Modell vorgibt.' },
      { id: 'sichtbar', question: 'Sieht man die Reparatur später?', answer: 'Im besten Fall nicht. Wir ermitteln den Farbton am Fahrzeug und lackieren so, dass kein Übergang zu sehen ist. An Kanten und auf genarbten Flächen ist das schwieriger als auf glattem Lack.' },
    ],
    relatedSlugs: ['spot-repair', 'farbtongenauigkeit', 'dellen-ohne-lackieren-entfernen'],
  },
  zusatz: {
    foto: 'front', ablaufFoto: 'pistole', tippFoto: 'hebebuehne', preis: 'voranschlag',
    leistung: { name: 'Smart Repair Leipzig', href: '/smart-repair-leipzig' },
    namen: { definition: 'Kurz erklärt', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Lässt sich ein gerissener Stoßfänger reparieren?',
      wann: 'Typische Fälle für eine Reparatur',
      ablauf: 'Wie wird ein Riss im Stoßfänger repariert?',
      kosten: 'Was kostet es, einen Stoßfänger zu reparieren?',
      tipps: 'Was hilft bei der Einschätzung?',
      fehler: 'Welche Fehler machen den Schaden größer?',
      fragen: 'Häufige Fragen zum Riss im Stoßfänger',
    },
    kosten: 'Für das Schließen eines Risses nennt der ADAC Preise ab 50 €. Muss die Verkleidung dafür herunter, kommt der Ausbau dazu. Den Preis für Ihr Auto nennen wir nach dem Blick auf den Schaden. Diese Punkte zählen:',
    werkzeug: {
      art: 'kurzcheck', name: 'Reparieren oder ersetzen?', bild: 'sportheck', knopf: 'Schaden zeigen',
      titel: 'Lässt sich Ihr Riss reparieren?',
      text: 'Vier Fragen für eine erste Einordnung. Sie ersetzt keine Prüfung am Fahrzeug.',
      fragen: [
        { id: 'fest', frage: 'Sitzt der Stoßfänger noch fest, ohne neuen Spalt?', hilfe: 'Vergleichen Sie die Fugen links und rechts.' },
        { id: 'kurz', frage: 'Ist es ein einzelner, kurzer Riss?', hilfe: 'Also kein Loch, kein fehlendes Stück und kein Bruch über die ganze Höhe.' },
        { id: 'frei', frage: 'Liegt er auf einer freien Fläche?', hilfe: 'Nicht an einer Kante, am Kennzeichen, am Grill oder an einer Leuchte.' },
        { id: 'sensor', frage: 'Ist die Stelle frei von Sensoren?', hilfe: 'Radarsensoren sitzen meist unsichtbar hinter dem Lack. Wenn Sie unsicher sind, antworten Sie mit Nein.' },
      ],
      ergebnis: [
        { id: 'gut', titel: 'Gute Aussichten für eine Reparatur.', text: 'So ein Riss lässt sich häufig schließen und lackieren. Ob das Teil danach stabil genug ist, zeigt der Blick auf die Rückseite.' },
        { id: 'fest', titel: 'Erst dahinter sehen.', text: 'Ein neuer Spalt deutet darauf hin, dass Halterungen oder Teile dahinter etwas abbekommen haben. Das gehört geprüft, bevor es um den Lack geht.' },
        { id: 'kurz', titel: 'Eher ersetzen.', text: 'Lange Risse, Löcher und fehlende Stücke schwächen das Teil zu sehr. Dann ist eine neue Verkleidung meist die bessere Lösung.' },
        { id: 'frei', titel: 'Möglich, aber anspruchsvoller.', text: 'An Kanten und Ausschnitten wird die Reparatur aufwendiger. Ob sie sich lohnt, zeigt der Vergleich mit dem Preis eines neuen Teils.' },
        { id: 'sensor', titel: 'Hier entscheidet der Hersteller.', text: 'Lack und Spachtel können das Radarsignal dämpfen. Ob vor einem Sensor repariert werden darf und wie, steht in den Reparaturvorgaben zu Ihrem Modell.' },
      ],
    },
    vertiefung: [
      {
        id: 'sensoren', vor: 'ablauf', titel: 'Sensoren im Stoßfänger', unterzeile: 'Darf man einen Stoßfänger mit Radarsensor reparieren?',
        text: [
          'Das hängt vom Hersteller ab. Laut ADAC verbieten viele Hersteller, Stoßfänger vor Radarsensoren nachzulackieren. Der Grund: Die Sensoren senden durch Kunststoff und Lack hindurch, und beides dämpft das Signal. Als gängiger Grenzwert gelten 3 dB.',
          'In einer Fachzeitschrift sind 2026 Messungen an einem einzelnen Heckstoßfänger erschienen: 1,3 dB mit Werkslack, 1,95 dB nach einer Reparatur mit Spachtel, 2,63 dB nach einer Lackierung der Oberfläche. Alle drei Werte lagen unter der Grenze. Der letzte kam ihr aber so nahe, dass nach Ansicht der Fachleute Assistenzsysteme gestört werden können.',
          'Die Fachleute schreiben auch, dass Stoßfänger oft unnötig getauscht werden, nur weil ein Sensor dahintersitzt. Für Ihr Auto gilt trotzdem die Vorgabe des Herstellers.',
        ],
      },
      {
        id: 'dahinter', vor: 'ablauf', titel: 'Was dahinter liegt', unterzeile: 'Kann hinter einem kleinen Riss mehr kaputt sein?',
        text: [
          'Ja. Die Verkleidung federt oft zurück, während Halterungen, Träger oder Sensoren dahinter schon verschoben sind. Von außen ist das nicht zu sehen.',
          'Nach einem spürbaren Stoß sollte die Verkleidung deshalb herunter, bevor entschieden wird. Hinweise finden Sie selbst: ungleiche Fugen, lockere Ecken oder eine neue Warnmeldung.',
        ],
      },
    ],
    quellen: [
      { name: 'ADAC: Smart Repair', stand: 'Stand 23. September 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/smart-repair/' },
      { name: 'ADAC: Reparaturkosten im Vergleich', stand: 'Stand 12. Februar 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/gestiegene-reparaturkosten-vergleich/' },
      { name: 'JOT 8/2026: Radartransparenz bei lackierten Bauteilen sicherstellen, Seiten 36 bis 39', stand: 'Veröffentlicht beim Allianz Zentrum für Technik', href: 'https://www.azt-automotive.com/_Resources/Persistent/384ee13ed165a8e44ba2fd167186e64d8a5e1144/Radartransparenz%20bei%20lackierten%20Bauteilen%20sicherstellen.pdf' },
      { name: 'Zentralverband Karosserie- und Fahrzeugtechnik: Reparieren vor Ersetzen', stand: 'Stand 2. November 2022', href: 'https://www.zkf.de/aktuelles/news-detailseite/logisch-aber-dennoch-oft-umstritten-reparieren-vor-ersetzen' },
    ],
  },
});
export default liefere;
