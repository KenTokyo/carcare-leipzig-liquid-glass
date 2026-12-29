import { FAQItem } from '../types';
// Backlog 4.7: Aufpreissatz aus EINER Quelle — Fussnote, FAQ und Schema lesen denselben Text.
import { AUFPREIS_SATZ, paketPreis, zusatzPreis } from './detailing';
import { GUTSCHEIN_BETRAG_MAX, GUTSCHEIN_BETRAG_MIN, euro } from './gutscheinAngebot';
// Backlog 6.7: Buchungsregeln der Zusatzleistungen im FAQ-Text, abgeleitet statt abgeschrieben.
import { regelSaetze, zusatzFaqAntwort } from './zusatzregeln';

/**
 * EINZIGE QUELLE aller FAQ-Inhalte, geschluesselt nach Route.
 *
 * Sichtbarer Block und JSON-LD lesen beide hier — `PageFAQ route="…"` rendert
 * daraus, `seo/pageSchemas.ts` leitet `faqSchema` daraus ab. Damit kann der
 * ausgezeichnete Text vom sichtbaren nicht mehr abweichen.
 *
 * Vorgeschichte: Bis 2026-09-01 lagen die Inhalte doppelt — je einmal in der
 * Seitenkomponente und einmal in `seo/pageSchemas.ts`. Von 68 Eintraegen waren
 * bereits zwei auseinandergelaufen (Startseite: fehlende Anfuehrungszeichen in
 * der Antwort `aufbereitung`; `ersatzwagen` sichtbar, aber nicht ausgezeichnet),
 * und drei Eintraege des Wissensbereichs existierten ueberhaupt nur im Markup.
 * Details: docs/faq-single-source/tasks/2026-09-01-faq-single-source-tasks.md
 *
 * REGEL: Eine Route gehoert nur dann hierher, wenn ihre Seite den Block auch
 * rendert. `scripts/check-faq.mjs` bricht den Build ab, wenn das nicht stimmt.
 * Artikel-FAQs liegen bewusst NICHT hier, sondern bei ihrem Artikel in
 * `data/knowledgeArticles.ts` — dort gilt dieselbe Ein-Quellen-Regel.
 */
