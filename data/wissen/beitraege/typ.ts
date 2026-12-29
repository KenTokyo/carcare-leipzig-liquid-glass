import type { KnowledgeArticle } from '../../knowledgeArticles';
import type { Zusatz } from '../artikel';

/** Ein Artikel mit allem, was dazugehört. Neue Artikel haben je eine Datei in diesem Ordner. */
export interface Beitrag {
  bereich: 'aufbereitung' | 'karosserie' | 'lack';
  text: KnowledgeArticle;
  zusatz: Zusatz;
}
/**
 * Als Funktion, nicht als fertiges Objekt: So lässt sich ein Entwurf, den niemand aufruft, beim Bündeln ganz weglassen.
 * Ein Objekt mit einem Preis aus data/detailing.ts darin bliebe mitsamt allen Sätzen im ausgelieferten JavaScript.
 */
export type Lieferung = () => Beitrag;
