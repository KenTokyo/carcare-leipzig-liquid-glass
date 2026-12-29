/**
 * Inhalte der Wissensübersicht: Überschrift, Einleitung, „Wo sitzt das Problem?“, Fachwörter und der Block zum Betrieb.
 */
import { foto } from './bilder';

export const TITEL = 'Autoaufbereitung, Karosserie und Lack verständlich erklärt.';
/** Nennt alle drei Bereiche. Bis 2026-12-29 kamen Karosserie und Lack nur in der Überschrift vor. */
export const EINLEITUNG =
  'In unserem Wissensbereich erklären wir fachlich und praxisnah, wann sich eine Fahrzeugaufbereitung lohnt, wie Dellen und Lackschäden repariert werden und was vor einer Leasingrückgabe wichtig ist.';

/** Titel 50 bis 60, Beschreibung 140 bis 160 Zeichen (`npm run meta` misst nach). */
export const META = {
  titel: 'Autoaufbereitung, Karosserie, Lack: Wissen | CarCare Center',
  beschreibung: 'Verständlich erklärt vom Meisterbetrieb in Leipzig: Autoaufbereitung, Karosserie und Lack, mit Ablauf, Kosten, Profi-Tipps und 24 Fachwörtern von A bis Z.',
};

/** Kopf der häufigen Fragen. Die Fragen selbst stehen in data/faqs.ts unter `/wissen`. */
export const FRAGEN = { titel: 'Häufige Fragen', text: 'Zum Wissensbereich, zu Preisen und zu unserer Arbeit.' };

/** Abschnitte unter „Nachschlagen“. `id` ist zugleich das Sprungziel. */
export const NACHSCHLAGEN = [
  { id: 'am-auto', titel: 'Wo sitzt das Problem?' },
  { id: 'fachwoerter', titel: 'Fachwörter von\u00a0A\u00a0bis\u00a0Z' },
  { id: 'haeufige-fragen', titel: 'Häufige Fragen' },
];

/** Einstieg über das Foto. x/y in Prozent der Aufnahme `rundum` (1400 × 1045). */
export interface Punkt { x: number; y: number; teil: string; frage: string; antwort: string; slug: string }
export const AUTO = foto('rundum');
export const STELLEN: Punkt[] = [
  { x: 53, y: 32, teil: 'Dach', frage: 'Hagel auf dem Dach: Muss das lackiert werden?', antwort: 'Häufig nicht, wenn der Lack intakt ist. Dann lassen sich viele kleine Dellen ohne Lackieren entfernen.', slug: 'dellen-ohne-lackieren-entfernen' },
  { x: 17, y: 57, teil: 'Innenraum', frage: 'Was gehört zur Innenaufbereitung?', antwort: 'Je nach Zustand Cockpit, Kunststoffe, Polster, Teppiche, Leder, Scheiben, Lüftung und die Ursache von Gerüchen.', slug: 'innenaufbereitung' },
  { x: 67, y: 47, teil: 'Seitenwand', frage: 'Der Lack wirkt stumpf: Hilft Polieren?', antwort: 'Oft ja. Leichte Waschspuren lassen sich deutlich reduzieren. Kratzer durch den Klarlack brauchen meist eine Lackreparatur.', slug: 'lackaufbereitung' },
  { x: 76, y: 65, teil: 'Übergang', frage: 'Warum sieht man manche Reparatur?', antwort: 'Weil der Farbcode allein nicht reicht. Der echte Ton wird am Fahrzeug ermittelt, die Nachbarfläche beilackiert.', slug: 'farbtongenauigkeit' },
  { x: 88, y: 77, teil: 'Stoßfänger', frage: 'Schramme am Stoßfänger: alles neu lackieren?', antwort: 'Nicht immer. Ist der Schaden begrenzt und liegt er abseits von Kanten, genügt oft Spot-Repair.', slug: 'spot-repair' },
  { x: 62, y: 77, teil: 'Felge', frage: 'Zählt die Felge bei der Leasingrückgabe?', antwort: 'Ja. Bewertet werden unter anderem Lack, Stoßfänger, Dellen, Felgen, Scheibe und Innenraum.', slug: 'leasingrueckgabe-vorbereiten' },
  { x: 84, y: 43, teil: 'Laderaum', frage: 'Einmal rundum: Was gehört zur Aufbereitung?', antwort: 'Innenraum, Lack, Felgen, Scheiben, Kunststoffe und Polster, jeweils passend zum Zustand behandelt.', slug: 'was-ist-autoaufbereitung' },
];

/**
 * Fachwörter (Backlog 3.2). Zahlen zum Lackaufbau: DeKoLaKa-Merkblatt „Gesamtschichtdicke“, Stand 2025-03-11, Abbildung 1.
 * ⚠️ Vor dem Livegang liest die Werkstatt gegen.
 */
