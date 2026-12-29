/**
 * Mehrere Fassungen derselben Stelle, von denen eine zu sehen ist: Antworten am Auto, Fachwörter, Stufen im Lackschnitt.
 *
 * ALLE FASSUNGEN STEHEN IM HTML. Bis zum Klick-Dummy gab es immer nur die gewählte, die übrigen Texte entstanden erst beim
 * Klick. Google und KI-Suche klicken nicht und hätten sie nie gelesen. Verdeckte Fassungen sind `inert`: kein Fokus, nicht
 * vorgelesen. Sie liegen übereinander in einem Rasterfeld, die höchste bestimmt den Platz, darum springt beim Umschalten
 * nichts (styles/wissen/teile.css). Nie `display: none` nehmen: Dann fehlt der Text in der Suche der Website.
 */
import { useState, type ReactNode } from 'react';

export interface Lage { id: string; inhalt: ReactNode }

/** `quer`: Die Fassungen kommen von der Seite statt von unten, für Schritte nacheinander. */
const Stapel = ({ lagen, aktiv, quer = false, className = '' }: { lagen: Lage[]; aktiv: string; quer?: boolean; className?: string }) => {
  // Bewegt wird erst nach der ersten Wahl. Beim Laden der Seite steht der Text sofort da.
  const [anfang] = useState(aktiv);
  const [bewegt, setBewegt] = useState(false);
  if (!bewegt && aktiv !== anfang) setBewegt(true);
  return (
    <div className={`wi-stapel ${className}`} data-quer={quer} data-bewegt={bewegt}>
      {lagen.map((l) => <div key={l.id} data-an={l.id === aktiv} inert={l.id !== aktiv}>{l.inhalt}</div>)}
    </div>
  );
};

export default Stapel;
