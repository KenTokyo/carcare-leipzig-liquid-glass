/**
 * Texte der Werkzeuge in den Artikeln. Alle Antworten stehen auch dann im HTML, wenn auf der Seite gerade eine andere zu
 * sehen ist (components/wissen/grund/Stapel.tsx): Google und KI-Suche klicken nicht.
 */
import type { Werkzeugart } from './artikel';

export const VERGLEICH = {
  titel: 'Autowäsche oder Aufbereitung?',
  text: 'Die Wäsche holt den Schmutz herunter. Die Aufbereitung kümmert sich um das, was danach noch zu sehen ist.',
  zeilen: [
    ['Schmutz auf Lack und Scheiben', 'ja', 'ja'],
    ['Felgen, Falze und Türrahmen von Hand', 'nein', 'ja'],
    ['Polster, Leder und Cockpit', 'nein', 'ja'],
    ['Flugrost, Teer und Harz vom Lack lösen', 'nein', 'ja'],
    ['Waschspuren auspolieren', 'nein', 'ja, wenn der Klarlack es zulässt'],
    ['Lack versiegeln', 'nur kurz haltbar', 'auf vorbereitetem Lack'],
    ['Gerüche an der Ursache behandeln', 'nein', 'ja'],
  ],
};

export const VORHER = {
  titel: 'Speckig oder samtig: derselbe Stoff, einmal gereinigt.',
  text: 'Alcantara am Lenkrad glänzt mit der Zeit speckig, weil Hautfett die Fasern verklebt. Nach der Schaumreinigung stehen sie wieder auf. Ziehen Sie die Trennlinie zur Seite.',
};

export const CHECKLISTE: { titel: string; text: string; gruppen: [string, string[]][] } = {
  titel: 'Ihre Checkliste vor der Rückgabe.',
  text: 'Haken Sie ab, was erledigt ist. Am besten beginnen Sie einige Wochen vor dem Termin.',
  gruppen: [
    ['Planen', ['Rückgabetermin notieren', 'Im Vertrag nachlesen, was als normale Abnutzung gilt', 'Einschätzung vom Fachbetrieb einholen']],
    ['Außen', ['Auto waschen, damit Schäden sichtbar werden', 'Lack auf Kratzer und Steinschläge ansehen', 'Dellen, Felgen und Scheiben prüfen']],
    ['Innen', ['Flecken und Gerüche behandeln lassen', 'Polster, Leder und Kofferraum reinigen', 'Private Gegenstände herausnehmen']],
    ['Mitgeben', ['Alle Schlüssel', 'Serviceunterlagen', 'Zubehör und Ladekabel']],
  ],
};

export type Dellenfrage = 'lack' | 'lage' | 'form' | 'zugang';
export type Dellenergebnis = 'gut' | 'lack' | 'grenze';
export const DELLENCHECK: { titel: string; text: string; fragen: { id: Dellenfrage; frage: string }[]; ergebnis: { id: Dellenergebnis; titel: string; text: string }[] } = {
  titel: 'Geht es bei Ihrer Delle ohne Lackieren?',
  text: 'Vier Fragen für eine erste Einordnung. Sie ersetzt keine Prüfung am Fahrzeug.',
  fragen: [
    { id: 'lack', frage: 'Ist der Lack an der Stelle unbeschädigt?' },
    { id: 'lage', frage: 'Liegt die Delle auf einer freien Fläche, also nicht auf einer Kante oder Sicke?' },
    { id: 'form', frage: 'Ist sie klein und flach, etwa vom Parkplatz oder vom Hagel?' },
    { id: 'zugang', frage: 'Käme man von innen an die Stelle heran?' },
  ],
  ergebnis: [
    { id: 'gut', titel: 'Gute Voraussetzungen.', text: 'Solche Dellen lassen sich oft drücken oder ziehen, der Originallack bleibt erhalten.' },
    { id: 'lack', titel: 'Drücken allein reicht hier nicht.', text: 'Ist der Lack gerissen oder abgeplatzt, muss er neu aufgebaut werden, je nach Fläche als Spot-Repair oder als Lackierung des Bauteils.' },
    { id: 'grenze', titel: 'Möglich, aber anspruchsvoller.', text: 'Kanten, tiefe Dellen und schwer erreichbare Stellen begrenzen die Methode. Ob es geht, zeigt der Blick vor Ort.' },
  ],
};

export type Flaechenart = 'spot' | 'ganz';
export const FLAECHE: { titel: string; text: string; arten: { id: Flaechenart; knopf: string; titel: string; punkte: string[] }[] } = {
  titel: 'Der Unterschied liegt in der Fläche.',
  text: 'Der Schaden ist derselbe. Umschalten zeigt, wie viel Lack jeweils neu aufgebaut wird.',
  arten: [
    { id: 'spot', knopf: 'Spot-Repair', titel: 'Nur die Schadstelle', punkte: ['Der umgebende Originallack bleibt erhalten', 'Der Übergang läuft unsichtbar in den Altlack aus', 'Geeignet mitten im Bauteil, abseits von Kanten und Sicken'] },
    { id: 'ganz', knopf: 'Ganzes Bauteil', titel: 'Die komplette Tür', punkte: ['Richtig bei großen Schäden und Schäden über eine Kante', 'Richtig, wenn der Altlack verwittert ist oder Rost gebildet hat', 'Ab mehreren Stellen auf einem Teil oft die sinnvollere Lösung'] },
  ],
};

