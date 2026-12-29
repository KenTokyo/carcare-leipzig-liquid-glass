/**
 * Strukturierte Daten des Wissensbereichs. Eigene Datei neben seo/pageSchemas.ts, weil sie alle Artikeltexte braucht und
 * deshalb zum Paket des Wissensbereichs gehört (lib/wissenPaket.ts). Ausgezeichnet ist nur, was auf der Seite auch steht.
 */
import { faqsByRoute } from '../data/faqs';
import { VERANTWORTLICH } from '../data/wissen/artikel';
import { ARTIKEL, bereichVon } from '../data/wissen/bereiche';
import { META, TITEL } from '../data/wissen/uebersicht';
import { articleSchema, breadcrumbSchema, faqSchema, itemListSchema } from './structuredData';

const START = { name: 'Startseite', path: '/' };
const WISSEN = { name: 'Wissen', path: '/wissen' };

export const wissenSchemas: Record<string, unknown[]> = {
  '/wissen': [
    breadcrumbSchema([START, WISSEN]),
    itemListSchema(TITEL, META.beschreibung, ARTIKEL.map((a) => ({ name: a.cardTitle, description: a.cardDescription, path: a.path }))),
    faqSchema(faqsByRoute['/wissen']),
  ],
  ...Object.fromEntries(ARTIKEL.map((a) => [a.path, [
    breadcrumbSchema([START, WISSEN, { name: a.cardTitle, path: a.path }]),
    articleSchema({
      title: a.title, description: a.metaDescription, path: a.path, image: a.foto.src, section: bereichVon(a.bereich).titel,
      about: a.kurzname, modified: a.stand, accountable: VERANTWORTLICH,
    }),
    faqSchema(a.faqs),
  ]])),
};
