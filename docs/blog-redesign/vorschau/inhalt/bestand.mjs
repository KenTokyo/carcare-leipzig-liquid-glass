// HEUTIGE TEXTE im Wortlaut, wie sie am 2026-12-25 online stehen. Quelle: pages/KnowledgeHubPage.tsx,
// components/ArticleLayout.tsx, components/ContactCTA.tsx. Die sieben Artikel kommen direkt aus data/knowledgeArticles.ts.
// Nichts umformulieren: werkzeug/bestand.mjs vergleicht jede Textstelle mit der Website.

export const BESTAND = {
  metaTitel: 'Autoaufbereitung: Wissen & Ratgeber | CarCare Center',
  metaText: 'Autoaufbereitung Wissen vom CarCare Center: verständliche Ratgeber zu Fahrzeugpflege, Innenaufbereitung, Lackaufbereitung, Leasingrückgabe und Smart Repair.',
  kicker: 'Autoaufbereitung Wissen',
  h1: 'Autoaufbereitung, Fahrzeugpflege und Werterhalt verständlich erklärt.',
  text: 'In unserem Wissensbereich erklären wir fachlich und praxisnah, wann professionelle Fahrzeugaufbereitung sinnvoll ist, wie typische Arbeiten ablaufen und wo Smart Repair oder Leasingrückgabe-Vorbereitung helfen können.',
  knoepfe: ['Artikel ansehen', 'Fahrzeugaufbereitung Leipzig'],
  stichworte: ['Autoaufbereitung', 'Fahrzeugpflege', 'Werterhalt', 'Leasingrückgabe', 'Smart Repair'],
  themenKicker: 'Themenbereiche',
  themenTitel: 'Wissen nach Pflege, Werterhalt und kleinen Schäden sortiert.',
  themenText: 'Starten Sie mit Grundlagen oder springen Sie direkt zu Innenraum, Lack, Leasingrückgabe und Dellenentfernung.',
  artikelKicker: 'Erste Ratgeber',
  artikelTitel: 'Sieben Artikel für bessere Entscheidungen rund ums Fahrzeug.',
  artikelText: 'Die Texte sind bewusst fachlich gehalten: klare Antworten, realistische Grenzen und konkrete Hinweise für Vorbereitung, Pflege und Reparatur.',
  verweise: [
    { titel: 'Professionelle Umsetzung in Leipzig', text: 'Wenn aus Wissen ein konkreter Bedarf wird, hilft die Seite zur Fahrzeugaufbereitung Leipzig mit Leistungen, Ablauf und Anfrage.', link: 'Fahrzeugaufbereitung Leipzig ansehen', ziel: '/fahrzeugaufbereitung-leipzig', bild: 'waesche' },
    { titel: 'Termin oder Einschätzung anfragen', text: 'Für Innenraum, Lack, Leasingrückgabe oder kleine Schäden können Sie uns direkt mit Fahrzeugdaten kontaktieren.', link: 'Kontaktformular öffnen', ziel: '/kontakt#contact-termin' },
    { titel: 'Unfall oder größerer Schaden?', text: 'Bei Unfallschäden geht es um Schadenaufnahme, Kalkulation, Karosserie, Lack und Abstimmung mit Beteiligten.', link: 'Unfallinstandsetzung Leipzig', ziel: '/unfallinstandsetzung-leipzig', bild: 'schweissen' },
  ],
  faqTitel: 'Häufige Fragen zum Wissensbereich.',
  faq: [
    { question: 'Wofür ist der Wissensbereich gedacht?', answer: 'Der Wissensbereich erklärt Autoaufbereitung, Fahrzeugpflege, Werterhalt, Leasingrückgabe und Smart Repair fachlich und verständlich.' },
    { question: 'Ersetzt der Ratgeber eine Fahrzeugprüfung?', answer: 'Nein. Die Artikel geben Orientierung. Für konkrete Empfehlungen sollte der Fahrzeugzustand fachlich geprüft werden.' },
    { question: 'Setzen Sie die beschriebenen Leistungen in Leipzig um?', answer: 'Ja. Wir unterstützen Sie bei Fahrzeugaufbereitung, Lackpflege, Leasingrückgabe-Vorbereitung und ausgewählten Smart-Repair-Themen.' },
  ],
};

// Steht auf allen sieben Artikelseiten gleich.
export const ARTIKELRAHMEN = {
  knoepfe: ['Termin in Leipzig anfragen', 'Fahrzeugaufbereitung Leipzig'],
  rufKicker: 'CarCare Center Leipzig',
  rufTitel: 'Beratung und professionelle Umsetzung vor Ort.',
  rufText: 'Wenn Sie eine fachliche Einschätzung für Ihr Fahrzeug wünschen, unterstützen wir Sie bei Autoaufbereitung, Lackpflege, Leasingrückgabe-Vorbereitung und Smart Repair.',
  rufKnoepfe: ['Anfrage senden', '0341 - 261 77 90'],
  faqTitel: 'Häufige Fragen zu diesem Thema.',
  faqText: 'Kurz und fachlich eingeordnet, damit Sie Aufwand, Nutzen und Grenzen besser einschätzen können.',
};

// Kontaktblock am Ende fast jeder Seite der Website, auch der Übersicht „Wissen“.
export const KONTAKTBLOCK = {
  kicker: 'Kontaktabschluss',
  titel: 'Schnell zur richtigen Anfrage.',
  text: 'Schaden melden, Aufbereitungstermin anfragen oder Geschäftskundenkontakt starten. Wir melden uns persönlich zurück.',
  knoepfe: ['Schaden melden', 'Termin anfragen', 'Geschäftskunden'],
  rufTitel: 'Telefonische Soforthilfe',
  ruf: '0341 - 261 77 90',
  rufText: 'Für akute Schadenfälle ist der direkte Anruf oft der schnellste Weg.',
};
