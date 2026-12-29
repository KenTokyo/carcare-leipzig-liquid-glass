import React from 'react';
import { PageHero } from '../components/PageBlocks';

/**
 * Steht nur da, wenn das eigene Paket des Wissensbereichs beim ersten Aufruf nicht ankommt (lib/wissenPaket.ts), etwa weil
 * das Netz abreißt. Ohne sie bliebe zwischen Kopf- und Fußzeile eine leere Fläche. Der Knopf ruft dieselbe Adresse neu auf.
 *
 * BEWUSST OHNE `PageMeta`: Titel und Angaben im vorgerenderten HTML bleiben stehen. Ein `noindex` träfe hier eine Seite, die
 * es gibt, sobald ein Crawler das Paket einmal nicht lädt.
 */
const NichtGeladenPage: React.FC<{ path: string }> = ({ path }) => (
  <PageHero
    eyebrow="Wissen"
    title="Diese Seite wurde nicht vollständig geladen."
    description="Die Verbindung war kurz unterbrochen. Laden Sie die Seite bitte noch einmal."
    primaryCta={{ label: 'Noch einmal laden', href: path }}
    secondaryCta={{ label: 'Kontakt aufnehmen', href: '/kontakt' }}
  />
);

export default NichtGeladenPage;
