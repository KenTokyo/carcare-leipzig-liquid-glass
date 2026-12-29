import React from 'react';
import ServiceLayout from '../components/ServiceLayout';
import Weiterlesen from '../components/Weiterlesen';

/**
 * Leistungsseite Dellenentfernung.
 *
 * Erste Seite auf `ServiceLayout` (Backlog 1.14, 2026-09-03). Sie enthaelt seitdem nur
 * noch das, was sie von den uebrigen Leistungsseiten unterscheidet: ihre Texte und ihre
 * Karten. Geruest, Abstaende, Sektionsreihenfolge, Kartenton und der Seitenhintergrund
 * kommen aus der Komponente.
 */

const vorteile = [
  { title: 'Kosten- und Zeitersparnis', description: 'Gegenüber herkömmlichen Reparaturverfahren wie Spachteln und Lackieren.' },
  { title: 'Originallack bleibt erhalten', description: 'Die Methode ist schonend für den Lack, die reparierte Stelle ist danach nicht zu sehen.' },
  { title: 'Keine Farbunterschiede', description: 'Da nicht lackiert wird, entstehen keine Farbunterschiede zum übrigen Fahrzeug.' },
  { title: 'Keine Belastung der Umwelt', description: 'Ein umweltschonendes Verfahren ohne Spachtel- und Lackieraufwand.' },
  { title: 'Von Versicherungen anerkannt', description: 'Die Methode ist bei Versicherungen und Gutachtern anerkannt.' },
];

const usp = [
  { title: 'Meisterbetrieb seit 1998', description: 'Erfahrung im Kfz-Handwerk seit 1998. Karosserie und Lack aus einer Hand.' },
  { title: 'Full-Service auf über 3.500 m²', description: 'Ist der Lack doch verletzt, geht es ohne Umweg in Karosserie und Lackierung im selben Haus.' },
  { title: 'Privat-, Geschäfts- und Flottenkunden', description: 'Von der Parkdelle am Privatwagen bis zur Hagelserie im Firmenfuhrpark.' },
];

const DellenentfernungPage: React.FC = () => (
  <ServiceLayout
    route="/dellenentfernung-leipzig"
    meta={{
      title: 'Dellenentfernung Leipzig | ohne Lackieren | CarCare Center',
      description:
        'Dellenentfernung ohne Lackieren in Leipzig: lackfreie Methode bei Parkdellen und Hagelschäden, keine Farbunterschiede, von Versicherungen anerkannt.',
    }}
    hero={{
      eyebrow: 'Dellenentfernung Leipzig',
      title: 'Dellenentfernung (ohne Lackieren) in Leipzig.',
      description:
        'Die lackierfreie Reparaturmethode der Dellenentfernung gilt heute als Standard bei Parkplatzdellen oder Hagelschäden. Voraussetzung ist, dass der Lack keine Beschädigungen aufweist. Durch eigens entwickelte Druck- bzw. Ziehtechniken wird das Fahrzeugteil mit speziellen Werkzeugen bearbeitet, bis der Originalzustand wiederhergestellt ist.',
      primaryCta: { label: 'Dellenentfernung anfragen', href: '/kontakt#contact-termin' },
      secondaryCta: { label: 'Direkt anrufen', href: 'tel:+493412617790' },
      keywords: ['Dellenentfernung Leipzig', 'lackfreie Dellenentfernung Leipzig', 'Parkdelle reparieren Leipzig'],
    }}
    /*
      TODO 1.15 – Erklärtext ausstehend, Zulieferung André (Backlog R3)

      Zwei bis drei Absätze auf die Frage „Was ist Dellenentfernung?“ — was das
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
      eyebrow: 'Der Vorteil dieser Methode',
      title: 'Warum die lackfreie Dellenentfernung überzeugt.',
      items: vorteile,
    }}
    usp={{ title: 'Erfahrener Meisterbetrieb mit Full-Service in Leipzig.', items: usp }}
    faq={{ title: 'Häufige Fragen zur Dellenentfernung.' }}
    cta={{
      title: 'Delle am Fahrzeug? Wir prüfen die lackfreie Instandsetzung.',
      description:
        'Zeigen Sie uns die Delle oder senden Sie Fotos. Wir schätzen ein, ob der Lack intakt ist und der Originalzustand lackfrei hergestellt werden kann.',
      primaryLabel: 'Dellenentfernung anfragen',
      primaryHref: '/kontakt#contact-termin',
    }}
  >
    <Weiterlesen
      beschreibung="Wann sich eine Delle ohne Lackieren entfernen lässt, wo die Methode endet und wovon der Preis abhängt, erklärt der Ratgeber unabhängig von der Beauftragung. Vier kurze Fragen helfen bei der ersten Einordnung Ihrer Delle."
      ratgeber={[{ label: 'Ratgeber Dellen ohne Lackieren entfernen', artikel: 'dellen-ohne-lackieren-entfernen' }]}
      dazu={{ label: 'Hagelschadenreparatur ansehen', href: '/hagelschadenreparatur-leipzig' }}
    />
  </ServiceLayout>
);

export default DellenentfernungPage;
