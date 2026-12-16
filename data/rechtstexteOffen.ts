/**
 * Offene Angaben in Impressum und Datenschutzerklärung, GELB MARKIERT (Auftrag des Users 2026-12-16: „ergänze alles, was
 * du findest und alles, was offen ist und markiere alles gelb, was für dich da nicht auffindbar war“). Grundlage ist der
 * Abgleich mit dem Impressum von lackiertechnik-igelbrink.de, Plan
 * `docs/rechtsseiten/tasks/2026-12-16-impressum-abgleich-igelbrink-tasks.md`.
 *
 * NUR FÜR DIE TESTSEITE (`carcare-center-test.vercel.app`). `main` ist www.carcare-center.de; gelbe Hinweise gehören dort
 * nicht hin. Gerendert vom Baustein `Offen` in `components/Rechtstext.tsx`.
 *
 * GEKLÄRT = DREI SCHRITTE: den Eintrag hier löschen, an seiner Stelle den echten Text einsetzen (und den Baustein `Offen`
 * dort entfernen), seine Zeile in `ANERKANNT` (`scripts/check-dummies.mjs`) löschen. Bleibt die Zeile stehen, bricht der
 * Build (Eigenschaft 3 dort). Ist der letzte Eintrag weg, muss auch „Angabe offen:“ aus `ANERKANNT`.
 *
 * Reines Datenmodul ohne Laufzeit-Importe: Der Wächter übersetzt und liest es einzeln (Netz 1, Feld `istPlatzhalter`).
 * `text` ist der sichtbare Hinweis und beginnt immer mit „Angabe offen:“ (Netz 2 sucht genau das im HTML).
 */

export type OffeneAngabeId =
  | 'handwerksrolle'
  | 'bildurheber'
  | 'gutscheinbild'
  | 'datenschutzbeauftragter'
  | 'vercelVertrag'
  | 'pdrVertrag'
  | 'logdauer'
  | 'loeschfrist';

export interface OffeneAngabe {
  id: OffeneAngabeId;
  seite: '/impressum' | '/datenschutz';
  /** Sichtbarer Hinweis in der gelben Markierung. */
  text: string;
  /** Wer die Angabe liefert. */
  bei: 'André' | 'KUPPER IT' | 'OALAB';
  istPlatzhalter: true;
}

export const offeneAngaben: OffeneAngabe[] = [
  {
    id: 'handwerksrolle',
    seite: '/impressum',
    text: 'Angabe offen: Eintrag in der Handwerksrolle bestätigen (Handwerkskarte)',
    bei: 'André',
    istPlatzhalter: true,
  },
  {
    id: 'bildurheber',
    seite: '/impressum',
    text: 'Angabe offen: Herkunft bestätigen und Urheber nennen, falls Aufnahmen von einem Fotografen oder einer Videoproduktion stammen',
    bei: 'André',
    istPlatzhalter: true,
  },
  {
    // Seit 30.11. live (`GUTSCHEIN_BILD` in components/gutschein/GutscheinDialog.tsx), nicht in data/bildherkunft.ts,
    // ohne Plakette und ohne Herkunftsmetadaten. Nach Augenschein wird nichts eingetragen (Regel in bildherkunft.ts).
    id: 'gutscheinbild',
    seite: '/impressum',
    text: 'Angabe offen: Herkunft des Gutscheinbilds klären (mit KI erzeugt: Plakette KI-generiert; Stockfoto: Quelle nennen)',
    bei: 'OALAB',
    istPlatzhalter: true,
  },
  {
    id: 'datenschutzbeauftragter',
    seite: '/datenschutz',
    text: 'Angabe offen: Benennung und Erreichbarkeit bestätigen, sonst entfällt dieser Abschnitt',
    bei: 'André',
    istPlatzhalter: true,
  },
  {
    // Hobby ist laut Vercel nur fuer nicht kommerzielle Nutzung, der Vercel-DPA gilt fuer Pro und Enterprise.
    id: 'vercelVertrag',
    seite: '/datenschutz',
    text: 'Angabe offen: Bis zum geplanten Umzug zu netcup Vercel-Tarif und Vertragspartner bestätigen (gewerbliche Nutzung erst ab Pro), danach Vertrag mit netcup',
    bei: 'OALAB',
    istPlatzhalter: true,
  },
  {
    id: 'pdrVertrag',
    seite: '/datenschutz',
    text: 'Angabe offen: Vertrag zur Auftragsverarbeitung mit der PDR.cloud GmbH bestätigen',
    bei: 'André',
    istPlatzhalter: true,
  },
  {
    // Laufzeit-Logs laut Vercel-Dokumentation: 1 Stunde (Hobby), 1 Tag (Pro), 3 Tage (Enterprise), Stand 17.12.2026.
    id: 'logdauer',
    seite: '/datenschutz',
    text: 'Angabe offen: Speicherdauer eintragen (Vercel: Hobby 1 Stunde, Pro 1 Tag; nach dem Umzug bei netcup erfragen)',
    bei: 'OALAB',
    istPlatzhalter: true,
  },
  {
    id: 'loeschfrist',
    seite: '/datenschutz',
    text: 'Angabe offen: Löschfrist bestätigen',
    bei: 'André',
    istPlatzhalter: true,
  },
];
