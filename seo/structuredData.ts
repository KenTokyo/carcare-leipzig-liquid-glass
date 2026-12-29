import { FAQItem } from '../types';
import { OEFFNUNG, SCHEMA_WOCHENTAGE } from '../data/oeffnungszeiten';

export const siteUrl = 'https://www.carcare-center.de';

export const absoluteUrl = (path = '/') => {
  if (path.startsWith('http')) return path;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BS CarCare GmbH',
  url: siteUrl,
  telephone: '+49 341 261 77 90',
  email: 'info@carcare-center.de',
};

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'CarCare Center Leipzig',
  legalName: 'BS CarCare GmbH',
  url: siteUrl,
  telephone: '+49 341 261 77 90',
  email: 'info@carcare-center.de',
  image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2400&auto=format&fit=crop',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'An den Tierkliniken 42',
    postalCode: '04103',
    addressLocality: 'Leipzig',
    addressRegion: 'Sachsen',
    addressCountry: 'DE',
  },
  // Pin des Google-Unternehmensprofils (CID 685208164420957348), abgelesen 2026-10-22. Bis dahin 51.3303 / 12.4087,
  // rund 1,8 km neben der Adresse; OpenStreetMap hat den Adresspunkt rund 25 m vom Pin entfernt.
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.318703,
    longitude: 12.391022,
  },
  // Aus `data/oeffnungszeiten.ts` — dieselbe Quelle wie der Live-Status oben rechts.
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SCHEMA_WOCHENTAGE,
      opens: OEFFNUNG.von,
      closes: OEFFNUNG.bis,
    },
  ],
  areaServed: {
    '@type': 'City',
    name: 'Leipzig',
  },
  priceRange: '€€',
};

const autoRepair = {
  ...localBusiness,
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  description:
    'CarCare Center Leipzig ist Ansprechpartner für Unfallinstandsetzung, Autoreparatur, Fahrzeugaufbereitung, Lackierung, Smart Repair und Schadenabwicklung in Leipzig.',
};

export const baseOrganizationSchemas = [organization, localBusiness, autoRepair];

/**
 * Name der Website im Suchergebnis (SEO-GEO-STANDARDS §5.1, seit 2026-12-29). Google liest ihn nur von der Startseite.
 * Ohne diese Angabe leitet es den Namen aus Titel, Ueberschrift und Adresse ab.
 */
export const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'CarCare Center Leipzig',
  alternateName: 'CarCare Center',
  url: `${siteUrl}/`,
  inLanguage: 'de-DE',
};

/**
 * Unternehmensseite auszeichnen.
 *
 * Nur Angaben, die auf `/ueber-uns` auch sichtbar stehen (SEO-GEO-STANDARDS.md §5):
 * Gruendungsjahr 1998, ueber 50 Mitarbeiter, Meisterbetrieb, Glasurit-Lackpartner.
 * `foundingDate` und `numberOfEmployees` sind die Angaben, die KI-Antwortsysteme bei
 * „wie gross/alt ist der Betrieb" am ehesten uebernehmen.
 */
export const aboutPageSchema = (path: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: absoluteUrl(path),
  name: 'Über uns: BS CarCare GmbH',
  description,
  mainEntity: {
    '@type': 'AutoRepair',
    name: 'CarCare Center Leipzig',
    legalName: 'BS CarCare GmbH',
    url: siteUrl,
    telephone: '+49 341 261 77 90',
    email: 'info@carcare-center.de',
    address: localBusiness.address,
    geo: localBusiness.geo,
    areaServed: localBusiness.areaServed,
    foundingDate: '1998',
    numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50 },
    knowsAbout: [
      'Karosserieinstandsetzung',
      'Fahrzeuglackierung',
      'Smart Repair',
      'Dellenentfernung',
      'Hagelschadenreparatur',
      'Felgenreparatur',
      'Autoglas',
      'Fahrzeugaufbereitung',
      'Leasingrückgabe-Vorbereitung',
    ],
  },
});

export const serviceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: absoluteUrl(path),
  areaServed: { '@type': 'City', name: 'Leipzig' },
  provider: { '@type': 'AutoRepair', name: 'CarCare Center Leipzig', url: siteUrl },
});