export type Farbtonweg = 'code' | 'gemessen';
export const FARBTON: { titel: string; text: string; wege: { id: Farbtonweg; name: string; text: string }[] } = {
  titel: 'Von vorn passt es. Und von der Seite?',
  text: 'Effektlack ändert seine Helligkeit mit dem Blickwinkel. Ein Ton, der von vorn stimmt, kann flach betrachtet auffallen. Drehen Sie das Blech.',
  wege: [
    { id: 'code', name: 'Nur nach Farbcode', text: 'Der Ton stammt aus der Dose. Alterung und Variante des Fahrzeugs fehlen, an der Bauteilkante bleibt eine harte Grenze.' },
    { id: 'gemessen', name: 'Gemessen und beilackiert', text: 'Der Ist-Ton ist am Fahrzeug ermittelt, der neue Lack läuft weich in die Nachbarfläche aus.' },
  ],
};

/**
 * Lackschnitt. Schichtdicken: Deutsche Kommission für Lack und Karosserieinstandsetzung, Merkblatt „Gesamtschichtdicke“,
 * Stand 2025-03-11, Abbildung 1 (industrielle Serienlackierung). Basislack 10–25 µm und KTL 15–25 µm sind mit ihrer Mitte
 * gezeichnet, das Blech (rund 800 µm) ist gekürzt. Alles andere ist im Maßstab.
 */
export const LACKSCHNITT = {
  titel: 'Wie tief ist der Kratzer?',
  text: 'Ziehen Sie den Regler durch den Lack. Der Schnitt zeigt im Maßstab, welche Schicht getroffen ist und was dann hilft.',
  quelle: 'Schichtdicken nach dem Merkblatt der Deutschen Kommission für Lack und Karosserieinstandsetzung, 2025. Blech gekürzt.',
};

export type Schichtname = 'klarlack' | 'basislack' | 'fueller' | 'ktl' | 'blech';
export const SCHICHTEN: { id: Schichtname; name: string; wert: string; dicke: number; farbe?: string }[] = [
  { id: 'klarlack', name: 'Klarlack', wert: 'rund 40 µm', dicke: 40 },
  { id: 'basislack', name: 'Basislack', wert: '10 bis 25 µm', dicke: 18 },
  { id: 'fueller', name: 'Füller', wert: 'rund 35 µm', dicke: 35, farbe: '#a3acb7' },
  { id: 'ktl', name: 'Grundierung', wert: '15 bis 25 µm', dicke: 20, farbe: '#b08a4a' },
  { id: 'blech', name: 'Blech', wert: 'rund 800 µm', dicke: 28, farbe: '#c3ccd6' },
];

export const LACKFARBEN = [
  { id: 'bernstein', name: 'Bernstein', wert: '#c06a16' },
  { id: 'rot', name: 'Rot', wert: '#b3141f' },
  { id: 'blau', name: 'Blau', wert: '#2447a8' },
  { id: 'gruen', name: 'Grün', wert: '#4d9433' },
  { id: 'gelb', name: 'Gelb', wert: '#e3b012' },
];

/** `ab` in µm, `slug` = Artikel, der weiterhilft. */
export const STUFEN: { ab: number; id: Schichtname; titel: string; text: string; slug: string }[] = [
  { ab: 0, id: 'klarlack', titel: 'Nur im Klarlack', text: 'Waschspuren und feine Kratzer. Eine Politur kann sie oft deutlich reduzieren. Weil sie selbst etwas Klarlack abträgt, wird der Lack vorher geprüft.', slug: 'lackaufbereitung' },
  { ab: 40, id: 'basislack', titel: 'Bis in den Farbton', text: 'Der Klarlack ist durchtrennt, Polieren reicht nicht mehr. Auf einer begrenzten Fläche hilft oft Spot-Repair.', slug: 'spot-repair' },
  { ab: 58, id: 'fueller', titel: 'Die Farbe ist weg', text: 'Im Kratzer erscheint ein fremder, oft grauer Ton. Der Lack muss neu aufgebaut werden, und der Farbton muss sitzen.', slug: 'farbtongenauigkeit' },
  { ab: 93, id: 'ktl', titel: 'Kurz vor dem Blech', text: 'Nur noch die Grundierung schützt vor Rost. Lassen Sie die Stelle zeitnah reparieren.', slug: 'spot-repair' },
  { ab: 113, id: 'blech', titel: 'Blankes Blech', text: 'Hier kann Rost ansetzen und den Lack unterwandern. Warten macht den Schaden größer, das gehört in den Fachbetrieb.', slug: 'spot-repair' },
];
export const stufeZu = (tiefe: number) => STUFEN.reduce((a, s) => (tiefe >= s.ab ? s : a), STUFEN[0]);

/** Name im Verzeichnis und alle Texte je Werkzeug (die Texte zählen in der Lesezeit mit). */
export const WERKZEUGE: Record<Werkzeugart, { name: string; texte: unknown }> = {
  vergleich: { name: 'Wäsche oder Aufbereitung?', texte: VERGLEICH },
  vorher: { name: 'Vorher und nachher', texte: VORHER },
  lackschnitt: { name: 'Wie tief ist der Kratzer?', texte: [LACKSCHNITT, STUFEN.map((s) => [s.titel, s.text])] },
  checkliste: { name: 'Ihre Checkliste', texte: CHECKLISTE },
  dellencheck: { name: 'Geht es ohne Lackieren?', texte: [DELLENCHECK.titel, DELLENCHECK.text, DELLENCHECK.fragen.map((f) => f.frage), DELLENCHECK.ergebnis.map((e) => [e.titel, e.text])] },
  flaeche: { name: 'Fläche im Vergleich', texte: [FLAECHE.titel, FLAECHE.text, FLAECHE.arten.map((a) => [a.titel, a.punkte])] },
  farbton: { name: 'Farbton im Licht', texte: [FARBTON.titel, FARBTON.text, FARBTON.wege.map((w) => [w.name, w.text])] },
};
