import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'karosserie',
  text: {
    slug: 'steinschlag-scheibe',
    path: '/wissen/steinschlag-scheibe',
    stand: '2026-12-29',
    title: 'Steinschlag in der Scheibe: reparieren oder tauschen?',
    metaTitle: 'Steinschlag reparieren oder tauschen? | CarCare Center',
    metaDescription:
      'Wann sich ein Steinschlag in der Frontscheibe reparieren lässt: Größe, Abstand zum Rand und Sichtfeld auf einen Blick. Dazu Kosten, Versicherung und Plakette.',
    cardTitle: 'Steinschlag in der Scheibe',
    cardDescription: 'Größe, Rand, Sichtfeld: Wann eine Reparatur genügt und wann die Scheibe neu muss.',
    introAnswer:
      'Ein Steinschlag von wenigen Millimetern lässt sich oft reparieren. Voraussetzung: Nur die äußere Glasschicht ist beschädigt, er liegt nicht im Sichtfeld und hat mindestens 10 cm Abstand zum Rand. Sonst muss die Scheibe getauscht werden. Kleben Sie die Stelle ab und lassen Sie sie bald ansehen, bevor Wasser und Schmutz eindringen.',
    definition: [
      'Eine Frontscheibe besteht aus zwei Glasschichten mit einer Folie dazwischen. Trifft ein Stein, platzt meist nur die äußere Schicht. Bei der Reparatur wird die Stelle mit Harz gefüllt. Danach ist sie fast nicht mehr zu sehen, und die Scheibe ist laut ADAC nahezu so fest wie vorher.',
      'Bei der Größe nennen Fachleute verschiedene Grenzen. Der ADAC hält eine Reparatur bis etwa 5 mm für möglich und verlangt über 2 cm immer eine neue Scheibe. Die Auto Bild zieht die Grenze erst bei einer 2-Euro-Münze. Dazwischen entscheidet der Blick auf die Stelle.',
    ],
    whenItPays: [
      'wenn der Einschlag klein ist und keine langen Risse hat',
      'wenn er mindestens 10 cm vom Rand der Scheibe entfernt ist',
      'wenn er außerhalb Ihres Sichtfelds liegt',
      'wenn noch kein Wasser und kein Schmutz eingedrungen ist',
      'bald nach dem Einschlag, bevor sich ein Riss ausbreitet',
    ],
    process: [
      'Einschlag ansehen und prüfen, ob eine Reparatur erlaubt und sinnvoll ist',
      'Stelle reinigen und lose Glassplitter entfernen',
      'Luft mit einer Vakuumpumpe absaugen und Harz einfüllen',
      'Harz unter UV-Licht aushärten lassen',
      'Oberfläche glätten, polieren und das Ergebnis prüfen',
    ],
    costFactors: [
      'Reparatur oder neue Scheibe',
      'Größe und Zahl der Einschläge',
      'Ausstattung der Scheibe, etwa Heizung oder Sensoren',
      'Kameras hinter der Scheibe, die nach dem Tausch neu eingestellt werden',
      'Selbstbeteiligung in Ihrem Vertrag',
    ],
    tips: [
      'Kleben Sie die Stelle gleich mit durchsichtigem Klebefilm oder einem Scheibenpflaster ab, aber nur außerhalb Ihres Sichtfelds.',
      'Melden Sie den Schaden der Versicherung, bevor Sie einen Auftrag vergeben.',
      'Messen Sie den Abstand zum Rand mit einer Postkarte. Ihre kurze Seite ist rund 10 cm lang.',
      'Fahren Sie nach einem Scheibentausch etwa zwei Tage lang nicht in die Waschanlage, damit der Kleber aushärten kann.',
    ],
    mistakes: [
      'wochenlang warten, bis Wasser und Schmutz in der Stelle sitzen',
      'mit einem Einschlag im Sichtfeld zur Hauptuntersuchung fahren',
      'Klebefilm mitten ins Sichtfeld kleben',
      'nach dem Tausch der Scheibe die Einstellung der Kamera vergessen',
    ],
    faqs: [
      { id: 'dauer', question: 'Wie lange dauert es, einen Steinschlag zu reparieren?', answer: 'Rund 30 Minuten, wenn eine Reparatur möglich ist. In dieser Zeit wird die Stelle gereinigt, mit Harz gefüllt, unter UV-Licht gehärtet und poliert. Ein Tausch der Scheibe dauert länger.' },
      { id: 'riss', question: 'Lässt sich auch ein Riss in der Scheibe reparieren?', answer: 'Nein, ein langer Riss nicht. Ab etwa 3 cm Länge kommt nur noch eine neue Scheibe infrage. Deshalb lohnt es sich, einen kleinen Einschlag früh reparieren zu lassen.' },
      { id: 'garantie', question: 'Geben Sie Garantie auf die Reparatur?', answer: 'Ja. Als WINTEC-Partner geben wir 30 Jahre Garantie auf die Autoglas-Reparatur und auf die Dichtigkeit ausgetauschter Scheiben.' },
      { id: 'ersatzwagen', question: 'Bekomme ich in der Zeit einen Ersatzwagen?', answer: 'Ja. Während der Arbeiten stellen wir Ihnen einen Ersatzwagen gratis zur Verfügung.' },
    ],
    relatedSlugs: ['hagelschaden-auszahlen', 'auto-vor-verkauf-reparieren', 'leasingrueckgabe-vorbereiten'],
  },
  zusatz: {
    foto: 'halle', ablaufFoto: 'arbeitsplatz', tippFoto: 'seitenfenster', preis: 'voranschlag', kurz: 'Steinschlag',
    leistung: { name: 'Autoglas Leipzig', href: '/autoglas-leipzig' },
    namen: { definition: 'Kurz erklärt', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Wann lässt sich ein Steinschlag reparieren?',
      wann: 'Typische Fälle für eine Reparatur',
      ablauf: 'Wie wird ein Steinschlag repariert?',
      kosten: 'Was kostet die Reparatur, was eine neue Scheibe?',
      tipps: 'Was tun direkt nach dem Steinschlag?',
      fehler: 'Welche Fehler machen den Schaden größer?',
      fragen: 'Häufige Fragen zum Steinschlag',
    },
    kosten: 'Eine Reparatur kostet laut ADAC 100 bis 200 €, eine neue Frontscheibe im Schnitt rund 900 €. Je nach Auto wird es deutlich mehr: In einem Vergleich des ADAC von 2026 lagen alle 20 Modelle darüber, zwischen 955 und 2.474 €. Diese Punkte zählen:',
    werkzeug: {
      art: 'kurzcheck', name: 'Reparieren oder tauschen?', bild: 'scheibe', knopf: 'Schaden zeigen',
      titel: 'Lässt sich Ihr Steinschlag reparieren?',
      text: 'Vier Fragen für eine erste Einordnung. Die Zeichnung zeigt, worum es geht.',
      fragen: [
        { id: 'schicht', frage: 'Ist nur die äußere Glasschicht beschädigt?', hilfe: 'Fahren Sie innen vorsichtig mit dem Finger über die Stelle. Dort sollte die Scheibe glatt sein. Ob auch die Folie heil ist, sehen wir vor Ort.' },
        { id: 'sicht', frage: 'Liegt der Einschlag außerhalb Ihres Sichtfelds?', hilfe: 'Gemeint ist der rund 30 cm breite Streifen über dem Lenkrad.' },
        { id: 'rand', frage: 'Ist er mindestens 10 cm vom Rand entfernt?', hilfe: 'So lang ist etwa die kurze Seite einer Postkarte.' },
        { id: 'groesse', frage: 'Ist er kleiner als eine 10-Cent-Münze?', hilfe: 'Sie misst knapp 2 cm. Auch ein langer Riss darf nicht davon weglaufen.' },
      ],
      ergebnis: [
        { id: 'gut', titel: 'Gute Aussichten für eine Reparatur.', text: 'Lassen Sie die Stelle bald ansehen, bevor Wasser eindringt. Bis etwa 5 mm hält der ADAC eine Reparatur für möglich. Ist der Einschlag größer, entscheidet der Blick auf die Stelle.' },
        { id: 'schicht', titel: 'Hier hilft nur eine neue Scheibe.', text: 'Ist auch die Folie oder die innere Glasschicht beschädigt, lässt sich die Scheibe nicht mehr reparieren.' },
        { id: 'sicht', titel: 'Im Sichtfeld wird getauscht.', text: 'Auch eine gute Reparatur kann als kleine Stelle sichtbar bleiben. Direkt vor den Augen stört das die Sicht, deshalb kommt hier eine neue Scheibe hinein.' },
        { id: 'rand', titel: 'Zu nah am Rand.', text: 'Am Rand steht das Glas unter Spannung, und ein Riss läuft leichter weiter. Deshalb wird die Scheibe hier getauscht.' },
        { id: 'groesse', titel: 'Zu groß für eine Reparatur.', text: 'Große Einschläge und lange Risse lassen sich nicht zuverlässig füllen. Über 2 cm verlangt der ADAC immer eine neue Scheibe.' },
      ],
    },
    vertiefung: [
      {
        id: 'plakette', vor: 'kosten', titel: 'Sichtfeld und Plakette', unterzeile: 'Fällt das Auto mit Steinschlag durch die Hauptuntersuchung?',
        text: [
          'Im Sichtfeld in der Regel ja. Entscheidend ist laut ADAC ein etwa 30 cm breiter Streifen über dem Lenkrad, oben und unten begrenzt durch das Wischerfeld.',
          'Ein Einschlag in diesem Bereich gilt meist als erheblicher Mangel, und es gibt erst einmal keine Plakette. Sie kann auch verweigert werden, wenn Risse entstanden sind oder die Sicht auf die Außenspiegel leidet. Bei einer Polizeikontrolle können laut ADAC außerdem 90 € Bußgeld und ein Punkt fällig werden.',
        ],
      },
      {
        id: 'versicherung', vor: 'kosten', titel: 'Versicherung', unterzeile: 'Zahlt die Teilkasko einen Steinschlag?',
        text: [
          'Ja, Glasschäden sind in der Teilkasko versichert, und hochgestuft werden Sie dadurch nicht.',
          'Eine Reparatur in einer Partnerwerkstatt der Versicherung kostet Sie meist nichts. Bei einer neuen Scheibe zahlen Sie die Selbstbeteiligung, im Durchschnitt 150 €. Beides kann je nach Vertrag anders geregelt sein, deshalb lohnt sich der Anruf vor dem Auftrag.',
        ],
      },
    ],
    quellen: [
      { name: 'ADAC: Steinschlag, was tun und wer zahlt', stand: 'Stand 19. Mai 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/unfall-schaden-panne/schaden/steinschlag/' },
      { name: 'ADAC: Autoversicherung bei Steinschlag', stand: 'Stand 1. Oktober 2025', href: 'https://www.adac.de/fahrzeugwelt/magazin/versicherung/steinschlag-schadensabwicklung-autoversicherung/' },
      { name: 'ADAC: Reparaturkosten im Vergleich', stand: 'Stand 12. Februar 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/gestiegene-reparaturkosten-vergleich/' },
      { name: 'ADAC: Smart Repair', stand: 'Stand 23. September 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/reparatur-rueckruf/smart-repair/' },
      { name: 'Auto Bild: Frontscheibe wechseln oder reparieren', stand: 'Stand 7. Oktober 2019', href: 'https://www.autobild.de/artikel/frontscheibe-wechseln-steinschlag-8611665.html' },
    ],
  },
});
export default liefere;