/**
 * Preise maschinenlesbar auszeichnen.
 *
 * WARUM: Konkrete Preise sind der Teil einer Leistungsseite, den KI-Antwortsysteme am
 * ehesten uebernehmen — sie zitieren Zahlen, keine Werbeadjektive. Die Pakete stehen
 * sichtbar auf der Seite; Schema bildet nur ab, was dort auch steht (§5).
 *
 * `price` erwartet einen reinen Zahlenwert als String ("169.00"). Pakete mit „ab"-Preis
 * werden ueber `minPrice` als `PriceSpecification` ausgezeichnet, nicht als Fixpreis —
 * sonst behauptet das Markup einen Endpreis, den es nicht gibt.
 *
 * OHNE `price` (seit 2026-09-16, Backlog 4.4 und 4.9): Leistungen „nach Absprache" oder
 * „nach Aufwand" bekommen KEINE Preisfelder, auch keine Waehrung. Eine erfundene Zahl
 * waere Markup ueber etwas, das die Seite nicht zeigt (§5); die Beschreibung sagt, wie
 * der Preis entsteht.
 */
export const offerCatalogSchema = (
  name: string,
  path: string,
  offers: Array<{ description: string; from?: boolean; name: string; price?: string }>
) => ({
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name,
  url: absoluteUrl(path),
  itemListElement: offers.map((offer, index) => ({
    '@type': 'Offer',
    position: index + 1,
    name: offer.name,
    description: offer.description,
    ...(offer.price === undefined
      ? {}
      : offer.from
        ? { priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', minPrice: offer.price, priceCurrency: 'EUR', valueAddedTaxIncluded: true } }
        : { priceCurrency: 'EUR', price: offer.price }),
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'AutoRepair', name: 'CarCare Center Leipzig', url: siteUrl },
    areaServed: { '@type': 'City', name: 'Leipzig' },
  })),
});

export const faqSchema = (faqs: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

/**
 * Stellenausschreibung. Seit 2026-09-27 (Backlog 5.26) mit `datePosted` — ein Pflichtfeld fuer die
 * Stellenanzeigen bei Google, das bis dahin fehlte — und mit der vollstaendigen Anschrift aus
 * `localBusiness` (NAP an einer Stelle, SEO-GEO-STANDARDS §5.2).
 */
export const jobPostingSchema = (job: { title: string; description: string; datePosted?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: job.title,
  description: job.description,
  ...(job.datePosted ? { datePosted: job.datePosted } : {}),
  hiringOrganization: {
    '@type': 'Organization',
    name: 'BS CarCare GmbH',
    sameAs: siteUrl,
  },
  jobLocation: {
    '@type': 'Place',
    address: localBusiness.address,
  },
  employmentType: 'FULL_TIME',
});

/**
 * Artikel im Wissensbereich. `image` und `dateModified` empfiehlt Google ausdruecklich (Vorschaubild und Datum im
 * Suchergebnis), beides steht auf der Seite. Verfasser ist der Betrieb, sein Verweis fuehrt auf „Über uns“.
 * BEWUSST OHNE `datePublished` (2026-12-29): Das Datum der ersten Veroeffentlichung ist nicht belegt.
 */
export const articleSchema = (article: {
  about: string;
  accountable: string;
  description: string;
  image: string;
  modified: string;
  path: string;
  section: string;
  title: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  description: article.description,
  image: [absoluteUrl(article.image)],
  url: absoluteUrl(article.path),
  mainEntityOfPage: absoluteUrl(article.path),
  inLanguage: 'de-DE',
  articleSection: article.section,
  about: article.about,
  dateModified: article.modified,
  author: {
    '@type': 'Organization',
    name: 'BS CarCare GmbH',
    url: absoluteUrl('/ueber-uns'),
  },
  accountablePerson: { '@type': 'Person', name: article.accountable },
  publisher: {
    '@type': 'Organization',
    name: 'BS CarCare GmbH',
    url: siteUrl,
  },
});

export const itemListSchema = (
  name: string,
  description: string,
  items: Array<{ description: string; name: string; path: string }>
) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  description,
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Article',
      name: item.name,
      description: item.description,
      url: absoluteUrl(item.path),
    },
  })),
});

export const homeServiceListSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    serviceSchema('Unfallinstandsetzung Leipzig', 'Unfallschaden, Schadenkalkulation und Reparaturbegleitung in Leipzig.', '/unfallinstandsetzung-leipzig'),
    serviceSchema('Fahrzeugaufbereitung Leipzig', 'Professionelle Innen- und Außenaufbereitung, Lackpflege und Werterhalt.', '/fahrzeugaufbereitung-leipzig'),
    serviceSchema('Fuhrparkservice Leipzig', 'Planbare Fahrzeugdienstleistungen für gewerbliche Flotten.', '/geschaeftskunden'),
  ].map((item, index) => ({ '@type': 'ListItem', position: index + 1, item })),
});
