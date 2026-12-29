import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'karosserie',
  text: {
    slug: 'hagelschaden-auszahlen',
    path: '/wissen/hagelschaden-auszahlen',
    stand: '2026-12-29',
    title: 'Hagelschaden: reparieren oder auszahlen lassen?',
    metaTitle: 'Hagelschaden reparieren oder auszahlen? | CarCare Center',
    metaDescription:
      'Hagelschaden reparieren oder auszahlen lassen: Was die Teilkasko zahlt, was bei der Auszahlung fehlt und wann sich welcher Weg lohnt. Mit Rechner und Ablauf.',
    cardTitle: 'Hagelschaden: reparieren oder auszahlen?',
    cardDescription: 'Was die Teilkasko zahlt, was bei der Auszahlung fehlt und wann sich welcher Weg lohnt.',
    introAnswer:
      'Möchten Sie das Auto behalten oder später gut verkaufen, ist die Reparatur meist der bessere Weg: Die Teilkasko zahlt sie bis auf Ihre Selbstbeteiligung. Bei der Auszahlung fehlt zusätzlich die Mehrwertsteuer, und die Dellen bleiben. Sie passt eher zu älteren Autos, bei denen das Aussehen zweitrangig ist.',
    definition: [
      'Hagel ist ein Fall für die Teilkasko. Sie haben die Wahl: Entweder lassen Sie reparieren, und die Versicherung zahlt die Rechnung abzüglich Ihrer Selbstbeteiligung. Oder Sie lassen sich den Betrag auszahlen, den der Gutachter für die Reparatur schätzt, ebenfalls abzüglich der Selbstbeteiligung und ohne Mehrwertsteuer.',
      'Nach oben gibt es Grenzen. Lassen Sie vollständig reparieren, zahlt die Versicherung in der Regel höchstens so viel, wie ein vergleichbares Auto kostet. Bei der Auszahlung geht davon noch der Restwert Ihres beschädigten Autos ab. Was genau gilt, steht in Ihrem Vertrag.',
    ],
    whenItPays: [
      'reparieren, wenn Sie das Auto noch länger fahren möchten',
      'reparieren, wenn Sie es bald verkaufen möchten und ein guter Preis zählt',
      'reparieren, wenn der Lack gerissen ist, denn dort kann Rost entstehen',
      'auszahlen, wenn das Auto alt ist und Sie die Dellen nicht stören',
      'bei einem Leasingfahrzeug immer zuerst die Leasinggesellschaft fragen',
    ],
    process: [
      'Schäden fotografieren und Ort, Datum und Uhrzeit des Hagels notieren',
      'Schaden innerhalb einer Woche der Versicherung melden, oft genügt ein Anruf',
      'Gesprungene Scheiben gleich ersetzen lassen und die Rechnung aufheben',
      'Auto von einem Gutachter ansehen lassen, den die Versicherung beauftragt oder zusagt',
      'Zusage abwarten und dann reparieren oder auszahlen lassen',
    ],
    costFactors: [
      'Zahl, Größe und Tiefe der Dellen',
      'Zustand des Lacks an den Dellen',
      'betroffene Bauteile, etwa Dach, Haube oder Leisten',
      'Zugang von innen, zum Beispiel unter dem Dachhimmel',
      'Höhe der Selbstbeteiligung in Ihrem Vertrag',
    ],
    tips: [
      'Melden Sie den Schaden, bevor Sie einen Auftrag vergeben. Ohne Zusage der Versicherung bleiben Sie womöglich auf Kosten sitzen.',
      'Fotografieren Sie Dellen schräg gegen das Licht. Von vorn sind sie auf Bildern kaum zu sehen.',
      'Schauen Sie nach, ob Ihr Vertrag eine Werkstattbindung hat, und klären Sie dann vorab, wo repariert werden darf.',
      'Fahren dürfen Sie bis zur Besichtigung in der Regel weiter, solange Scheiben und Leuchten heil sind.',
    ],
    mistakes: [
      'den Schaden erst nach Wochen melden',
      'einen Gutachter beauftragen, ohne vorher die Versicherung zu fragen',
      'Auszahlung und Reparaturrechnung vergleichen, ohne an die Mehrwertsteuer zu denken',
      'gerissenen Lack an Dellen unbehandelt lassen',
    ],
    faqs: [
      { id: 'hochstufung', question: 'Werde ich nach einem Hagelschaden hochgestuft?', answer: 'Nein. Hagel ist ein Fall für die Teilkasko, und dort gibt es keine Schadenfreiheitsklassen. Sie zahlen nur die vereinbarte Selbstbeteiligung.' },
      { id: 'mehrwertsteuer', question: 'Bekomme ich bei einer Auszahlung auch die Mehrwertsteuer?', answer: 'Nein. Ausgezahlt wird der geschätzte Betrag ohne Mehrwertsteuer. Die Steuer übernimmt die Versicherung erst, wenn Sie wirklich reparieren lassen und eine Rechnung haben.' },
      { id: 'vorleistung', question: 'Muss ich die Reparatur erst selbst bezahlen?', answer: 'Nein. Eine Anzahlung ist bei uns nicht nötig, wir rechnen direkt mit der Versicherung ab. Sie zahlen Ihre Selbstbeteiligung.' },
      { id: 'spaeter', question: 'Kann ich mir den Schaden auszahlen lassen und später doch reparieren?', answer: 'Ja, das geht oft. Einige Versicherer erstatten dann den Unterschied, wenn die Reparatur teurer war als die Schätzung. Fragen Sie vor der Auszahlung nach, wie Ihre Versicherung das handhabt.' },
    ],
    relatedSlugs: ['dellen-ohne-lackieren-entfernen', 'steinschlag-scheibe', 'auto-vor-verkauf-reparieren'],
  },
  zusatz: {
    foto: 'zugwerkzeug', ablaufFoto: 'heck', tippFoto: 'endkontrolle', preis: 'voranschlag', kurz: 'Hagelschaden',
    leistung: { name: 'Hagelschadenreparatur Leipzig', href: '/hagelschadenreparatur-leipzig' },
    namen: { definition: 'Beide Wege', wann: 'Was passt zu wem?', ablauf: 'Nach dem Hagel', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Was zahlt die Teilkasko bei Hagel?',
      wann: 'Wann lohnt sich die Reparatur, wann die Auszahlung?',
      ablauf: 'Was muss ich nach einem Hagelschaden tun?',
      kosten: 'Was kostet es, einen Hagelschaden zu reparieren?',
      tipps: 'Worauf sollte ich bei einem Hagelschaden achten?',
      fehler: 'Welche Fehler kosten nach Hagel Geld?',
      fragen: 'Häufige Fragen zum Hagelschaden',
    },
    kosten: 'Die HUK-Coburg nennt für einen Hagelschaden im Durchschnitt rund 4.000 €. Die Selbstbeteiligung in der Teilkasko liegt oft bei 150 €. Wie teuer es bei Ihrem Auto wird, bestimmen diese Punkte:',
    werkzeug: {
      art: 'rechnung', name: 'Was bleibt Ihnen?',
      titel: 'Reparieren oder auszahlen: Was bleibt Ihnen?',
      text: 'Stellen Sie die geschätzten Kosten und Ihre Selbstbeteiligung ein.',
      reparieren: ['Die Dellen sind weg, der Wert bleibt weitgehend erhalten', 'Die Mehrwertsteuer zahlt die Versicherung mit', 'Wir rechnen direkt mit der Versicherung ab'],
      auszahlen: ['Die Dellen bleiben, der Verkaufswert sinkt', 'Die Mehrwertsteuer fehlt', 'Später reparieren ist oft möglich, fragen Sie vorher nach'],
      hinweis: 'Vereinfachtes Beispiel für Privatpersonen, keine Zusage Ihrer Versicherung. Die Reparatur wird in der Regel höchstens bis zum Wert eines vergleichbaren Autos bezahlt, die Auszahlung höchstens bis zu diesem Wert abzüglich des Restwerts. Beim Verkauf nennen Sie den Hagelschaden auf beiden Wegen.',
    },
    vertiefung: [
      {
        id: 'auszahlen', vor: 'ablauf', titel: 'Auszahlen lassen', unterzeile: 'Welche Nachteile hat die Auszahlung?',
        text: [
          'Sie bekommen weniger Geld, als die Reparatur kosten würde, und das Auto verliert an Wert.',
          'Abgezogen werden die Selbstbeteiligung und die Mehrwertsteuer. Dazu kommt, dass die Dellen bleiben, und Käufer ziehen sie vom Preis ab. Vermerkt ist der Hagelschaden auch nach einer Reparatur. Nennen Sie ihn beim Verkauf also auf beiden Wegen.',
          'Haben Sie einen Tarif mit Werkstattbindung, lesen Sie vorher nach. Wer in einer anderen Werkstatt repariert, bekommt je nach Vertrag nur einen Teil erstattet. In einem Tarif des ADAC sind es zum Beispiel 80 % abzüglich der Selbstbeteiligung.',
        ],
      },
      {
        id: 'druecken', vor: 'ablauf', titel: 'Drücken oder lackieren', unterzeile: 'Wie werden Hageldellen entfernt?',
        text: [
          'Ist der Lack heil, werden Hageldellen in der Regel von innen herausgedrückt oder von außen gezogen, ganz ohne Lackieren.',
          'Ein Merkblatt von Fachleuten für Lack und Karosserie gibt dafür Richtwerte: Bis etwa 50 Dellen je Bauteil ist das Drücken oder Ziehen meist sinnvoll. Sind es mehr, kann eine Reparaturlackierung infrage kommen. Einzelne Dellen mit mehr als 20 mm Durchmesser werden davor zusätzlich herausgezogen.',
          'Welcher Weg der richtige ist, hängt auch vom Material und vom Zugang ab. Das zeigt sich erst am Fahrzeug, unter der Lichtleiste.',
        ],
      },
    ],
    quellen: [
      { name: 'HUK-Coburg: Hagelschaden reparieren oder auszahlen lassen', stand: 'Stand 8. April 2026', href: 'https://www.huk.de/fahrzeuge/ratgeber/news/hagelschaden-reparieren-oder-auszahlen-lassen.html' },
      { name: 'HUK-Coburg: Hagelschaden am Auto', stand: 'Stand 8. Oktober 2026', href: 'https://www.huk.de/fahrzeuge/ratgeber/unfall-pannen/hagelschaden.html' },
      { name: 'ADAC Versicherung: Hagelschaden', stand: 'Gelesen am 29. Dezember 2026', href: 'https://www.adac.de/produkte/versicherungen/autoversicherung/schaden/hagelschaden/' },
      { name: 'Allianz: Hagelschaden', stand: 'Gelesen am 29. Dezember 2026', href: 'https://www.allianz.de/auto/kfz-versicherung/teilkasko/hagelschaden/' },
      { name: 'Deutsche Kommission für Lack und Karosserieinstandsetzung: Merkblatt zu Hageldellen', stand: 'Gelesen am 29. Dezember 2026', href: 'https://www.azt-automotive.com/_Resources/Persistent/e0935d9483f1fc503cc35249a5f2231d3cfbac22/resolutionhagel.pdf' },
    ],
  },
});
export default liefere;
