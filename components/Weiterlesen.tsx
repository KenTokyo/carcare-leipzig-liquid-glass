import React from 'react';
import { SectionIntro } from './PageBlocks';
import { artikelweg, type Artikelslug } from '../data/wissen/titel';

/**
 * „Zum Weiterlesen“: der Weg von einer Leistungsseite zu ihren Artikeln im Wissensbereich (SEO-GEO-STANDARDS §4.4).
 *
 * Eigene Komponente seit 2026-12-29: Bis dahin stand derselbe Abschnitt wortgleich auf der Außen- und der Innenaufbereitung,
 * und Fahrzeugaufbereitung, Dellenentfernung, Hagelschaden und Lackierung führten zu keinem ihrer Artikel.
 * Ob jeder Artikel von einer Leistungsseite aus erreichbar ist, prüft scripts/check-wissen-html.mjs nach jedem Build.
 */
interface WeiterlesenProps {
  /** Ein bis zwei Sätze: Welche Frage beantwortet der Ratgeber? */
  beschreibung: string;
  /** `label` nennt das Thema, denn der Linktext sagt auch Suchmaschinen, worum es im Artikel geht. */
  ratgeber: { label: string; artikel: Artikelslug }[];
  /** Nachbarleistung neben den Ratgebern. */
  dazu?: { label: string; href: string };
}

const LINK = 'inline-flex font-bold text-blue-600 hover:text-blue-800';

const Weiterlesen: React.FC<WeiterlesenProps> = ({ beschreibung, ratgeber, dazu }) => (
  <section className="px-6 py-16 md:py-20">
    <div className="container mx-auto">
      <SectionIntro eyebrow="Zum Weiterlesen" title="Fachlich eingeordnet im Wissensbereich." description={beschreibung} />
      <div className="mt-6 flex flex-wrap gap-4">
        {ratgeber.map(({ label, artikel }) => (
          <a key={artikel} href={artikelweg(artikel).pfad} className={LINK}>{label}</a>
        ))}
        {dazu && <a href={dazu.href} className={LINK}>{dazu.label}</a>}
      </div>
    </div>
  </section>
);

export default Weiterlesen;
