import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'lack',
  text: {
    slug: 'frisch-lackiert-waschanlage',
    path: '/wissen/frisch-lackiert-waschanlage',
    stand: '2026-12-29',
    title: 'Frisch lackiert: Ab wann darf das Auto in die Waschanlage?',
    metaTitle: 'Frisch lackiert: Ab wann Waschanlage? | CarCare Center',
    metaDescription:
      'Nach einer Lackierung vier bis sechs Wochen warten: Was frischer Lack verträgt, wie Sie ihn bis dahin waschen und wann Politur und Wachs wieder erlaubt sind.',
    cardTitle: 'Frisch lackiert: ab wann waschen?',
    cardDescription: 'Wie lange neuer Lack Schonzeit braucht und wie Sie ihn bis dahin richtig waschen.',
    introAnswer:
      'Warten Sie nach einer Reparaturlackierung vier bis sechs Wochen, bevor Sie in die Waschanlage fahren. Bis dahin reinigen Sie den Lack nur vorsichtig mit klarem Wasser. Danach sind Waschanlage, Handwäsche und Hochdruckreiniger wieder möglich.',
    definition: [
      'Frischer Lack fühlt sich schon bei der Abholung trocken an, ist aber noch nicht fertig ausgehärtet. In den ersten Wochen verdunsten die letzten Lösemittel, erst danach ist die Oberfläche voll belastbar. Der Lackhersteller Glasurit nennt dafür vier bis sechs Wochen.',
      'Bis dahin ist der Lack empfindlicher gegen Bürsten, gegen Reinigungsmittel und gegen alles, was auf ihm liegen bleibt. Das betrifft das neu lackierte Teil, nicht den alten Lack daneben. Weil die Waschanlage aber immer das ganze Auto wäscht, gilt die Wartezeit für das ganze Auto.',
    ],
    whenItPays: [
      'nach der Lackierung einzelner Teile, etwa Kotflügel, Tür oder Stoßfänger',
      'nach einer Komplettlackierung',
      'nach Spot-Repair, auch wenn nur eine kleine Stelle lackiert wurde',
      'wenn nur der Klarlack erneuert wurde',
      'auch dann, wenn sich die Oberfläche schon hart und trocken anfühlt',
    ],
    process: [
      'Auto in den Schatten stellen und warten, bis der Lack kühl ist',
      'Staub und Sand mit viel klarem Wasser und wenig Druck abspülen',
      'Gelösten Schmutz mit einem weichen, nassen Tuch aufnehmen',
      'Vogelkot und Insekten mit einem nassen Tuch einweichen, nie trocken reiben',
      'Mit einem sauberen, weichen Tuch trocken tupfen',
    ],
    costFactors: [
      'Dicke der Lackschichten: Zu dick aufgetragener Lack bleibt länger empfindlich',
      'Dauer und Temperatur der Trocknung in der Kabine',
      'Abstimmung von Lack und Härter',
      'Belastung danach, etwa durch Vogelkot, Baumharz oder Reinigungsmittel',
    ],
    tips: [
      'Notieren Sie sich den Tag der Lackierung. Dann wissen Sie, ab wann das Auto wieder in die Waschanlage darf.',
      'Legen Sie ein weiches Tuch und eine Flasche Wasser ins Auto. So lösen Sie Vogelkot, bevor er sich in den Lack frisst.',
      'Nehmen Sie die Vorwäsche auch nach der Schonzeit ernst. Sie holt den Sand herunter, der sonst Kratzer macht.',
      'Suchen Sie den Lack einmal im Jahr vor dem Winter nach Steinschlägen ab. An offenen Stellen kann Rost entstehen.',
    ],
    mistakes: [
      'schon in der ersten Woche durch die Waschanlage fahren',
      'Shampoo, Insektenlöser oder Politur auf den frischen Lack geben',
      'Vogelkot bis zur nächsten Wäsche liegen lassen',
      'eingetrockneten Schmutz trocken abreiben',
    ],
    faqs: [
      { id: 'hochdruck', question: 'Darf ich frischen Lack mit dem Hochdruckreiniger abspülen?', answer: 'Nein, nicht in den ersten vier bis sechs Wochen. In dieser Zeit soll der Lack nur schonend mit klarem Wasser gereinigt werden. Danach ist auch der Hochdruckreiniger wieder möglich.' },
      { id: 'einzelteil', question: 'Gilt die Wartezeit auch, wenn nur ein Teil lackiert wurde?', answer: 'Ja. Ein einzelnes neu lackiertes Teil muss genauso aushärten wie eine Komplettlackierung. In der Waschanlage lässt es sich nicht aussparen, deshalb wartet das ganze Auto.' },
      { id: 'vogelkot', question: 'Was mache ich, wenn in dieser Zeit Vogelkot auf dem Lack landet?', answer: 'Handeln Sie sofort. Weichen Sie die Stelle mit klarem Wasser ein und nehmen Sie den Rest mit einem weichen, nassen Tuch auf, ohne zu reiben. Auf frischem Lack sollte Vogelkot nie bis zur nächsten Wäsche liegen bleiben.' },
    ],
    relatedSlugs: ['vogelkot-harz-insekten', 'farbtongenauigkeit', 'spot-repair'],
  },
  zusatz: {
    foto: 'lackierhalle', ablaufFoto: 'waesche', tippFoto: 'endkontrolle', preis: 'ohne', kurz: 'Frisch lackiert',
    leistung: { name: 'Autolackierung Leipzig', href: '/autolackierung-leipzig' },
    namen: { definition: 'Schonzeit', wann: 'Wann gilt das?', ablauf: 'Handwäsche', kosten: 'Was zählt mit?' },
    unterzeile: {
      definition: 'Warum braucht frischer Lack Schonzeit?',
      wann: 'Für welche Lackierungen gilt die Wartezeit?',
      ablauf: 'Wie wasche ich ein frisch lackiertes Auto?',
      kosten: 'Wovon hängt ab, wie schnell der Lack aushärtet?',
      tipps: 'Worauf kommt es in den ersten Wochen an?',
      fehler: 'Was schadet frischem Lack?',
      fragen: 'Häufige Fragen zu frisch lackierten Autos',
    },
    kosten: 'Vier bis sechs Wochen sind ein Richtwert. Diese Punkte entscheiden mit, wie belastbar der Lack am Ende ist:',
    werkzeug: {
      art: 'stufen', name: 'Woche für Woche', wahl: 'Zeit seit der Lackierung',
      titel: 'Was verträgt der Lack in welcher Woche?',
      text: 'Wählen Sie, wie lange die Lackierung her ist.',
      stufen: [
        { id: 'anfang', knopf: 'Bis Woche 4', foto: 'kabine', titel: 'Nur klares Wasser.', text: 'Der Lack härtet noch aus. Spülen Sie Staub und Schmutz mit klarem Wasser ab, ohne Shampoo und mit wenig Druck.', punkte: ['Weiches, sauberes Tuch statt Bürste', 'Vogelkot, Harz und Insekten sofort einweichen'], verboten: ['Keine Waschanlage, kein Hochdruckreiniger, keine Politur'] },
        { id: 'mitte', knopf: 'Woche 4–6', foto: 'sportheck', titel: 'Im Zweifel noch warten.', text: 'Wie schnell ein Lack aushärtet, hängt vom Aufbau und von der Trocknung ab. Deshalb ist es eine Spanne und kein fester Tag.', punkte: ['Fragen Sie den Betrieb, der lackiert hat, ab wann Ihr Lack belastbar ist', 'Bis dahin weiter nur mit klarem Wasser reinigen'] },
        { id: 'danach', knopf: 'Danach', foto: 'lackpolitur', titel: 'Jede Wäsche ist möglich.', text: 'Der Lack ist ausgehärtet. Waschanlage, Handwäsche und Hochdruckreiniger sind wieder erlaubt.', punkte: ['Vor der Waschanlage gründlich vorwaschen', 'Jetzt darf auch poliert, gewachst und versiegelt werden', 'Einmal im Jahr vor dem Winter auf Steinschläge prüfen'] },
      ],
    },
    vertiefung: [
      {
        id: 'politur', vor: 'kosten', titel: 'Politur und Wachs', unterzeile: 'Wann darf ich frischen Lack polieren, wachsen oder versiegeln?',
        text: [
          'Erst wenn der Lack ausgehärtet ist, also frühestens nach vier bis sechs Wochen. Bis dahin entweichen noch Lösemittel aus den Schichten.',
          'Waschen Sie das Auto vorher gründlich, sonst reiben Sie Schmutz in die Oberfläche, und arbeiten Sie nicht in praller Sonne. Soll eine Nano- oder Keramikversiegelung auf den neuen Lack, legen wir den Zeitpunkt am Fahrzeug fest.',
        ],
      },
      {
        id: 'waschkratzer', vor: 'kosten', titel: 'Kratzer beim Waschen', unterzeile: 'Woher kommen feine Kratzer nach der Waschanlage?',
        text: [
          'Meist von grobem Schmutz, von verschmutzten oder harten Bürsten und von einer zu kurzen Vorwäsche. Sandkörner wirken unter der Bürste wie feines Schleifpapier.',
          'Auch die Lackierung selbst spielt mit: War die Trocknung zu kurz, die Schicht zu dick oder der Härter falsch dosiert, reagiert der Lack empfindlicher. Zeigen sich auf einem neu lackierten Teil nach der Wäsche matte Stellen oder viele feine Kratzer, sollte der Betrieb daraufschauen, der lackiert hat.',
        ],
      },
    ],
    quellen: [
      { name: 'Glasurit: Lackschadenratgeber, Pflegehinweise auf Seite 38', stand: 'Gelesen am 29. Dezember 2026', href: 'https://www.toplac.de/media/bf/a3/d3/1675158414/Glasurit%20Lackschadenratgeber.pdf' },
      { name: 'ADAC: Vogelkot vom Auto entfernen', stand: 'Stand 27. Juli 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/pflege/vogelkot-vom-auto-entfernen/' },
    ],
  },
});
export default liefere;
