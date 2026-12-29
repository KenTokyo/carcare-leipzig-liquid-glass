import type { Lieferung } from './typ';

const liefere: Lieferung = () => ({
  bereich: 'aufbereitung',
  text: {
    slug: 'auto-vor-verkauf-reparieren',
    path: '/wissen/auto-vor-verkauf-reparieren',
    stand: '2026-12-29',
    title: 'Vor dem Autoverkauf: Welche Reparaturen lohnen sich noch?',
    metaTitle: 'Auto vor dem Verkauf noch reparieren? | CarCare Center',
    metaDescription:
      'Welche Schäden Sie vor dem Autoverkauf ausbessern sollten und welche nicht: mit Checkliste, Faustregel zum Restwert und dem, was Sie Käufern sagen müssen.',
    cardTitle: 'Vor dem Autoverkauf reparieren?',
    cardDescription: 'Was sich vor dem Verkauf lohnt, was nicht und was Sie Käufern sagen müssen.',
    introAnswer:
      'Kleine, sichtbare Mängel und eine gründliche Reinigung lohnen sich vor dem Verkauf meistens. Teure Reparaturen meist nicht: Kosten sie mehr als die Hälfte des Restwerts, verkaufen Sie das Auto besser, wie es ist. Bekannte Schäden müssen Sie in jedem Fall nennen.',
    definition: [
      'Wer ein Auto kauft, schaut zuerst auf das, was sofort ins Auge fällt: Lack, Felgen, Scheiben, Sitze und Geruch. Hier wirkt schon wenig Aufwand. Technik und Rost zählen ebenfalls, sind aber oft teuer.',
      'Das Geld für eine teure Reparatur bekommen Sie beim Verkauf meist nicht zurück. Schönheitsfehler, die den Preis drücken, sollten Sie laut ADAC aber ausbessern. Es geht also weniger um Gewinn als um einen fairen Preis und einen schnellen Verkauf.',
    ],
    whenItPays: [
      'bei kleinen Dellen, wenn der Lack heil ist',
      'bei leichten Kratzern, die sich auspolieren lassen',
      'bei Bordsteinschäden an Felgen, wenn das Auto noch jünger und gepflegt ist',
      'bei einem kleinen Steinschlag, bevor daraus ein Riss wird',
      'bei Gerüchen, Tierhaaren und Flecken im Innenraum',
    ],
    process: [
      'Auto waschen und bei gutem Licht rundherum ansehen',
      'Restwert schätzen und Kostenvoranschläge für die Schäden einholen',
      'Entscheiden, was ausgebessert wird und was Sie im Angebot nennen',
      'Schäden ausbessern lassen und das Auto innen und außen aufbereiten',
      'Fotos machen, Unterlagen bereitlegen und inserieren',
    ],
    costFactors: [
      'Zahl und Art der Schäden',
      'Größe des Fahrzeugs',
      'Zustand von Lack und Innenraum',
      'gewünschter Umfang der Aufbereitung',
      'ob lackiert werden muss oder Smart Repair genügt',
    ],
    tips: [
      'Lassen Sie die Hauptuntersuchung vor dem Verkauf machen, wenn sie bald fällig ist. Eine frische Plakette kann laut ADAC bis zu 2.000 € bringen.',
      'Fotografieren Sie das saubere Auto aus mehreren Winkeln, dazu Innenraum, Tacho und die Mängel. Ehrliche Bilder sparen Besichtigungen.',
      'Legen Sie Rechnungen und Serviceheft bereit. Sie zeigen, was am Auto gemacht wurde.',
      'Planen Sie die Aufbereitung kurz vor den Fotos ein, dann ist sie noch frisch zu sehen.',
    ],
    mistakes: [
      'teure Reparaturen beauftragen, ohne den Restwert zu kennen',
      'Schäden überdecken oder verschweigen',
      'ein ungewaschenes Auto fotografieren',
      'Gerüche mit Duftbäumen überdecken, statt sie zu beseitigen',
    ],
    faqs: [
      { id: 'aufbereitung', question: 'Lohnt sich eine Aufbereitung vor dem Verkauf?', answer: 'Ja, meistens. Ein gepflegtes Auto macht auf Fotos und bei der Besichtigung einen besseren Eindruck. Einen bestimmten Mehrpreis können wir nicht versprechen, denn der hängt auch von Alter, Laufleistung und Nachfrage ab.' },
      { id: 'unfallschaden', question: 'Muss ich einen Unfallschaden angeben, auch wenn er repariert ist?', answer: 'Ja, nennen Sie ihn. Verkäufer müssen bekannte Mängel und auch kleinere Unfallschäden ungefragt nennen. Verschweigen kann Sie später teuer zu stehen kommen, daran ändert auch ein Ausschluss der Haftung nichts.' },
      { id: 'haendler', question: 'Sollte ich privat oder an einen Händler verkaufen?', answer: 'Das hängt davon ab, was Ihnen wichtiger ist. Beim Händler geht es am schnellsten, dafür bringt der Privatverkauf oft mehr Geld. Für beide Wege lohnt sich ein sauberes, ehrlich beschriebenes Auto.' },
    ],
    relatedSlugs: ['was-ist-autoaufbereitung', 'dellen-ohne-lackieren-entfernen', 'bordsteinschaden-alufelge'],
  },
  zusatz: {
    foto: 'rundum', ablaufFoto: 'cockpit', tippFoto: 'spiegel', preis: 'pakete', kurz: 'Vor dem Verkauf',
    leistung: { name: 'Fahrzeugaufbereitung Leipzig', href: '/fahrzeugaufbereitung-leipzig' },
    namen: { definition: 'Was zählt?', wann: 'Was lohnt sich?', kosten: 'Kosten' },
    unterzeile: {
      definition: 'Was sieht ein Käufer zuerst?',
      wann: 'Welche Schäden vor dem Verkauf ausbessern?',
      ablauf: 'Wie bereite ich mein Auto auf den Verkauf vor?',
      kosten: 'Was kostet es, das Auto verkaufsfertig zu machen?',
      tipps: 'Wie bekomme ich einen guten Preis?',
      fehler: 'Welche Fehler kosten beim Verkauf Geld?',
      fragen: 'Häufige Fragen vor dem Autoverkauf',
    },
    kosten: 'Für die Reinigung gibt es feste Einstiegspreise, Reparaturen kalkulieren wir nach dem Schadenbild. Diese Punkte bestimmen den Preis:',
    werkzeug: {
      art: 'checkliste', name: 'Ihre Checkliste',
      titel: 'Ihre Checkliste vor dem Verkauf.',
      text: 'Haken Sie ab, was erledigt ist. So steht das Auto auf den Fotos und bei der Besichtigung gut da.',
      gruppen: [
        ['Prüfen', ['Lack, Felgen und Scheiben bei gutem Licht ansehen', 'Fälligkeit der Hauptuntersuchung nachsehen', 'Restwert mit einer Online-Bewertung schätzen']],
        ['Reinigen', ['Auto außen waschen und polieren lassen', 'Innenraum gründlich reinigen, auch den Kofferraum', 'Gerüche beseitigen lassen']],
        ['Ausbessern', ['Kleine Dellen ohne Lackieren entfernen lassen', 'Steinschlag in der Scheibe reparieren lassen', 'Felgen mit Bordsteinschaden ansehen lassen']],
        ['Zeigen', ['Fotos aus mehreren Winkeln machen', 'Bekannte Schäden im Angebot nennen', 'Rechnungen, Serviceheft und alle Schlüssel bereitlegen']],
      ],
    },
    vertiefung: [
      {
        id: 'rechnen', vor: 'ablauf', titel: 'Rechnen', unterzeile: 'Wann ist eine Reparatur vor dem Verkauf zu teuer?',
        text: [
          'Als Faustregel nennt der ADAC die Hälfte des Restwerts. Kostet die Reparatur mehr, lohnt sie sich in der Regel nicht. Dann verkaufen Sie das Auto besser, wie es ist, und nennen den Schaden.',
          'Reparaturen für ein paar Hundert Euro rechnen sich dagegen meist noch, auch bei einem acht Jahre alten Auto. Ein Beispiel mit frei gewählten Zahlen: Ist das Auto 6.000 € wert, wäre bei 3.000 € Reparaturkosten Schluss. Eine Delle für 200 € auszubessern, kann sich trotzdem lohnen.',
        ],
        tabelle: {
          spalten: ['Schaden', 'Vor dem Verkauf', 'Warum'],
          zeilen: [
            ['Schmutz, Flecken, Geruch', 'Aufbereiten', 'Kleiner Aufwand, großer Eindruck'],
            ['Kleine Delle, Lack heil', 'Meist ausbessern', 'Geht oft ohne Lackieren'],
            ['Kleiner Steinschlag', 'Reparieren', 'Bevor ein Riss daraus wird und die Plakette fehlt'],
            ['Schramme an der Felge', 'Preis vergleichen', 'Lohnt sich eher bei gepflegten, jüngeren Autos'],
            ['Rost, Unfallschaden, teure Technik', 'Erst rechnen', 'Kosten gegen den Restwert stellen und den Schaden nennen'],
          ],
        },
      },
      {
        id: 'ehrlich', vor: 'ablauf', titel: 'Ehrlich verkaufen', unterzeile: 'Was muss ich dem Käufer sagen?',
        text: [
          'Alle Mängel, die Sie kennen, und jeden Unfallschaden, auch einen kleineren und auch dann, wenn er repariert ist. Das gilt laut ADAC, ohne dass der Käufer danach fragt.',
          'Übliche Gebrauchsspuren und kleine Kratzer im Lack sind kein Unfallschaden. Halten Sie Schäden und Reparaturen trotzdem schriftlich im Kaufvertrag fest, das schützt beide Seiten. Dies ist eine allgemeine Information und keine Rechtsberatung.',
        ],
      },
    ],
    quellen: [
      { name: 'ADAC: Auto privat verkaufen, Checkliste und Tipps', stand: 'Stand 7. August 2025', href: 'https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/verkaufen-tipps/checkliste/' },
      { name: 'ADAC: Kaufvertrag für Gebrauchtwagen', stand: 'Stand 8. Oktober 2026', href: 'https://www.adac.de/rund-ums-fahrzeug/auto-kaufen-verkaufen/gebrauchtwagenkauf/kfz-kaufvertrag/' },
    ],
  },
});
export default liefere;
