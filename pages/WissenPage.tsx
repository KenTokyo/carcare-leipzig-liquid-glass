import React from 'react';
import { createPortal } from 'react-dom';
import JsonLd from '../components/JsonLd';
import { PageMeta } from '../components/PageBlocks';
import Schluss from '../components/wissen/Schluss';
import Artikelseite from '../components/wissen/artikel/Artikelseite';
import Ortszeile from '../components/wissen/grund/Ortszeile';
import Wegweiser from '../components/wissen/grund/Wegweiser';
import { useWissenswege } from '../components/wissen/grund/wege';
import Uebersicht from '../components/wissen/uebersicht/Uebersicht';
import { ARTIKEL, type Artikel } from '../data/wissen/bereiche';
import { MIT_ENTWUERFEN } from '../data/wissen/beitraege';
import { teilenbild } from '../data/wissen/bilder';
import { META } from '../data/wissen/uebersicht';
import { absoluteUrl } from '../seo/structuredData';
import { wissenSchemas } from '../seo/wissenSchemas';
import NotFoundPage from './NotFoundPage';
import '../styles/wissen/wissen.css';

/**
 * Wissensbereich (Backlog 3.22, seit 2026-12-29): Übersicht und alle Artikel. Lädt als eigenes Paket (lib/wissenPaket.ts).
 *
 * EINE KOMPONENTE FÜR ALLE ADRESSEN unter /wissen. Verzeichnis und Ortszeile bleiben beim Wechsel stehen und zeigen
 * ununterbrochen, in welchem Bereich und Artikel man ist. Nur der Inhalt daneben wird ausgetauscht, das Foto der Zeile
 * wächst dabei in den Artikelkopf (`components/wissen/grund/wege.ts`).
 *
 * NEUER ARTIKEL: Anleitung in data/wissen/beitraege/index.ts. Seite, Verzeichnis, Sitemap, Suche und strukturierte Daten folgen
 * daraus. Entwurf und Begründungen: docs/blog-redesign/tasks/2026-12-25-blog-redesign-tasks.md.
 */
const Wissensbereich: React.FC<{ path: string; artikel: Artikel | null }> = ({ path, artikel }) => {
  const slug = artikel?.slug ?? null;
  useWissenswege(slug);
  const titel = artikel?.metaTitle ?? META.titel;
  const beschreibung = artikel?.metaDescription ?? META.beschreibung;
  return (
    <>
      <PageMeta
        canonical={path}
        title={titel}
        description={beschreibung}
        largePreview
        noindex={MIT_ENTWUERFEN}
        og={{ type: artikel ? 'article' : 'website', title: titel, description: beschreibung, image: absoluteUrl(teilenbild(slug && !artikel?.entwurf ? slug : 'uebersicht')) }}
      />
      <JsonLd data={wissenSchemas[path]} />
      {/* Eigener Grund wie auf jeder Seite: `npm run zeichnen` erkennt eine leere Kachel daran, dass <main> durchscheint. */}
      <div className="bg-white px-6">
        <div className="container mx-auto lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-12 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-x-[4.25rem]">
          <Wegweiser slug={slug} />
          <div className="min-w-0 pb-24">{artikel ? <Artikelseite key={artikel.slug} a={artikel} /> : <Uebersicht />}</div>
        </div>
      </div>
      <div id="schluss" className="wi-ziel" data-stelle={artikel ? undefined : 'schluss'}><Schluss /></div>
      {/* In <body>, denn der Seitenrahmen <main> hat eine Transformation, und darin haftet nichts am Fenster. */}
      {createPortal(<Ortszeile slug={slug} />, document.body)}
    </>
  );
};

const WissenPage: React.FC<{ path: string }> = ({ path }) => {
  const artikel = ARTIKEL.find((a) => a.path === path) ?? null;
  return artikel || path === '/wissen' ? <Wissensbereich path={path} artikel={artikel} /> : <NotFoundPage />;
};

export default WissenPage;