export interface Wort { wort: string; text: string; slug?: string }
export const WOERTER: Wort[] = [
  { wort: 'Alcantara', text: 'Markenname eines Mikrofaserstoffs mit samtiger Oberfläche. Kein Leder, deshalb braucht er eine eigene Reinigung.', slug: 'innenaufbereitung' },
  { wort: 'Basislack', text: 'Die Schicht, die man als Farbe sieht, im Serienaufbau 10 bis 25 µm dünn. Bei Metallic- und Perleffektlacken liegen hier die Effektpigmente.', slug: 'farbtongenauigkeit' },
  { wort: 'Beilackierung', text: 'Der neue Lack läuft weich in die Nachbarfläche aus, statt an der Bauteilkante hart zu enden. So verschwindet der Übergang für das Auge.', slug: 'farbtongenauigkeit' },
  { wort: 'Dekontamination', text: 'Lackreinigung vor der Politur: Flugrost, Teer und Baumharz werden gelöst, damit beim Polieren nichts über den Lack schleift.', slug: 'lackaufbereitung' },
  { wort: 'Dreischichtlack', text: 'Ein Farbton aus Grundfarbe, Effektschicht und Klarlack. Eine Schicht mehr als üblich, deshalb schwerer nachzustellen.', slug: 'farbtongenauigkeit' },
  { wort: 'Drücktechnik', text: 'Dellen werden mit Spezialhebeln von innen herausgedrückt oder von außen gezogen. Der Originallack bleibt erhalten. Auch als PDR bekannt.', slug: 'dellen-ohne-lackieren-entfernen' },
  { wort: 'Farbcode', text: 'Kennzeichen der Werksfarbe am Fahrzeug. Er nennt den Ausgangston, nicht den heutigen Zustand des Lacks.', slug: 'farbtongenauigkeit' },
  { wort: 'Füller', text: 'Liegt zwischen Grundierung und Basislack, gleicht feine Unebenheiten aus und schafft eine geschlossene, gleichmäßige Fläche.', slug: 'spot-repair' },
  { wort: 'Hologramme', text: 'Schlieren, die eine unsaubere Politur hinterlässt. Im Sonnenlicht wandern sie mit dem Blickwinkel.', slug: 'lackaufbereitung' },
  { wort: 'Klarlack', text: 'Die oberste, farblose Schicht, im Serienaufbau rund 40 µm dick. Sie bringt den Glanz und schützt den Farbton darunter.', slug: 'lackaufbereitung' },
  { wort: 'KTL-Grundierung', text: 'Kathodische Tauchlackierung: Die Karosserie erhält ihre Grundierung im Tauchbad. Sie schützt das Blech vor Korrosion und gibt den Schichten darüber Halt.', slug: 'spot-repair' },
  { wort: 'Lackschichtdicke', text: 'Die Summe aller Lackschichten. Ab Werk sind es in der Regel 80 bis 130 µm. Höhere Werte können von einer Nachlackierung stammen, beweisen aber keinen Unfall.' },
  { wort: 'Politur', text: 'Trägt eine hauchdünne Schicht Klarlack ab und glättet so feine Spuren. Deshalb gilt: so wenig wie möglich, so viel wie nötig.', slug: 'lackaufbereitung' },
  { wort: 'Richtbank', text: 'Spannt eine verzogene Karosserie ein und bringt sie mit Zug und Messpunkten zurück auf die Maße des Herstellers.' },
  { wort: 'Sicke', text: 'Eine geprägte Linie im Blech, die dem Bauteil Form und Steifigkeit gibt. Dellen auf einer Sicke sind schwerer zu richten.', slug: 'dellen-ohne-lackieren-entfernen' },
  { wort: 'Smart Repair', text: 'Oberbegriff für begrenzte Reparaturen: Bearbeitet wird nur die beschädigte Stelle, nicht das ganze Bauteil.', slug: 'spot-repair' },
  { wort: 'Spaltmaß', text: 'Der Abstand zwischen zwei Karosserieteilen, etwa Tür und Kotflügel. Gleichmäßige Spalte zeigen, dass alles passgenau sitzt.' },
  { wort: 'Spot-Repair', text: 'Punktuelle Lackreparatur: Nur die Schadstelle wird neu aufgebaut, der Übergang läuft in den vorhandenen Lack aus.', slug: 'spot-repair' },
  { wort: 'Sprühextraktion', text: 'Reinigungslösung wird ins Polster gesprüht und samt gelöstem Schmutz sofort wieder abgesaugt.', slug: 'innenaufbereitung' },
  { wort: 'Steinschlag', text: 'Ein Abplatzer durch aufgewirbelte Steine. Reicht er bis aufs Blech, kann der Rand unterrosten.', slug: 'spot-repair' },
  { wort: 'Versiegelung', text: 'Schutz auf dem sauberen, polierten Klarlack, etwa aus Wachs, Polymer oder Keramik. Sie erleichtert die Pflege, repariert aber keine Kratzer.', slug: 'lackaufbereitung' },
  { wort: 'Waschspuren', text: 'Haarfeine Kratzer im Klarlack, meist vom Waschen. Im Gegenlicht zeigen sie sich als feines Netz. Fachlich auch Swirls genannt.', slug: 'lackaufbereitung' },
  { wort: 'Wertminderung', text: 'Betrag, um den ein Auto nach einem fachgerecht reparierten Unfall am Markt weniger wert sein kann als ein unfallfreies.' },
  { wort: 'Wiederbeschaffungswert', text: 'Was ein gleichwertiges Fahrzeug unmittelbar vor dem Schaden gekostet hätte. Er entscheidet mit, ob sich eine Reparatur wirtschaftlich lohnt.' },
];

/**
 * Block zum Betrieb am Ende der Übersicht und jedes Artikels (abgenommene Vorgabe des Kunden: Expertise-Block je Subseite).
 * Nur Angaben, die auf der Website schon stehen (Über uns, data/faqs.ts). Nie „geprüft von“ schreiben, solange niemand
 * aus der Werkstatt den Artikel geprüft hat.
 */
export const BETRIEB = {
  titel: 'Unser Betrieb',
  frage: 'Wer steht hinter diesen Artikeln?',
  absaetze: [
    'Wir sind Meisterbetrieb im Kfz-Lackier- und Karosseriebauhandwerk und Glasurit-Lackpartner in Leipzig, seit 1998 am Markt.',
    'Über 50 Mitarbeiter arbeiten bei uns auf über 3.500\u00a0m² an Karosserie, Lack und Fahrzeugaufbereitung. Was wir hier erklären, gehört bei uns zum Alltag in der Werkstatt.',
  ],
};
