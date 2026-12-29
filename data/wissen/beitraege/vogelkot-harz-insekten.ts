import { paketPreis } from '../../detailing';
import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'aufbereitung',
  text: {
    slug: 'vogelkot-harz-insekten',
    path: '/wissen/vogelkot-harz-insekten',
    stand: '2026-12-29',
    title: 'Vogelkot, Harz und Insekten: Wie schnell leidet der Lack?',
    metaTitle: 'Vogelkot, Harz, Insekten vom Auto lösen | CarCare Center',
    metaDescription:
      'Vogelkot kann den Lack bei Hitze schon nach 10 bis 20 Minuten angreifen. So lösen Sie Vogelkot, Baumharz und Insekten, ohne den Lack dabei zu zerkratzen.',
    cardTitle: 'Vogelkot, Harz und Insekten',
    cardDescription: 'Wie viel Zeit Ihnen bleibt und wie Sie Reste lösen, ohne den Lack zu zerkratzen.',
    introAnswer:
      'Entfernen Sie Vogelkot, Baumharz und Insekten sofort. Bei großer Hitze reichen laut ADAC schon 10 bis 20 Minuten, damit Vogelkot den Klarlack angreift. Weichen Sie die Stelle mit Wasser ein und tupfen Sie sie ab, ohne zu reiben.',
    definition: [
      'Vogelkot enthält Säuren und oft feinen Sand. Die Säure greift den Klarlack an, der Sand zerkratzt ihn beim Wischen. Zuerst bleibt ein heller Rand zurück. Wirkt der Kot länger ein, werden auch tiefere Schichten spröde und rissig.',
      'Baumharz wirkt langsamer. Es härtet aus und verfärbt den Lack mit der Zeit. Auch Insekten hinterlassen Spuren, wenn sie kleben bleiben. Für alle drei gilt: Je frischer, desto einfacher.',
    ],
    whenItPays: [
      'bei Hitze und praller Sonne',
      'wenn das Auto regelmäßig unter Bäumen steht',
      'nach Autobahnfahrten im Sommer, wenn Insekten an Front und Spiegeln kleben',
      'bei frisch lackierten Teilen, dort aber nur mit klarem Wasser',
      'wenn schon ein heller oder matter Rand zu sehen ist',
    ],
    process: [
      'Stelle mit viel Wasser abspülen, damit Sand und loser Schmutz wegschwimmen',
      'Nasses Tuch auflegen und mindestens 15 Minuten einweichen lassen',
      'Gelösten Rest vorsichtig abtupfen, nicht wischen',
      'Was noch haftet, mit Insektenreiniger, Autoshampoo oder mildem Spülmittel lösen, aber nicht auf frischem Lack',
      'Mit klarem Wasser nachspülen, trocknen und den Lack im Licht ansehen',
    ],
    costFactors: [
      'Tiefe der Verätzung im Klarlack',
      'Anzahl und Größe der Stellen',
      'Lage, etwa auf Dach oder Motorhaube',
      'Dicke und Zustand des Klarlacks',
      'ob Polieren reicht oder lackiert werden muss',
    ],
    tips: [
      'Legen Sie eine Wasserflasche mit gelochtem Deckel und ein weiches Tuch ins Auto. Dann müssen Sie nicht bis zur nächsten Wäsche warten.',
      'Parken Sie im Sommer lieber im Schatten eines Gebäudes als unter einem Baum.',
      'Waschen Sie das Auto nach langen Autobahnfahrten bald, bevor die Insekten antrocknen.',
      'Gepflegter, versiegelter Lack lässt sich leichter reinigen. Das schnelle Entfernen ersetzt die Versiegelung nicht.',
    ],
    mistakes: [
      'trocken über Vogelkot oder Insekten wischen',
      'zu Glasreiniger, harter Bürste oder Küchenschwamm greifen',
      'Harz mit dem heißen Föhn aufweichen',
      'bis zur Wäsche am Wochenende warten',
    ],
    faqs: [
      { id: 'polieren', question: 'Kann man Flecken von Vogelkot wegpolieren?', answer: 'Ja, wenn nur die Oberfläche des Klarlacks angegriffen ist. Reicht die Verätzung tiefer, hilft Polieren nicht mehr, und die Stelle muss lackiert werden. Beurteilen lässt sich das nur am Fahrzeug.' },
      { id: 'keramik', question: 'Schützt eine Keramikversiegelung vor Vogelkot?', answer: 'Nein, nicht auf Dauer. Wachs und Keramik machen das Reinigen leichter, halten die Säure aber nicht dauerhaft ab. Entfernen Sie Vogelkot deshalb auch von versiegeltem Lack sofort.' },
      { id: 'waschanlage', question: 'Reicht die Waschanlage, um Vogelkot zu entfernen?', answer: 'Nein, verlassen Sie sich nicht darauf. Angetrocknete Reste müssen erst einweichen, sonst reibt die Bürste den Sand darin über den Lack. Lösen Sie die Stelle vorher von Hand.' },
    ],
    relatedSlugs: ['lackaufbereitung', 'wachs-nano-keramik', 'frisch-lackiert-waschanlage'],
  },
  zusatz: {
    foto: 'seitenfenster', ablaufFoto: 'waesche', tippFoto: 'endkontrolle', preis: 'aufwand', kurz: 'Vogelkot und Harz',
    leistung: { name: 'Außenaufbereitung Leipzig', href: '/aussenaufbereitung-leipzig' },
    namen: { definition: 'Was passiert?', wann: 'Wann ist es eilig?', ablauf: 'Entfernen', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Was machen Vogelkot, Harz und Insekten mit dem Lack?',
      wann: 'Wann sollten Sie sofort handeln?',
      ablauf: 'Wie entferne ich angetrockneten Vogelkot?',
      kosten: 'Was kostet es, angegriffenen Lack zu retten?',
      tipps: 'Wie beuge ich Flecken im Lack vor?',
      fehler: 'Womit macht man es schlimmer?',
      fragen: 'Häufige Fragen zu Vogelkot auf dem Auto',
    },
    kosten: `Sitzt der Schaden nur an der Oberfläche, genügt Polieren. Die Brillant Außenpflege mit Insektenentfernung und Hochglanzpolitur gibt es ${paketPreis('p1')}. Ist der Klarlack tiefer angegriffen, kommt eine Lackreparatur dazu. Den Aufwand bestimmen diese Punkte:`,
    werkzeug: {
      art: 'stufen', name: 'Wie viel Zeit bleibt?', wahl: 'Zeit seit dem Treffer',
      titel: 'Wie lange sitzt es schon?',
      text: 'Vogelkot an einem heißen Tag: Mit der Zeit ändert sich, was noch hilft.',
      stufen: [
        { id: 'sofort', knopf: 'Sofort', foto: 'sportheck', titel: 'Abspülen genügt meist.', text: 'Spülen Sie die Stelle mit fließendem Wasser ab und nehmen Sie den Rest mit einem feuchten Tuch auf.', punkte: ['Tupfen statt wischen, denn im Kot steckt oft Sand', 'Unterwegs hilft eine Wasserflasche mit gelochtem Deckel', 'Danach mit einem weichen Tuch trocknen'] },
        { id: 'minuten', knopf: '20 Minuten', foto: 'spiegel', titel: 'Der Klarlack ist in Gefahr.', text: 'Bei großer Hitze kann die Säure jetzt schon Spuren hinterlassen. Angetrocknetes muss erst weich werden.', punkte: ['Feuchtes Tuch mindestens 15 Minuten auflegen', 'Reste mit Insektenreiniger oder Autoshampoo lösen', 'Gründlich mit Wasser nachspülen'] },
        { id: 'tag', knopf: 'Nächster Tag', foto: 'maschine', titel: 'Einweichen, dann hinsehen.', text: 'Bleibt nach dem Reinigen ein heller oder matter Rand, ist der Klarlack angegriffen.', punkte: ['Stelle bei gutem Licht schräg ansehen', 'Beurteilen lassen, ob Polieren reicht oder lackiert werden muss'], verboten: ['Nicht weiter reiben und nicht selbst scharf polieren'] },
      ],
    },
    vertiefung: [
      {
        id: 'baumharz', vor: 'kosten', titel: 'Baumharz', unterzeile: 'Wie bekomme ich Harz vom Lack?',
        text: [
          'Frisches Harz löst sich mit heißem Wasser und einem weichen Schwamm. Waschen Sie das Auto vorher, damit kein Schmutz mitreibt.',
          'Ist das Harz schon hart, hilft ein Harzentferner aus dem Fachhandel. Geben Sie ihn auf ein Tuch und lassen Sie ihn einige Sekunden wirken. Tupfen Sie dann oder wischen Sie gerade ab, ohne zu kreisen. Spülen Sie die Stelle danach mit viel klarem Wasser ab, sonst kann der Entferner den Lack angreifen. Politur und Wachs frischen den Schutz wieder auf. Vom heißen Föhn rät der ADAC ab.',
        ],
      },
      {
        id: 'insekten', vor: 'kosten', titel: 'Insekten', unterzeile: 'Wie entferne ich Insekten von der Front?',
        text: [
          'Frische Reste gehen mit warmem Wasser und einem weichen Tuch ab. Angetrocknete weichen Sie höchstens zehn Minuten ein und spülen dann gründlich nach.',
          'Küchenschwämme und harte Bürsten gehören nicht auf den Lack. Sie hinterlassen Kratzer, die länger bleiben als die Insekten.',
        ],
      },
    ],
    quellen: [
      { name: 'ADAC: Vogelkot vom Auto entfernen', stand: 'Stand 27. Juli 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/vogelkot-vom-auto-entfernen/' },
      { name: 'ADAC: Baumharz entfernen', stand: 'Stand 27. Juli 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/baumharz-entfernen/' },
      { name: 'web.de: Vogelkot, Baumharz und Insektenreste schonend entfernen', stand: 'Stand 1. März 2019', href: 'https://web.de/magazine/auto/lackpflege-vogelkot-baumharz-insektenreste-schonend-auto-entfernen-33587242' },
      { name: 'Glasurit: Lackschadenratgeber', stand: 'Gelesen am 29. Dezember 2026', href: 'https://www.toplac.de/media/bf/a3/d3/1675158414/Glasurit%20Lackschadenratgeber.pdf' },
    ],
  },
});
export default liefere;
