import React from 'react';
import ServiceLayout from '../components/ServiceLayout';
import Weiterlesen from '../components/Weiterlesen';
import Mitgliedssiegel from '../components/Mitgliedssiegel';
import { bvat } from '../data/mitgliedschaften';
import { SCHADEN_ZIEL } from '../data/schadenmeldung';

const leistungen = [
  { title: 'Kalkulation mit Audatex', description: 'Kalkulation des Schadens mit dem von Versicherern und Gutachtern anerkannten System Audatex.' },
  { title: 'Komplette Schadenabwicklung', description: 'Auf Wunsch sprechen wir mit Ihrem Gutachter bzw. Ihrer Versicherung und wickeln den gesamten Schadenfall für Sie ab.' },
  { title: 'Keine Anzahlung nötig', description: 'Wir rechnen direkt mit der Versicherung ab. Sie müssen nicht in Vorleistung gehen.' },
  { title: 'Lackfreie Instandsetzung', description: 'Hageldellen werden bei intaktem Lack lackfrei entfernt und in den Originalzustand versetzt.', href: '/dellenentfernung-leipzig' },
];

const usp = [
  { title: 'Komplette Versicherungsabwicklung', description: 'Unfall- und Versicherungsabwicklung inklusive Kostenvoranschlag und Ersatzwagen.' },
  { title: 'Glasurit-Lackpartner', description: 'Wo lackiert werden muss, arbeiten wir als Glasurit-Lackpartner farbtongenau.' },
  { title: 'Meisterbetrieb seit 1998', description: 'Erfahrung mit Schäden aller Art seit 1998. Karosserie und Lack aus einer Hand.' },
];

const HagelschadenreparaturPage: React.FC = () => (
  <ServiceLayout
    route="/hagelschadenreparatur-leipzig"
    meta={{
      title: 'Hagelschadenreparatur Leipzig | Audatex | CarCare Center',
      description:
        'Hagelschadenreparatur in Leipzig: zurück in den Originalzustand. Kalkulation mit Audatex, komplette Abwicklung mit Versicherung, ohne Anzahlung. BVAT-Mitglied.',
    }}
    hero={{
      eyebrow: 'Hagelschadenreparatur Leipzig',
      title: 'Hagelschadenreparatur in Leipzig.',
      description:
        'Ihr Fahrzeug ist in einen Hagelschauer geraten? Wir bringen es wieder in den Originalzustand, inklusive Kalkulation und Abwicklung mit Ihrer Versicherung.',
      primaryCta: { label: 'Hagelschaden melden', href: SCHADEN_ZIEL },
      secondaryCta: { label: 'Direkt anrufen', href: 'tel:+493412617790' },
      keywords: ['Hagelschadenreparatur Leipzig', 'Hagelschaden Auto Leipzig', 'Hageldellen entfernen Leipzig'],
    }}
    /*
      TODO 1.15 – Erklärtext ausstehend, Zulieferung André (Backlog R3)

      Zwei bis drei Absätze auf die Frage „Was ist Hagelschadenreparatur?“ — was das
      Verfahren ist, wann es infrage kommt, wo seine Grenzen liegen. Das ist
      fachliche Aussage über Machbarkeit, keine Textarbeit.

      Die Sektion steht in `ServiceLayout` und sitzt vor der Fachsektion; das Feld
      ist Pflicht, ein Vergessen wäre ein Typfehler. `null` heisst „Text steht noch
      aus“, nicht „wird nicht gebraucht“. BEWUSST KEIN PLATZHALTER: erfundener Text
      sieht im Review wie fertiger Text aus und geht so live — gleiche Regel wie
      beim Exklusivleistungs-Block (1.18).
    */
    erklaerung={null}
    leistung={{
      eyebrow: 'Unsere Leistungen für Sie',
      title: 'Von der Kalkulation bis zur Versicherungsabwicklung.',
      // Backlog 3.12 + 4.13 (2026-09-16): Mitgliedschaft mit OFFIZIELLEM Verbandsnamen und
      // Siegel. Der Name ist am Impressum des Verbands geprueft (`data/mitgliedschaften.ts`) —
      // bis dahin stand hier bewusst nur die Abkuerzung, weil die Langform nirgends belegt war.
      description: `Wir sind Mitglied im ${bvat.kurz}, dem ${bvat.name}, und arbeiten bei Hagelschäden nach dessen fachlichen Maßstäben.`,
      zusatz: <Mitgliedssiegel verband={bvat} />,
      items: leistungen,
    }}
    usp={{ title: 'Meisterbetrieb mit kompletter Versicherungsabwicklung.', items: usp }}
    faq={{ title: 'Häufige Fragen zur Hagelschadenreparatur.' }}
    cta={{
      title: 'Hagelschaden in Leipzig? Wir wickeln alles für Sie ab.',
      description:
        'Melden Sie den Schaden mit den wichtigsten Informationen. Wir kalkulieren mit Audatex und rechnen direkt mit Ihrer Versicherung ab.',
      primaryLabel: 'Hagelschaden jetzt melden',
      primaryHref: SCHADEN_ZIEL,
    }}
  >
    <Weiterlesen
      beschreibung="Ob sich Hageldellen ohne Lackieren entfernen lassen, hängt vor allem vom Lack ab. Wann die Methode infrage kommt und wann lackiert werden muss, erklärt der Ratgeber unabhängig von der Beauftragung."
      ratgeber={[{ label: 'Ratgeber Dellen ohne Lackieren entfernen', artikel: 'dellen-ohne-lackieren-entfernen' }]}
      dazu={{ label: 'Dellenentfernung ansehen', href: '/dellenentfernung-leipzig' }}
    />
  </ServiceLayout>
);

export default HagelschadenreparaturPage;