export const faqsByRoute: Record<string, FAQItem[]> = {
  // Startseite
  '/': [
    { id: 'unfall', question: 'Kann ich beim CarCare Center einen Unfallschaden in Leipzig melden?', answer: 'Ja. Sie können Ihren Unfallschaden online über unsere Schadenseite auf reparatur.info oder telefonisch melden. Wir unterstützen Sie bei Schadenaufnahme, Kalkulation und Reparatur.' },
    { id: 'versicherung', question: 'Unterstützen Sie mich bei der Abstimmung mit Versicherung oder Gutachter?', answer: 'Ja. Auf Wunsch begleiten wir die Abstimmung mit Gutachtern und Versicherern und halten Sie während der Reparatur persönlich auf dem Laufenden.' },
    { id: 'aufbereitung', question: 'Kann ich einen Termin für Fahrzeugaufbereitung online anfragen?', answer: 'Ja. Über das Formular „Termin anfragen“ können Sie Fahrzeug, Wunschleistung und bevorzugten Termin übermitteln.' },
    { id: 'business', question: 'Arbeitet das CarCare Center auch für Autohäuser, Fuhrparks und Agenturen?', answer: 'Ja. Geschäftskunden erhalten strukturierte Abläufe, feste Ansprechpartner und planbare Fahrzeugdienstleistungen.' },
    { id: 'ersatzwagen', question: 'Bekomme ich während der Reparatur einen Ersatzwagen?', answer: 'Ja, nach Verfügbarkeit stellen wir Ihnen einen Ersatzwagen für die Dauer der Reparatur. Sprechen Sie uns bei der Schadenmeldung darauf an.' },
  ],

  // Leistungsuebersicht
  '/leistungen': [
    { id: 'umfang', question: 'Welche Leistungen bietet das CarCare Center in Leipzig an?', answer: 'Wir bündeln Fahrzeugaufbereitung, Leasingrückgabe-Vorbereitung, Unfallinstandsetzung, Neu- und Reparaturlackierung, Smart Repair, Dellenentfernung, Hagelschadenreparatur, Felgenreparatur, Autoglas mit Scheibenfolierung sowie Fuhrpark- und Geschäftskundenservice, alles an einem Standort in Leipzig.' },
    { id: 'einhaus', question: 'Bekomme ich Reparatur und Lackierung aus einer Hand?', answer: 'Ja. Karosseriearbeiten, Lackierung, Smart Repair, Felgen und Aufbereitung finden auf über 3.500 m² im eigenen Haus statt. Ihr Fahrzeug wird für die einzelnen Schritte nicht an Fremdbetriebe weitergereicht.' },
    { id: 'beratung', question: 'Welche Leistung ist für mein Fahrzeug sinnvoll?', answer: 'Das hängt von Fahrzeugzustand, Schadenbild und Ziel ab. Bei kleineren Lackschäden prüfen wir zuerst Smart Repair, weil es günstiger und schneller ist als eine Komplettlackierung. Wir beraten vor Ort oder telefonisch und empfehlen den passenden Ablauf.' },
    { id: 'versicherung', question: 'Übernimmt das CarCare Center die Abwicklung mit der Versicherung?', answer: 'Ja. Auf Wunsch übernehmen wir die Abstimmung mit Versicherern, Agenturen und Gutachtern, von der Schadenaufnahme über die Kalkulation bis zur Freigabe.' },
    { id: 'business', question: 'Sind die Leistungen auch für Geschäftskunden verfügbar?', answer: 'Ja. Autohäuser, Fuhrparks, Versicherungen und Versicherungsagenturen erhalten strukturierte Abläufe und feste Ansprechpartner.' },
  ],

  // Unfallinstandsetzung
  '/unfallinstandsetzung-leipzig': [
    { id: 'melden', question: 'Wie melde ich einen Unfallschaden beim CarCare Center Leipzig?', answer: 'Sie können den Schaden telefonisch unter 0341 - 261 77 90 oder online über unsere Schadenseite auf reparatur.info melden. Dort laden Sie Schadendaten und Fotos hoch oder vereinbaren direkt einen Besichtigungstermin. Hilfreich sind Fahrzeugdaten, Schadenart, Fotos des Schadens und Informationen zur Versicherung.' },
    { id: 'versicherung', question: 'Übernimmt das CarCare Center die Abstimmung mit der Versicherung?', answer: 'Ja. Auf Wunsch übernehmen wir die Kommunikation mit Ihrer Versicherung sowie den Schriftverkehr rund um den Schadenfall und stimmen uns bei Bedarf mit dem Gutachter ab.' },
    { id: 'welche', question: 'Welche Reparaturmethode kommt bei meinem Schaden infrage?', answer: 'Das hängt vom Schadenbild ab. Ist der Lack intakt und die Delle zugänglich, entfernen wir sie lackfrei. Bei kleineren Lackschäden greift Spot-Repair, bei dem nur der betroffene Bereich bearbeitet wird. Erst wenn beides nicht ausreicht, folgt die Komplettlackierung des Bauteils.' },
    { id: 'wertminderung', question: 'Entsteht durch die Reparatur eine Wertminderung?', answer: 'Bei der lackfreien Dellenentfernung in der Regel nicht: Der Originallack bleibt erhalten, und die reparierte Stelle ist danach nicht zu sehen. Bei Lackarbeiten ist unser Ziel die unsichtbare Reparatur ohne erkennbare Farbton- oder Effektunterschiede zur Originallackierung.' },
    { id: 'anzahlung', question: 'Muss ich bei einem Hagelschaden in Vorleistung gehen?', answer: 'Nein. Eine Anzahlung ist nicht nötig, wir rechnen direkt mit der Versicherung ab. Die Kalkulation erfolgt über das von Versicherern und Gutachtern anerkannte System Audatex.' },
    { id: 'ersatzmobilitaet', question: 'Bekomme ich bei einem Unfallschaden einen Ersatzwagen?', answer: 'Nach Verfügbarkeit stellen wir einen Ersatzwagen bereit, damit Sie während der Reparatur mobil bleiben. Sprechen Sie uns bei der Schadenmeldung darauf an, damit wir ihn einplanen können.' },
    { id: 'marken', question: 'Repariert das CarCare Center auch mein Fahrzeugfabrikat?', answer: 'Ja. Wir sind ein markenunabhängiger Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk und bearbeiten alle Marken, vom Kleinwagen bis zum Premiumfahrzeug.' },
  ],

  // Fahrzeugaufbereitung
  '/fahrzeugaufbereitung-leipzig': [
    { id: 'dauer', question: 'Wie lange dauert eine Fahrzeugaufbereitung?', answer: 'Das hängt von Leistung, Zustand und Umfang ab. Eine reine Außenpflege ist deutlich schneller erledigt als die kombinierte Premiumpflege mit Motorreinigung und Versiegelung. Wir stimmen den Ablauf nach der Anfrage persönlich ab und nennen Ihnen dabei den Zeitrahmen für Ihr Fahrzeug.' },
    { id: 'preise', question: 'Was kostet eine Autoaufbereitung beim CarCare Center Leipzig?', answer: `Die Brillant Außenpflege kostet ab 169 €, die Intensiv Innenraumreinigung ab 199 € und die Premiumpflege als Kombination beider Pakete ab 299 €. ${AUFPREIS_SATZ} Die Premiumpflege „exklusiv“ mit Swissvax-Wachsen hat keinen Festpreis, den Preis stimmen wir persönlich mit Ihnen ab. Die Lackaufbereitung geht mit speziellen und abrasiven Polituren in die Tiefe des Lackes, wir berechnen sie nach Aufwand. Alle Preise verstehen sich inklusive gesetzlicher Mehrwertsteuer.` },
    // Backlog 6.24 (Mail Andre 2026-09-28): Premiumpflege-Satz in Andres Fassung, in „Sie“ umformuliert.
    { id: 'paketwahl', question: 'Welches Pflegepaket ist das richtige für mich?', answer: 'Geht es um Sauberkeit und Glanz von außen, reicht die Brillant Außenpflege. Steht der Innenraum mit Polstern, Leder oder Gerüchen im Vordergrund, ist die Intensiv Innenraumreinigung passend. Wünschen Sie beides, oder stehen Verkauf oder Leasingrückgabe an, wählen Sie die Premiumpflege.' },
    // Backlog 6.7 (Andres Regeln, 2026-10-02): Antwort aus data/zusatzregeln.ts — ändert sich eine Regel, ändert sie sich mit.
    { id: 'zusatz', question: 'Kann ich Zusatzleistungen auch einzeln buchen?', answer: zusatzFaqAntwort() },
    { id: 'unterschied', question: 'Was ist der Unterschied zwischen Autowäsche und Aufbereitung?', answer: 'Eine Wäsche reinigt die Oberfläche. Die Aufbereitung geht darüber hinaus: Sie entfernt Anhaftungen, die die Wäsche stehen lässt, arbeitet den Lack durch Politur auf, versiegelt ihn anschließend und behandelt den Innenraum materialgerecht bis in die Details.' },
    { id: 'leasing', question: 'Hilft das CarCare Center bei der Leasingrückgabe?', answer: 'Ja. Wir begutachten das Fahrzeug vor der Rückgabe, setzen Gebrauchsspuren wie Dellen, Lackschäden oder Felgenschäden fachgerecht instand und bereiten es auf. Das reduziert vermeidbare Nachbelastungen durch den Rückgabegutachter.' },
    { id: 'tierhaare', question: 'Werden auch stark verschmutzte Fahrzeuge angenommen?', answer: 'Ja, allerdings mit gesonderter Absprache. Fahrzeuge mit extremen Verschmutzungen, zum Beispiel Tierhaaren, bedürfen eines höheren Aufwands und werden deshalb vorab individuell besprochen.' },
    { id: 'geruch', question: 'Was hilft gegen hartnäckige Gerüche im Innenraum?', answer: 'Für belastete Innenraumluft bieten wir zwei Verfahren an: die Ozonbehandlung für 45 € mit rund 30 Minuten Einwirkzeit sowie die Heißvernebelung mit dem KC-Refresher für 59 €, die länger anhaltend gegen Bakterien, behüllte Viren und Schimmelpilze wirkt.' },
    { id: 'business', question: 'Ist Autoaufbereitung auch für Autohäuser und Fuhrparks möglich?', answer: 'Ja. Wir arbeiten für Privatkunden, Autohäuser, Fuhrparks und Geschäftskunden mit hohen Qualitätsstandards. Für wiederkehrende Aufbereitung gibt es feste Ansprechpartner und planbare Abläufe.' },
  ],

  // Smart Repair
  '/smart-repair-leipzig': [
    { id: 'was', question: 'Was ist Smart Repair bzw. Spot-Repair?', answer: 'Spot-Repair ist die möglichst perfekte Lackinstandsetzung mit geringem Aufwand und unsere bevorzugte Reparaturmethode bei kleineren Schäden. Statt das ganze Bauteil zu lackieren, wird gezielt nur der betroffene Bereich bearbeitet.' },
    { id: 'unsichtbar', question: 'Sieht man die reparierte Stelle?', answer: 'Unser Ziel ist die unsichtbare Reparatur Ihres Fahrzeuges. Weder Farbton- noch Effektunterschiede zur Originallackierung sollen für das menschliche Auge erkennbar sein.' },
    { id: 'grenzen', question: 'Wann reicht Smart Repair nicht aus?', answer: 'Nicht immer kann Spot-Repair angewendet werden. Bei größeren Schäden bleibt die Komplettlackierung des Bauteils, die unter modernen Bedingungen mit bestmöglichem Ergebnis ausgeführt wird.' },
  ],

  // Neu- und Reparaturlackierung
  '/autolackierung-leipzig': [
    { id: 'unsichtbar', question: 'Sieht man die Lackreparatur später?', answer: 'Unser Ziel ist die unsichtbare Reparatur Ihres Fahrzeuges. Zu einer fachgerechten Lackierung gehört, dass weder Farbton- noch Effektunterschiede zur Originallackierung für das menschliche Auge zu erkennen sind.' },
    { id: 'spot', question: 'Was ist Spot-Repair?', answer: 'Spot-Repair ist die möglichst perfekte Lackinstandsetzung mit geringem Aufwand. Sie ist unsere bevorzugte Reparaturmethode, weil nur der betroffene Bereich bearbeitet wird.' },
    { id: 'komplett', question: 'Wann ist eine Komplettlackierung nötig?', answer: 'Nicht immer kann Spot-Repair angewendet werden. Dann bleibt die Komplettlackierung des Bauteils, die unter modernen Bedingungen mit bestmöglichem Ergebnis ausgeführt wird.' },
    // Backlog 6.25 (Mail Andre 2026-09-28): „Einheitliche Angabe — Preis nach Aufwand“ im Bereich Neu- und Reparaturlackierung.
    { id: 'preis', question: 'Was kostet eine Lackierung?', answer: 'Neu- und Reparaturlackierungen berechnen wir nach Aufwand, weil er vom Schadenbild abhängt. Den Preis nennen wir Ihnen nach der Besichtigung im Kostenvoranschlag. Im Versicherungsfall stimmen wir uns auf Wunsch mit Versicherung und Gutachter ab.' },
  ],

  // Dellenentfernung
  '/dellenentfernung-leipzig': [
    { id: 'wann', question: 'Bei welchen Schäden funktioniert die lackfreie Dellenentfernung?', answer: 'Die lackierfreie Reparaturmethode gilt heute als Standard bei Parkplatzdellen oder Hagelschäden. Voraussetzung ist, dass der Lack keine Beschädigungen aufweist.' },
    { id: 'wie', question: 'Wie funktioniert die Methode?', answer: 'Durch eigens entwickelte Druck- bzw. Ziehtechniken wird das Fahrzeugteil mit speziellen Werkzeugen so lange bearbeitet, bis der Originalzustand wiederhergestellt ist.' },
    { id: 'wert', question: 'Bleibt der Wert des Fahrzeugs erhalten?', answer: 'In der Regel ja. Die Methode ist schonend für den Lack, der Originallack bleibt erhalten, und die reparierte Stelle ist danach nicht zu sehen.' },
    { id: 'versicherung', question: 'Erkennen Versicherungen die Methode an?', answer: 'Ja, die lackfreie Dellenentfernung ist bei Versicherungen und Gutachtern anerkannt.' },
  ],

  // Hagelschadenreparatur
  '/hagelschadenreparatur-leipzig': [
    { id: 'anzahlung', question: 'Muss ich eine Anzahlung leisten?', answer: 'Nein. Eine Anzahlung ist nicht nötig, wir rechnen direkt mit der Versicherung ab.' },
    { id: 'abwicklung', question: 'Übernehmen Sie die Abstimmung mit Versicherung und Gutachter?', answer: 'Ja. Auf Wunsch sprechen wir mit Ihrem Gutachter bzw. Ihrer Versicherung und wickeln den gesamten Schadenfall für Sie ab.' },
    { id: 'audatex', question: 'Wie wird der Hagelschaden kalkuliert?', answer: 'Die Kalkulation erfolgt mit dem von Versicherern und Gutachtern anerkannten System Audatex.' },
    { id: 'zustand', question: 'Wird das Fahrzeug wieder wie vorher?', answer: 'Ja, in aller Regel. Bei intaktem Lack entfernen wir die Hageldellen lackfrei.' },
  ],

  // Felgenreparatur
  '/felgenreparatur-leipzig': [
    { id: 'welche', question: 'Welche Felgenschäden dürfen repariert werden?', answer: 'Behoben werden dürfen Bordstein- und Korrosionsschäden bis zu 1 mm Tiefe im Grundmetall der Felge. Eingriffe in das Materialgefüge wie Schweißarbeiten und Rückverformungen sind nicht zulässig.' },
    { id: 'sicher', question: 'Ist die Reparatur TÜV-konform und sicher?', answer: 'Wir arbeiten mit einem TÜV-zertifizierten Reparaturverfahren für Alufelgen als zertifizierter Wheel-Doctor-Fachbetrieb und kennen alle gesetzlichen Vorgaben und strengen TÜV-Richtlinien. Nicht in jedem Fall ist eine Felgenreparatur erlaubt.' },
    { id: 'poliert', question: 'Reparieren Sie auch polierte bzw. glanzgedrehte Felgen?', answer: 'Ja. Auch glanzgedrehte, im Volksmund polierte Alufelgen können wir wieder optisch wie neu erscheinen lassen.' },
    { id: 'anteil', question: 'Wie viele Felgenschäden lassen sich beheben?', answer: 'Mit unserem Verfahren können bis zu 90 % der Bordstein- und Korrosionsschäden kostengünstig behoben werden, statt teure neue Originalfelgen anzuschaffen.' },
  ],

  // Fuhrparkservice
  '/fuhrparkservice-leipzig': [
    { id: 'umfang', question: 'Welche Arbeiten übernimmt der Fuhrparkservice?', answer: 'Von der regelmäßigen Pflege bis zur Aufarbeitung vor Rückgabe oder Verkauf übernehmen wir sämtliche anfallenden Arbeiten rund um Ihre Fahrzeuge.' },
    { id: 'schaden', question: 'Was passiert im Schadenfall?', answer: 'Im Schadenfall halten wir Sie mobil und leiten die notwendigen Schritte ein, damit Ihr Betrieb weiterläuft.' },
    { id: 'partner', question: 'Arbeitet das CarCare Center mit Partnern aus der Branche zusammen?', answer: 'Ja. Sie profitieren von unseren langjährigen Kooperationspartnern aus der Automobilbranche.' },
  ],

  // Autoglas und Scheibenfolien
  '/autoglas-leipzig': [
    { id: 'garantie', question: 'Gibt es eine Garantie auf die Autoglas-Reparatur?', answer: 'Ja. Als WINTEC-Partner geben wir 30 Jahre Garantie auf die Autoglas-Reparatur und die Dichtigkeit ausgetauschter Scheiben.' },
    { id: 'leistungen', question: 'Welche Autoglas-Leistungen bietet das CarCare Center?', answer: 'Neuverglasung für Pkw, Lkw und Bus, Steinschlagreparaturen sowie Folienbeschichtungen aller Art, von der Scheibenfolierung bis zu Schutzfolien für den Lack.' },
    { id: 'ersatz', question: 'Bekomme ich während der Arbeiten einen Ersatzwagen?', answer: 'Ja. Während der Arbeiten stellen wir Ihnen einen Ersatzwagen gratis zur Verfügung.' },
    { id: 'steinschlag', question: 'Kann ein Steinschlag repariert werden oder muss die Scheibe getauscht werden?', answer: 'Je nach Größe und Lage lässt sich ein Steinschlag reparieren, bevor sich Risse ausbreiten. Ist das nicht möglich, tauschen wir die Scheibe fachgerecht aus.' },
  ],

  // Privatkunden
  '/privatkunden': [
    { id: 'vorteil', question: 'Was habe ich als Privatkunde vom CarCare Center gegenüber einer Vertragswerkstatt?', answer: 'Sie bekommen Karosserie, Lack, Smart Repair, Felgen, Glas und Aufbereitung an einem Standort statt bei mehreren Betrieben, mit einem festen Ansprechpartner. Wir sind markenunabhängig, arbeiten als Glasurit-Lackpartner farbtongenau und empfehlen grundsätzlich die kleinere Reparaturlösung, wo sie fachlich ausreicht.' },
    { id: 'kosten', question: 'Was kostet die Aufbereitung meines Autos?', answer: `Die Brillant Außenpflege kostet ab 169 €, die Intensiv Innenraumreinigung ab 199 € und die Premiumpflege als Kombination beider ab 299 €. ${AUFPREIS_SATZ} Die Premiumpflege „exklusiv“ hat keinen Festpreis, den Preis stimmen wir persönlich mit Ihnen ab. Alle Preise inklusive gesetzlicher Mehrwertsteuer. Für Reparaturen erhalten Sie einen individuellen Kostenvoranschlag, weil der Aufwand vom Schadenbild abhängt.` },
    { id: 'termin', question: 'Brauche ich als Privatkunde einen Termin?', answer: 'Für Aufbereitung und planbare Reparaturen ist ein Termin sinnvoll, damit Ihr Fahrzeug ohne Wartezeit bearbeitet wird. Bei einem frischen Unfallschaden melden Sie sich direkt telefonisch unter 0341 - 261 77 90. Wir besprechen dann das weitere Vorgehen.' },
    { id: 'marken', question: 'Arbeitet das CarCare Center an allen Fahrzeugmarken?', answer: 'Ja. Als markenunabhängiger Meisterbetrieb bearbeiten wir alle Marken, vom Kleinwagen bis zum Premiumfahrzeug.' },
    { id: 'versicherung', question: 'Muss ich den Schaden selbst mit der Versicherung klären?', answer: 'Nein. Auf Wunsch übernehmen wir die komplette Abwicklung: Kostenvoranschlag, Abstimmung mit Versicherern und Gutachtern sowie die Kommunikation während der Reparatur. Bei einem Hagelschaden rechnen wir direkt mit der Versicherung ab, eine Anzahlung ist nicht nötig.' },
    { id: 'klein', question: 'Lohnt sich eine Reparatur auch bei kleinen Schäden?', answer: 'Häufig ja. Bei kleineren Lackschäden ist Spot-Repair unsere bevorzugte Methode, weil nur der betroffene Bereich bearbeitet wird. Bei Dellen mit intaktem Lack entfällt das Lackieren sogar ganz. Beides ist deutlich weniger aufwendig als eine Komplettlackierung.' },
    { id: 'leasing', question: 'Kann das CarCare Center mein Auto auf die Leasingrückgabe vorbereiten?', answer: 'Ja. Wir begutachten das Fahrzeug vor der Rückgabe und setzen Gebrauchsspuren fachgerecht instand, um vermeidbare Nachbelastungen durch den Rückgabegutachter zu reduzieren.' },
    { id: 'mobil', question: 'Bleibe ich während der Reparatur mobil?', answer: 'Nach Verfügbarkeit stellen wir Ihnen einen Ersatzwagen bereit. Sprechen Sie uns bei der Terminvereinbarung darauf an, damit wir ihn einplanen können.' },
  ],

  // Geschaeftskunden
  '/geschaeftskunden': [
    { id: 'rahmen', question: 'Sind feste Abläufe für Geschäftskunden möglich?', answer: 'Ja. Wir strukturieren wiederkehrende Prozesse für Autohäuser, Fuhrparks, Versicherungen und Agenturen, mit festem Ansprechpartner, vereinbarter Frequenz und definierten Kommunikationswegen.' },
    { id: 'digital', question: 'Wie läuft die Abwicklung digital ab?', answer: 'Über unser eigenes Programm Data Motive. Auftragsannahme, Dokumentation und Rückmeldung laufen darüber, sodass zwischen den Schritten kein Medienbruch entsteht. Die Schadenkalkulation erfolgt zusätzlich über das von Versicherern und Gutachtern anerkannte System Audatex.' },
    { id: 'schadensteuerung', question: 'Arbeitet das CarCare Center mit Versicherungen und Schadensteuerern zusammen?', answer: 'Ja. Versicherer und Schadensteuerer, etwa riparo, gehören zu unseren Geschäftskunden. Wir übernehmen Schadenaufnahme, Kalkulation über das anerkannte System Audatex und die Instandsetzung aus einer Hand, inklusive Schriftverkehr und Abstimmung mit dem Gutachter.' },
    { id: 'partner', question: 'Für welche Unternehmen arbeitet das CarCare Center bereits?', answer: 'Zu den Betrieben, für die wir arbeiten, zählen unter anderem Volkswagen Automobile Leipzig, das Audi Zentrum Leipzig, das Porsche Zentrum Leipzig, das Porsche Werk Leipzig und das Autohaus Otto Grimm. Im Schadenbereich wickeln wir Fälle mit über 30 Versicherern ab, darunter HUK-Coburg, Gothaer, VHV, Generali, R+V und Signal Iduna.' },
    { id: 'flotte', question: 'Können mehrere Fahrzeuge gleichzeitig bearbeitet werden?', answer: 'Ja. Auf über 3.500 m² mit über 50 Mitarbeitern lassen sich auch mehrere Fahrzeuge parallel bearbeiten, etwa bei Hagelereignissen oder wiederkehrender Flottenpflege. Umfang und Zeitfenster werden vorab abgestimmt.' },
    { id: 'einhaus', question: 'Werden Arbeiten an Fremdbetriebe weitergegeben?', answer: 'Nein. Karosserie, Lackierung, Smart Repair, Felgeninstandsetzung, Autoglas und Aufbereitung finden im eigenen Haus statt. Das spart eine Schnittstelle und hält die Verantwortung an einer Stelle.' },
    { id: 'premium', question: 'Hat das CarCare Center Erfahrung mit Premiumfahrzeugen?', answer: 'Ja. Wir arbeiten unter anderem für das Porsche Zentrum und das Porsche Werk Leipzig. Als Glasurit-Lackpartner lackieren wir farbtongenau und gehen sorgfältig mit hochwertigen Fahrzeugen und sensiblen Oberflächen um.' },
    // id bis 2026-09-16 'digital' — doppelt mit dem Eintrag oben. `PageFAQ` nutzt die id als
    // React-`key`: zwei gleiche keys (React warnt, und beim Neurendern kann es die Eintraege
    // verwechseln). Ein Akkordeon (`FAQSection`, oeffnet nach id) haette beide zugleich geoeffnet.
    { id: 'schadenuebermittlung', question: 'Kann ich Schäden digital übermitteln?', answer: 'Ja. Schäden lassen sich über unsere Schadenseite auf reparatur.info digital übermitteln, mit Schadendaten und Fotos. Daneben erreichen Sie uns telefonisch und per E-Mail. Die weitere Abwicklung läuft über unser Programm Data Motive.' },
  ],

  // Karriere
  '/karriere': [
    { id: 'initiativ', question: 'Kann ich mich initiativ bewerben?', answer: 'Ja. Initiativbewerbungen sind willkommen, besonders für Aufbereitung, Lackierung, Karosserie und Service.' },
    // Antwort nennt die derzeit AUSGESCHRIEBENEN Stellen. Der Serviceberater gehoert zum
    // Betrieb, ist aber nicht ausgeschrieben (data/jobs.ts) — deshalb steht er hier nicht.
    { id: 'bereiche', question: 'Welche Stellen sind aktuell ausgeschrieben?', answer: 'Aktuell suchen wir Fahrzeuglackierer sowie Karosserie- und Fahrzeugbaumechaniker (jeweils m/w/d). Ausbildungsplätze bieten wir zum Fahrzeuglackierer, zum Karosserie- und Fahrzeugbaumechaniker und zum Bürokaufmann an (jeweils m/w/d). Die Stellen als Kfz-Aufbereiter und Serviceberater besetzen wir zurzeit nicht neu, eine Initiativbewerbung ist trotzdem willkommen.' },
    { id: 'kontakt', question: 'Wie starte ich die Bewerbung?', answer: 'Am einfachsten über das Bewerbungsformular auf dieser Seite, per E-Mail an bewerbung@carcare-center.de oder telefonisch unter 0341 - 261 77 90. Wir melden uns anschließend persönlich.' },
  ],

  // Wissensbereich
  '/wissen': [
    { id: 'ziel', question: 'Wofür ist der Wissensbereich gedacht?', answer: 'Er erklärt verständlich, wann sich eine Autoaufbereitung lohnt, wie Dellen und Lackschäden repariert werden, wovon der Preis abhängt und was vor einer Leasingrückgabe wichtig ist. Dazu gibt es ein Verzeichnis der Fachwörter aus Karosserie, Lack und Aufbereitung.' },
    { id: 'beratung', question: 'Ersetzt der Ratgeber eine Fahrzeugprüfung?', answer: 'Nein. Die Artikel geben Orientierung. Für konkrete Empfehlungen sollte der Fahrzeugzustand fachlich geprüft werden.' },
    { id: 'kosten', question: 'Was kostet eine Aufbereitung oder eine Reparatur?', answer: `Für die Aufbereitung gibt es Pakete mit festem Einstiegspreis: Brillant Außenpflege ${paketPreis('p1')}, Intensiv Innenraumreinigung ${paketPreis('p2')}, Premiumpflege innen und außen ${paketPreis('p3')}, jeweils inklusive gesetzlicher Mehrwertsteuer. Reparaturen haben keinen Listenpreis, weil der Aufwand vom Schadenbild abhängt. Sie erhalten dafür einen Kostenvoranschlag.` },
    { id: 'leipzig', question: 'Setzen Sie die beschriebenen Leistungen in Leipzig um?', answer: 'Ja. Wir übernehmen Fahrzeugaufbereitung, Lackaufbereitung, Dellenentfernung, Smart Repair, Karosserie- und Lackarbeiten sowie die Vorbereitung auf die Leasingrückgabe, alles unter einem Dach in Leipzig.' },
  ],

  // Leasingrueckgabe (nachgezogen 2026-09-02; kam mit 0b666d1 als eigene Kopie)
  '/leasingrueckgabe-leipzig': [
    { id: 'lohnt', question: 'Lohnt es sich, vor der Leasingrückgabe reparieren zu lassen?', answer: 'In der Regel ja, wenn erkennbare Schäden vorliegen. Der Leasinggeber rechnet festgestellte Schäden nach seinen eigenen Sätzen ab, die meist über den Kosten einer Reparatur im Fachbetrieb liegen. Bei reinen Gebrauchsspuren ohne Substanzschaden raten wir dagegen häufig ab. Wir sagen Ihnen bei der Begutachtung, was in Ihrem Fall sinnvoll ist.' },
    { id: 'wann', question: 'Wie früh vor der Rückgabe sollte ich mich melden?', answer: 'Planen Sie einige Wochen Vorlauf ein. Dann bleibt genug Zeit für Begutachtung, Kostenvoranschlag, Reparatur und Aufbereitung, ohne dass es zum Rückgabetermin knapp wird. Bei mehreren Fuhrparkfahrzeugen sollte der Vorlauf entsprechend größer sein.' },
    { id: 'was', question: 'Was bewertet der Rückgabegutachter?', answer: 'Bewertet werden unter anderem Lackschäden, Beschädigungen an Stoßfängern, Dellen, Felgenschäden, Steinschläge in der Scheibe und der Zustand des Innenraums. Normale Abnutzung bei vertragsgemäßer Nutzung ist in der Regel abgedeckt; wo genau die Grenze liegt, legt Ihr Leasingvertrag fest.' },
    { id: 'kosten', question: 'Was kostet die Vorbereitung auf die Leasingrückgabe?', answer: `Für die Reparaturen gibt es keinen Listenpreis, weil der Aufwand vom Schadenbild abhängt. Sie erhalten dafür einen Kostenvoranschlag. Für die Aufbereitung gelten feste Paketpreise: Intensiv Innenraumreinigung ab 199 €, Premiumpflege mit Innen- und Außenaufbereitung ab 299 €, jeweils inklusive gesetzlicher Mehrwertsteuer. ${AUFPREIS_SATZ}` },
    { id: 'wertminderung', question: 'Entsteht durch die Reparatur eine Wertminderung?', answer: 'Bei der lackfreien Dellenentfernung in der Regel nicht: Der Originallack bleibt erhalten, und die reparierte Stelle ist danach nicht zu sehen. Bei Lackarbeiten ist unser Ziel die unsichtbare Reparatur. Als Glasurit-Lackpartner arbeiten wir farbtongenau, sodass weder Farbton- noch Effektunterschiede für das Auge erkennbar sind.' },
    { id: 'fuhrpark', question: 'Bereitet das CarCare Center auch mehrere Fuhrparkfahrzeuge gleichzeitig vor?', answer: 'Ja. Auf über 3.500 m² mit über 50 Mitarbeitern lassen sich mehrere Rückläufer parallel bearbeiten. Sie erhalten einen festen Ansprechpartner und je Fahrzeug eine nachvollziehbare Aufstellung, sodass sich Reparaturkosten gegen die erwartete Nachbelastung abwägen lassen.' },
    { id: 'ersatz', question: 'Bekomme ich während der Arbeiten einen Ersatzwagen?', answer: 'Nach Verfügbarkeit stellen wir Ihnen einen Ersatzwagen bereit. Sprechen Sie uns bei der Terminvereinbarung darauf an, damit wir ihn einplanen können.' },
    { id: 'marken', question: 'Gilt das für alle Fahrzeugmarken?', answer: 'Ja. Wir sind ein markenunabhängiger Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk und bearbeiten alle Fabrikate, vom Kleinwagen bis zum Premiumfahrzeug.' },
  ],

  // Ueber uns (nachgezogen 2026-09-02; kam mit 0b666d1 als eigene Kopie)
  '/ueber-uns': [
    { id: 'wer', question: 'Wer steht hinter dem CarCare Center Leipzig?', answer: 'Betreiber ist die BS CarCare GmbH mit Sitz An den Tierkliniken 42, 04103 Leipzig. Wir bestehen seit 1998, sind Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk und beschäftigen über 50 Mitarbeiter auf über 3.500 m² Betriebsfläche.' },
    { id: 'groesse', question: 'Wie groß ist der Betrieb?', answer: 'Wir gehören mit über 3.500 m² Betriebsfläche und über 50 Mitarbeitern zu den größten Karosserie- und Lackierbetrieben in Leipzig und Umgebung. Die Größe erlaubt es uns, mehrere Fahrzeuge parallel zu bearbeiten und Karosserie, Lack, Smart Repair, Felgen, Glas und Aufbereitung vollständig im eigenen Haus abzudecken.' },
    { id: 'marken', question: 'Ist das CarCare Center an eine Fahrzeugmarke gebunden?', answer: 'Nein. Wir sind markenunabhängig und bearbeiten alle Fabrikate, vom Kleinwagen bis zum Premiumfahrzeug. Zu unseren Kunden zählen unter anderem Werksniederlassungen deutscher Premiumhersteller.' },
    { id: 'zertifikate', question: 'Welche Qualifikationen und Partnerschaften hat das CarCare Center?', answer: 'Wir sind Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk, Glasurit-Lackpartner, WINTEC-Partner für Autoglas nach ISO 9001 mit TÜV-Zertifizierung und arbeiten mit einem TÜV-zertifizierten Felgenreparaturverfahren. Schäden werden mit dem anerkannten System Audatex kalkuliert.' },
    { id: 'einzugsgebiet', question: 'Welches Gebiet betreut das CarCare Center?', answer: 'Schwerpunkt ist Leipzig mit dem Umland bis etwa 50 km, darunter Markkleeberg, Schkeuditz, Taucha, Markranstädt, Zwenkau, Borna, Grimma, Wurzen, Delitzsch, Eilenburg und Halle (Saale). Geschäftskunden wie Autohäuser und Fuhrparks betreuen wir auch darüber hinaus.' },
    { id: 'bewerbung', question: 'Sucht das CarCare Center neue Mitarbeiter?', answer: 'Ja. Offene Stellen und der Weg zur Initiativbewerbung stehen auf unserer Karriereseite. Wir beschäftigen Kfz-Aufbereiter, Fahrzeuglackierer, Karosserie- und Fahrzeugbaumechaniker sowie Serviceberater.' },
    { id: 'partner', question: 'Kann mein Autohaus oder meine Versicherung Partner werden?', answer: 'Ja. Wir arbeiten mit Autohäusern, Fuhrparks, Versicherungen und Versicherungsagenturen zusammen. Für die Zusammenarbeit gibt es feste Ansprechpartner, strukturierte Abläufe und die komplette Schadenabwicklung inklusive Audatex-Kalkulation.' },
  ],

  // Aussenaufbereitung (Backlog 1.8)
  '/aussenaufbereitung-leipzig': [
    // Backlog 6.24 (Mail Andre 2026-09-28): Vorreinigung „inkl. Entfernung von Ablagerungen“.
    // Andre, 2026-10-05 (Nachtrag 6.24): ohne Lackversiegelung, „intensive“ statt „schonende“ Handoberwaesche.
    { id: 'umfang', question: 'Was gehört zur Außenaufbereitung?', answer: `Intensive Vorreinigung inklusive Entfernung von Ablagerungen, Felgenreinigung, Insektenentfernung, intensive Handoberwäsche und Scheibenreinigung. Zusammen mit der Hochglanzpolitur kostet dieser Umfang als Brillant Außenpflege ab 169 € inklusive gesetzlicher Mehrwertsteuer. ${AUFPREIS_SATZ}` },
    // Backlog 6.24: Umfang der Lackaufbereitung in Andres Begriffen (Lacktiefenpolitur, Oberflaechenkratzer, Antihologramm).
    { id: 'unterschied', question: 'Worin unterscheiden sich Außenaufbereitung und Lackaufbereitung?', answer: 'Die Außenaufbereitung reinigt das Fahrzeug und bereitet den Lack vor. Die Lackaufbereitung geht mit speziellen und abrasiven Polituren in die Tiefe des Lackes: Lacktiefenpolitur, Entfernung von Oberflächenkratzern und Antihologramm-Bearbeitung, abgestimmt auf den Zustand Ihres Fahrzeuglackes. Nach Absprache erweitern wir sie mit Wachs-, Nano- oder Keramikversiegelung. Sie geht über die Politur der Brillant Außenpflege hinaus, wir berechnen sie nach Aufwand. Beides lässt sich einzeln oder kombiniert beauftragen.' },
    { id: 'politur', question: 'Was bringt eine Hochglanzpolitur?', answer: 'Die Politur glättet die Lackoberfläche und holt Glanz zurück, der durch Anhaftungen und matte Stellen verloren gegangen ist. Tiefe Kratzer bis ins Grundmetall lassen sich damit nicht beheben. Dort ist eine Lackreparatur nötig.' },
    { id: 'versiegelung', question: 'Wie lange hält eine Lackversiegelung?', answer: 'Das hängt von Nutzung, Pflege und Stellplatz ab. Die Versiegelung schützt den vorbereiteten Lack und erleichtert die Reinigung. Wir sagen Ihnen bei der Begutachtung, welcher Schutz für Ihr Fahrzeug sinnvoll ist.' },
    // Neu 2026-09-28: Preise aus Andres Mail, Kacheln auf dieser Seite (Exklusiv- und Zusatzleistungen).
    { id: 'keramik', question: 'Was kosten Keramik- und Nanoversiegelung?', answer: `Die Keramikversiegelung kostet ${zusatzPreis('keramik')}, die Nanoversiegelung ${zusatzPreis('nano')}, jeweils inklusive gesetzlicher Mehrwertsteuer. ${regelSaetze(['keramik', 'nano'], 'Beide')} Voraussetzung für die Keramikversiegelung ist ein gereinigter und polierter Lack. Wir empfehlen, die Keramikversiegelung jährlich auffrischen zu lassen.` },
    { id: 'wachs', question: 'Was hat es mit den Swissvax-Wachsen auf sich?', answer: 'Auf Wunsch arbeiten wir mit Wachsen von Swissvax (im deutschsprachigen Raum früher unter dem Namen Swizöl bekannt) mit einem Carnaubaanteil von 30 bis 60 %. Je höher der Anteil, desto höher der Glanzgrad. Diese Handarbeit gehört zur Premiumpflege „exklusiv“, deren Preis wir persönlich mit Ihnen abstimmen.' },
  ],

  // Gutschein (User, 2026-12-25). Gueltigkeit und Einloesen: Angaben des Kunden vom 2026-12-26. Widerruf fehlt mit Absicht (in Klaerung).
  '/gutschein-fahrzeugaufbereitung-leipzig': [
    { id: 'kosten', question: 'Was kostet ein Gutschein für die Fahrzeugaufbereitung?', answer: `Die Brillant Außenpflege kostet ${paketPreis('p1')}, die Intensiv Innenraumreinigung ${paketPreis('p2')} und die Premiumpflege ${paketPreis('p3')}, jeweils inklusive gesetzlicher Mehrwertsteuer. ${AUFPREIS_SATZ} Beim Wertgutschein bestimmen Sie den Betrag selbst, von ${euro(GUTSCHEIN_BETRAG_MIN)} bis ${euro(GUTSCHEIN_BETRAG_MAX)}.` },
    { id: 'bezahlen', question: 'Kann ich den Gutschein online bezahlen?', answer: 'Nein. Sie fragen den Gutschein online an und erhalten von uns eine Rechnung. Nach Zahlungseingang senden wir Ihnen den Gutschein per Post, der Versand ist kostenfrei.' },
    { id: 'versand', question: 'Kann der Gutschein direkt an die beschenkte Person gehen?', answer: 'Ja. Im Formular geben Sie dafür eine eigene Versandadresse an. Die Rechnung geht getrennt davon an Ihre Rechnungsadresse.' },
    { id: 'fahrzeug', question: 'Was wähle ich, wenn ich die Fahrzeuggröße nicht kenne?', answer: 'Wählen Sie im Formular „Noch offen“, dann klären wir die Größe vor der Rechnung mit Ihnen. Oder Sie nehmen einen Wertgutschein, der unabhängig vom Fahrzeug gilt.' },
    { id: 'menge', question: 'Kann ich mehrere Gutscheine auf einmal bestellen?', answer: 'Ja. Sie können Pakete mischen und je Paket bis zu zehn Gutscheine anfragen, zum Beispiel für Mitarbeiter oder Geschäftspartner. Für größere Mengen erreichen Sie uns unter 0341 - 261 77 90.' },
    { id: 'gueltigkeit', question: 'Wie lange ist der Gutschein gültig?', answer: 'Der Gutschein gilt zeitlich unbegrenzt. Hat sich der Preis eines Pakets bis zum Einlösen geändert, ist nur die Differenz zu zahlen.' },
    { id: 'einloesen', question: 'Wie wird der Gutschein eingelöst?', answer: 'Die beschenkte Person vereinbart mit uns einen Pflege- oder Reparaturtermin und nennt dabei die Gutscheinnummer. Das geht online über unser Terminformular, telefonisch unter 0341 - 261 77 90 oder vor Ort bei uns in Leipzig.' },
  ],

  // Innenaufbereitung (Backlog 1.9)
  '/innenaufbereitung-leipzig': [
    // Backlog 6.24 (Mail Andre 2026-09-28): „Reinigung aller Ablagen und Fächer, Dachhimmelreinigung“.
    { id: 'umfang', question: 'Was gehört zur Innenaufbereitung?', answer: `Intensive Reinigung des gesamten Innenraumes inklusive Cockpit, Oberflächen, aller Ablagen und Fächer sowie des Dachhimmels, Polstershampoonierung oder materialgerechte Lederpflege, Teppichreinigung, Scheibenreinigung innen und außen sowie auf Wunsch Geruchsentfernung. Als Intensiv Innenraumreinigung kostet dieser Umfang ab 199 € inklusive gesetzlicher Mehrwertsteuer. ${AUFPREIS_SATZ}` },
    { id: 'leder', question: 'Wird Leder anders behandelt als Stoffpolster?', answer: 'Ja. Stoffpolster werden shampooniert, Leder bekommt stattdessen eine materialgerechte Pflege. Welches Verfahren zum Einsatz kommt, richtet sich nach der Ausstattung Ihres Fahrzeugs.' },
    { id: 'geruch', question: 'Lassen sich Gerüche dauerhaft entfernen?', answer: 'Oft ja, wenn die Ursache mitbehandelt wird. Zur Innenaufbereitung kommen bei Bedarf Ozonbehandlung für 45 € oder Heißvernebelung mit dem KC-Refresher für 59 € dazu. Sitzt die Ursache in durchfeuchtetem Material, klären wir das vorab bei der Begutachtung.' },
    // Seit 2026-09-28 einzeln buchbar (Mail Andre, Backlog 5.20); Preis aus data/zusatzleistungen.ts.
    { id: 'motorreinigung', question: 'Ist die Motorreinigung enthalten?', answer: `Nicht in der Intensiv Innenraumreinigung. Sie buchen sie für ${zusatzPreis('motor')} dazu. In der Premiumpflege ab 299 €, die Innen- und Außenaufbereitung kombiniert, ist sie bereits enthalten.` },
    { id: 'tierhaare', question: 'Was gilt bei starker Verschmutzung oder Tierhaaren?', answer: 'Fahrzeuge mit extremen Verschmutzungen, etwa Tierhaaren, bedürfen einer gesonderten Absprache. Der Aufwand liegt dort über dem Paketumfang. Wir schätzen ihn vorab ein und stimmen ihn mit Ihnen ab.' },
  ],
};

/** Routen mit sichtbarem FAQ-Block. Basis fuer Schema-Ableitung und Build-Pruefung. */
export const faqRoutes = Object.keys(faqsByRoute);
