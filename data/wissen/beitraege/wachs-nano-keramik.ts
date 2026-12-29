import { paketPreis, zusatzPreis } from '../../detailing';
import type { Lieferung } from './typ';

// Haltbarkeit: Der Kunde möchte für Keramik keine eigene Zusage (Backlog 6.18). Zahlen stehen hier nur mit der Zeitschrift, die
// sie nennt, von uns kommt allein die Empfehlung, jährlich aufzufrischen.
const liefere: Lieferung = () => ({
  bereich: 'aufbereitung',
  text: {
    slug: 'wachs-nano-keramik',
    path: '/wissen/wachs-nano-keramik',
    stand: '2026-12-29',
    title: 'Wachs, Nano oder Keramik: Was hält länger?',
    metaTitle: 'Wachs, Nano oder Keramik im Vergleich | CarCare Center',
    metaDescription:
      'Wachs, Nanoversiegelung oder Keramikversiegelung: Was hält wie lange, was kostet es, und wovor schützt keine Versiegelung? Der Vergleich mit Preisen in Leipzig.',
    cardTitle: 'Wachs, Nano oder Keramik?',
    cardDescription: 'Drei Wege, den Lack zu schützen, im Vergleich: Haltbarkeit, Vorbereitung und Preis.',
    introAnswer:
      'Am längsten hält eine professionell aufgetragene Keramikversiegelung, am kürzesten ein Wachs. Die Nanoversiegelung liegt dazwischen. Alle drei brauchen einen sauberen, gut vorbereiteten Lack, und vor Steinschlag schützt keine davon.',
    definition: [
      'Wachs, Nano- und Keramikversiegelung schützen den Klarlack mit einer zusätzlichen, dünnen Schicht. Wasser perlt ab, Schmutz haftet schlechter, das Auto lässt sich leichter waschen. Unterschiedlich ist, wie lange die Schicht bleibt und wie viel Arbeit vorher nötig ist.',
      'Wachs ist schnell aufgetragen und schnell erneuert. Die Nanoversiegelung ist hauchdünn und wasserabweisend. Die Keramikversiegelung bildet eine harte, glänzende Schutzschicht und verlangt die gründlichste Vorbereitung.',
    ],
    whenItPays: [
      'Keramik, wenn Sie das Auto lange fahren und einmal im Jahr auffrischen lassen',
      'Nano, wenn Wasser abperlen und die Wäsche leichter werden soll, zu einem kleineren Preis',
      'Wachs, wenn Sie Ihr Auto gern selbst pflegen und regelmäßig nachlegen',
      'noch keine Versiegelung, solange Kratzer und matte Stellen nicht auspoliert sind',
    ],
    process: [
      'Lack ansehen und klären, welche Versiegelung zu Auto und Nutzung passt',
      'Fahrzeug gründlich waschen, Teer, Harz und Flugrost lösen',
      'Lack polieren, damit keine Kratzer eingeschlossen werden',
      'Oberfläche entfetten und trocknen',
      'Versiegelung im Schatten auftragen, auspolieren und aushärten lassen',
    ],
    costFactors: [
      'Art der Versiegelung',
      'Größe des Fahrzeugs',
      'Zustand des Lacks und Umfang der Politur',
      'Zahl der Schichten',
      'Auffrischung in den Jahren danach',
    ],
    tips: [
      'Lassen Sie Kratzer zuerst auspolieren. Eine Versiegelung überdeckt höchstens feinste Spuren, tiefere Kratzer schließt sie ein.',
      'Fragen Sie nach, wie viele Schichten aufgetragen werden und welche Pflege danach nötig ist.',
      'Waschen Sie regelmäßig und schonend. Mit guter Pflege hält jede Versiegelung länger.',
      'Lassen Sie eine Keramikversiegelung jährlich auffrischen. Das empfehlen wir allen unseren Kunden.',
    ],
    mistakes: [
      'auf ungewaschenen oder fettigen Lack auftragen',
      'in praller Sonne arbeiten',
      'Kratzer unter der Versiegelung einschließen',
      'Vogelkot liegen lassen, weil das Auto ja versiegelt ist',
    ],
    faqs: [
      { id: 'beides', question: 'Kann ich Nano- und Keramikversiegelung zusammen buchen?', answer: 'Nein. Beide erfüllen dieselbe Aufgabe, deshalb entscheiden Sie sich für eine. Welche zu Lack, Nutzung und Budget passt, besprechen wir am Fahrzeug.' },
      { id: 'kratzfest', question: 'Macht eine Keramikversiegelung den Lack kratzfest?', answer: 'Nein. Die Schicht ist hart, aber sehr dünn. Sie erleichtert die Pflege, Steinschläge und tiefe Kratzer hält sie nicht ab.' },
      { id: 'neuwagen', question: 'Lohnt sich eine Versiegelung beim Neuwagen?', answer: 'Ja, das kann sich lohnen, weil der Lack meist noch wenig Vorbereitung braucht. Gewaschen und geprüft wird er trotzdem, denn auch ein neues Auto bringt Staub und manchmal Spuren vom Transport mit.' },
    ],
    relatedSlugs: ['lackaufbereitung', 'vogelkot-harz-insekten', 'was-ist-autoaufbereitung'],
  },
  zusatz: {
    foto: 'polierteam', ablaufFoto: 'maschine', tippFoto: 'sportheck', preis: 'pakete', kurz: 'Versiegelung',
    leistung: { name: 'Außenaufbereitung Leipzig', href: '/aussenaufbereitung-leipzig' },
    namen: { definition: 'Der Unterschied', wann: 'Was passt zu wem?', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Was unterscheidet Wachs, Nano und Keramik?',
      wann: 'Welche Versiegelung ist die richtige für mein Auto?',
      ablauf: 'Wie wird ein Lack versiegelt?',
      kosten: 'Was kosten Nano- und Keramikversiegelung?',
      tipps: 'Worauf kommt es beim Versiegeln an?',
      fehler: 'Was verkürzt die Haltbarkeit?',
      fragen: 'Häufige Fragen zur Versiegelung',
    },
    kosten: `Die Nanoversiegelung gibt es ${zusatzPreis('nano')}, die Keramikversiegelung ${zusatzPreis('keramik')}. Beide buchen Sie zur Brillant Außenpflege oder zu einer Lackaufbereitung dazu. Diese Punkte zählen mit:`,
    werkzeug: {
      art: 'stufen', name: 'Drei Wege', wahl: 'Art der Versiegelung',
      titel: 'Drei Wege, den Lack zu schützen.',
      text: 'Umschalten zeigt, was die Versiegelung leistet und was sie braucht.',
      stufen: [
        { id: 'wachs', knopf: 'Wachs', foto: 'lackglanz', titel: 'Glanz zum Nachlegen.', text: 'Die Auto Zeitung rechnet mit wenigen Wäschen, die Auto Bild mit höchstens sechs Monaten. Dafür ist Wachs schnell erneuert.', punkte: ['Muss am häufigsten aufgefrischt werden', 'Gut für alle, die ihr Auto gern selbst pflegen', 'Bei uns in der Premiumpflege, mit Wachsen von Swissvax'] },
        { id: 'nano', knopf: 'Nano', foto: 'spiegel', titel: 'Dünn und wasserabweisend.', text: 'Die Auto Zeitung nennt sechs bis zwölf Monate. Regen perlt ab, Schmutz lässt sich leichter abwaschen.', punkte: ['Preiswertere Alternative zur Keramik', 'Braucht einen sauberen, fettfreien Lack', `Bei uns ${zusatzPreis('nano')}`] },
        { id: 'keramik', knopf: 'Keramik', foto: 'versiegeln', titel: 'Hart und glänzend.', text: 'Die Angaben gehen weit auseinander: bis zu zwei Jahre laut Auto Bild, bis zu fünf laut Auto Zeitung. Eine Zusage für Ihr Auto ist das nicht. Wir empfehlen, jährlich auffrischen zu lassen.', punkte: ['Braucht einen gereinigten und polierten Lack', 'Kostet am meisten, bleibt am längsten', `Bei uns ${zusatzPreis('keramik')}`] },
      ],
    },
    vertiefung: [
      {
        id: 'vergleich', vor: 'wann', titel: 'Im Vergleich', unterzeile: 'Wie lange halten Wachs, Nano und Keramik?',
        text: ['Keramik bleibt am längsten, kostet am meisten und braucht die beste Vorbereitung. Wachs ist am schnellsten aufgetragen und am schnellsten wieder weg.'],
        tabelle: {
          spalten: ['Merkmal', 'Wachs', 'Nano', 'Keramik'],
          zeilen: [
            ['Haltbarkeit laut Auto Bild', 'bis 6 Monate', 'keine Angabe', 'bis 2 Jahre'],
            ['Haltbarkeit laut Auto Zeitung', 'wenige Wäschen', '6 bis 12 Monate', 'bis 5 Jahre'],
            ['Vorbereitung', 'gründliche Wäsche', 'waschen, polieren, entfetten', 'waschen, polieren, entfetten'],
            ['Auffrischen', 'nach einigen Wäschen', 'wenn das Wasser nicht mehr abperlt', 'jährlich, das empfehlen wir'],
            ['Preis bei uns', 'nach Aufwand', zusatzPreis('nano'), zusatzPreis('keramik')],
          ],
          hinweis: 'Die fünf Jahre nennt die Auto Zeitung für professionell aufgetragene Schichten bei schonender Pflege. Beide Angaben sind keine Zusage für Ihr Fahrzeug, denn Pflege, Wetter und Laufleistung zählen mit.',
        },
      },
      {
        id: 'grenzen', vor: 'kosten', titel: 'Grenzen', unterzeile: 'Wovor schützt eine Versiegelung nicht?',
        text: [
          'Vor Steinschlag, vor tiefen Kratzern und vor Vogelkot, der lange einwirkt. Eine Versiegelung macht die Pflege leichter, ersetzt sie aber nicht.',
          'Auch das Wort Keramik auf der Flasche sagt wenig. In einem Test der Auto Bild von 2021 schnitt ein klassisches Sprühwachs besser ab als Sprays mit Keramik. Solche Sprays halten laut Auto Zeitung einige Monate und sind mit einer mehrschichtigen Versiegelung vom Fachbetrieb nicht zu vergleichen.',
        ],
      },
    ],
    quellen: [
      { name: 'Auto Zeitung: Ratgeber Lackversiegelung', stand: 'Stand 4. April 2025', href: 'https://www.autozeitung.de/lackversiegelung-ratgeber-201888.html' },
      { name: 'Auto Bild: Sprühwachs und Keramikversiegelung im Test', stand: 'Test von 2021', href: 'https://www.autobild.de/produkttests/spruehwachs-keramikversiegelung-auto-test-19476143.html' },
      { name: 'ADAC: Vogelkot vom Auto entfernen', stand: 'Stand 27. Juli 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/vogelkot-vom-auto-entfernen/' },
    ],
  },
});
export default liefere;
