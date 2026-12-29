import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'lack',
  text: {
    slug: 'bordsteinschaden-alufelge',
    path: '/wissen/bordsteinschaden-alufelge',
    stand: '2026-12-29',
    title: 'Bordsteinschaden an der Alufelge: Was darf repariert werden?',
    metaTitle: 'Bordsteinschaden an Alufelgen reparieren | CarCare Center',
    metaDescription:
      'Kratzer von der Bordsteinkante an der Alufelge: Was die Richtlinie erlaubt, was verboten ist, wo die Grenze von 1 mm gilt und was die Aufbereitung kostet.',
    cardTitle: 'Bordsteinschaden an der Alufelge',
    cardDescription: 'Was an der Felge erlaubt ist, was verboten ist und ab wann nur eine neue hilft.',
    introAnswer:
      'Kratzer von der Bordsteinkante dürfen aufbereitet werden, solange sie höchstens 1 mm tief sind, bei schmalem Rand weniger, und am äußeren Rand der Felge liegen. Risse, Schweißarbeiten und verbogene Felgen sind tabu. Eine solche Felge muss ersetzt werden.',
    definition: [
      'Eine Alufelge trägt das Auto und hält den Reifen. Deshalb ist genau geregelt, was an ihr gemacht werden darf. Maßgeblich ist die Richtlinie des Bundesverkehrsministeriums zur Aufbereitung von Leichtmetallrädern für Pkw, veröffentlicht im Januar 2023.',
      'Sie erlaubt die Aufbereitung von sichtbaren Schäden: polieren, örtlich anschleifen, Kerben abrunden, grundieren, mit Lack füllen und lackieren. Alles, was das Material verändert, gilt als Reparatur im strengen Sinn und ist nicht zulässig. Fahrzeug- und Felgenhersteller dürfen eigene Grenzen festlegen. Was für Ihre Felge gilt, gehört deshalb vor der Arbeit geprüft.',
    ],
    whenItPays: [
      'bei Schrammen am Felgenrand nach dem Einparken',
      'bei abgeplatztem Klarlack und beginnender Korrosion',
      'vor der Leasingrückgabe oder dem Verkauf',
      'beim Reifenwechsel, wenn die Räder ohnehin abgenommen sind',
      'solange die Felge weder Risse noch einen verbogenen Rand hat',
    ],
    process: [
      'Rad reinigen und auf Risse, Tiefe des Schadens und Rundlauf prüfen',
      'Reifensitz und alle Flächen abdecken, die nicht bearbeitet werden dürfen',
      'Schadstelle örtlich anschleifen und Kerben abrunden',
      'Grundieren, mit Lack füllen und im passenden Ton lackieren',
      'Felge innen dauerhaft kennzeichnen und das Rad prüfen',
    ],
    costFactors: [
      'Tiefe und Länge der Schramme',
      'Oberfläche der Felge: lackiert, poliert oder glanzgedreht',
      'Farbton und Zahl der Lackschichten',
      'Zahl der betroffenen Räder',
      'Aufwand für das Abnehmen von Rad und Reifen',
    ],
    tips: [
      'Prüfen Sie nach einem harten Anstoß auch, ob das Lenkrad zittert oder das Auto zu einer Seite zieht.',
      'Lassen Sie Korrosion früh behandeln. Unter dem Klarlack wandert sie weiter.',
      'Fragen Sie beim Kauf gebrauchter Felgen, ob sie schon einmal aufbereitet wurden. Die Kennzeichnung steht auf der Innenseite.',
      'Fotografieren Sie den Schaden mit einer Münze daneben. Dann lässt sich die Größe besser einschätzen.',
    ],
    mistakes: [
      'eine gerissene Felge weiterfahren',
      'Kerben selbst abschleifen, ohne die Tiefe zu messen',
      'Schweißen oder Zurückbiegen beauftragen',
      'eine bereits aufbereitete Felge noch einmal aufbereiten lassen',
    ],
    faqs: [
      { id: 'schweissen', question: 'Darf man eine Alufelge schweißen oder richten?', answer: 'Nein. Schweißen, Zurückbiegen und jede Wärmebehandlung sind nach der Richtlinie nicht zulässig, weil sie das Material verändern. Eine gerissene Felge muss sofort ersetzt werden.' },
      { id: 'zweimal', question: 'Kann dieselbe Felge zweimal aufbereitet werden?', answer: 'Nein. Ein Rad, das schon einmal aufbereitet wurde, darf nicht erneut aufbereitet werden. Deshalb trägt es auf der Innenseite dauerhaft den Namen und die Anschrift des Betriebs.' },
      { id: 'umfang', question: 'Welche Felgenschäden beheben Sie?', answer: 'Wir beheben Bordstein- und Korrosionsschäden bis zu 1 mm Tiefe. Als zertifizierter Wheel-Doctor-Fachbetrieb arbeiten wir mit einem TÜV-zertifizierten Verfahren. Ist eine Aufbereitung nicht erlaubt, sagen wir Ihnen das.' },
    ],
    relatedSlugs: ['leasingrueckgabe-vorbereiten', 'spot-repair', 'auto-vor-verkauf-reparieren'],
  },
  zusatz: {
    foto: 'transporter', ablaufFoto: 'felge', tippFoto: 'rundum', preis: 'voranschlag', kurz: 'Bordsteinschaden',
    leistung: { name: 'Felgenreparatur Leipzig', href: '/felgenreparatur-leipzig' },
    namen: { definition: 'Was gilt?', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Darf man Alufelgen reparieren?',
      wann: 'Wann lohnt es sich, eine Felge aufzubereiten?',
      ablauf: 'Wie wird ein Bordsteinschaden entfernt?',
      kosten: 'Was kostet es, eine Alufelge aufzubereiten?',
      tipps: 'Worauf sollte ich bei beschädigten Felgen achten?',
      fehler: 'Welche Fehler werden gefährlich?',
      fragen: 'Häufige Fragen zu Bordsteinschäden',
    },
    kosten: 'Der ADAC nennt je Rad Preise von unter 100 € bis zu 300 €. Eine neue Originalfelge ist meist deutlich teurer. Wo Ihr Schaden liegt, bestimmen diese Punkte:',
    werkzeug: {
      art: 'stufen', name: 'Wo sitzt der Schaden?', wahl: 'Lage des Schadens an der Felge', zeichnung: 'rad',
      titel: 'Wo sitzt der Schaden?',
      text: 'An der Felge entscheidet die Stelle darüber, was erlaubt ist.',
      stufen: [
        { id: 'rand', knopf: 'Außenrand', foto: 'felge', titel: 'Hier darf am Metall gearbeitet werden.', text: 'Das gilt für die äußeren 50 mm der Felge, vom Rand nach innen gemessen.', punkte: ['Schrammen vom Bordstein liegen meist hier', 'Erlaubt sind örtliches Anschleifen, Abrunden, Füllen und Lackieren'], verboten: ['Nicht erlaubt bei mehr als 1 mm Tiefe, bei schmalem Felgenrand schon früher'] },
        { id: 'speichen', knopf: 'Speichen', foto: 'felge', titel: 'Weiter innen nur der Lack.', text: 'Mehr als 50 mm vom Außenrand entfernt darf nur an den Lackschichten gearbeitet werden.', punkte: ['Kratzer im Lack lassen sich ausbessern'], verboten: ['Kerben im Metall dürfen hier nicht bearbeitet werden', 'Die Innenflächen der Speichen bleiben ganz unberührt'] },
        { id: 'nabe', knopf: 'Nabe', foto: 'felge', titel: 'Hier wird nichts gemacht.', text: 'An der Nabe sitzt das Rad fest am Auto. Diese Flächen dürfen weder bearbeitet noch lackiert werden.', punkte: [], verboten: ['Tabu sind Anlagefläche, Schraubenlöcher und Mittenloch', 'Ebenso tabu sind Ventilsitz, Felgenbett und Reifensitz', 'KBA-Nummer und Herstellerzeichen dürfen nicht verschwinden'] },
      ],
    },
    vertiefung: [
      {
        id: 'verboten', vor: 'kosten', titel: 'Verboten', unterzeile: 'Was ist an Alufelgen nicht erlaubt?',
        text: ['Alles, was die Festigkeit der Felge verändern kann. Die Richtlinie schließt diese Arbeiten aus:'],
        art: 'kreuz',
        punkte: ['Risse aufbereiten oder schweißen', 'verbogene Felgen zurückformen', 'die Felge maschinell abdrehen', 'Farbe mit Hitze oder Strahlmittel entfernen', 'die Felge beim Beschichten über 100 °C erhitzen', 'ein schon aufbereitetes Rad noch einmal aufbereiten'],
      },
      {
        id: 'glanzgedreht', vor: 'kosten', titel: 'Glanzgedrehte Felgen', unterzeile: 'Lassen sich glanzgedrehte Felgen aufbereiten?',
        text: [
          'Ja, aber nicht durch erneutes Abdrehen. Bei diesen Felgen wurde die Vorderseite in der Fabrik auf der Maschine blank gedreht und mit Klarlack geschützt.',
          'Ein weiterer Durchgang auf der Maschine würde Material abtragen und ist deshalb nicht zulässig. Erlaubt bleiben Polieren, örtliches Anschleifen und Lackieren, auch bei Korrosion unter dem Klarlack. Welcher Weg zu Ihrer Felge passt, sehen wir am Rad.',
        ],
      },
    ],
    quellen: [
      { name: 'Bundesministerium für Digitales und Verkehr: Richtlinie zur Aufbereitung von Leichtmetallrädern für Personenkraftwagen', stand: 'Vom 5. Dezember 2022, Verkehrsblatt 1/2023' },
      { name: 'ADAC: Felgen reparieren', stand: 'Stand 22. Januar 2024', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/felgen-reparieren/' },
    ],
  },
});
export default liefere;
