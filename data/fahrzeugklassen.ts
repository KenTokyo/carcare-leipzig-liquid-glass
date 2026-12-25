/**
 * Fahrzeugklassen und ihre Aufpreise auf die Pflegepakete (Backlog 4.7, Entscheidung 2026-09-16).
 *
 * EINE QUELLE fuer den Satz unter den Preisen (`AUFPREIS_SATZ`, weitergereicht von `data/detailing.ts`) und fuer die
 * Frage nach der Fahrzeuggroesse in der Gutscheinanfrage (Formular, Pruefung auf dem Server, Mail). Wer einen
 * Prozentsatz aendert, aendert ihn hier. Ohne weitere Importe, weil auch `api/anfrage.ts` diese Datei laedt.
 */
export const FAHRZEUGKLASSEN = [
  { id: 'pkw', label: 'Pkw', aufpreis: 0 },
  { id: 'gross', label: 'Geländewagen oder Großraumlimousine', aufpreis: 20 },
  { id: 'transporter', label: 'Transporter', aufpreis: 50 },
] as const;

const prozent = (id: 'gross' | 'transporter') => `${FAHRZEUGKLASSEN.find((k) => k.id === id)!.aufpreis} %`;

export const AUFPREIS_SATZ =
  `Für Geländewagen und Großraumlimousinen kommt ein Aufpreis von ${prozent('gross')} hinzu, für Transporter von ${prozent('transporter')}.`;
