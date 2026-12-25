// Neue Inhalte der Übersicht. Sie sind Vorschlag und lassen sich in der Vorschau mit „Neues markieren“ hervorheben.
// Die heutigen Texte stehen im Wortlaut in bestand.mjs.

export const H1_VORSCHLAG = 'Autoaufbereitung, Karosserie und Lack verständlich erklärt.';

// Die drei Bereiche mit den echten Werkstattclips. `artikel` = Filter, der beim Antippen gesetzt wird.
export const BEREICHE = [
  { id: 'karosserie', titel: 'Karosserie', plakette: 'repair', text: 'Dellen, Unfall, Richten', filter: 'karosserie' },
  { id: 'lack', titel: 'Lack', plakette: 'repair', text: 'Kratzer, Farbton, Klarlack', filter: 'lack' },
  { id: 'aufbereitung', titel: 'Aufbereitung', plakette: 'care', text: 'Innenraum, Politur, Schutz', filter: 'aufbereitung' },
];

// Bild, Bereich und Kartenmaß je Artikel. `bereich` steuert Plakette und Filter der drei Clip-Blöcke.
export const KARTEN = {
  lackaufbereitung: { bild: 'lackpolitur', bereich: ['aufbereitung', 'lack'], plakette: 'care' },
  'leasingrueckgabe-vorbereiten': { bild: 'spiegel', bereich: ['aufbereitung'], plakette: 'care' },
  'dellen-ohne-lackieren-entfernen': { bild: 'delle', bereich: ['karosserie'], plakette: 'repair' },
  innenaufbereitung: { bild: 'cockpit', bereich: ['aufbereitung'], plakette: 'care' },
  'spot-repair': { bild: 'pistole', bereich: ['lack'], plakette: 'repair' },
  farbtongenauigkeit: { bild: 'kabine', bereich: ['lack'], plakette: 'repair' },
  'was-ist-autoaufbereitung': { bild: 'seitenwand', bereich: ['aufbereitung'], plakette: 'care' },
};
export const REIHENFOLGE = Object.keys(KARTEN);

// Einstieg über das Foto. x/y in Prozent der Aufnahme `rundum` (1400 × 1045).
export const PUNKTE = [
  { x: 53, y: 32, teil: 'Dach', frage: 'Hagel auf dem Dach: Muss das lackiert werden?', antwort: 'Häufig nicht, wenn der Lack intakt ist. Dann lassen sich viele kleine Dellen ohne Lackieren entfernen.', slug: 'dellen-ohne-lackieren-entfernen' },
  { x: 17, y: 57, teil: 'Innenraum', frage: 'Was gehört zur Innenaufbereitung?', antwort: 'Je nach Zustand Cockpit, Kunststoffe, Polster, Teppiche, Leder, Scheiben, Lüftung und die Ursache von Gerüchen.', slug: 'innenaufbereitung' },
  { x: 67, y: 47, teil: 'Seitenwand', frage: 'Der Lack wirkt stumpf: Hilft Polieren?', antwort: 'Oft ja. Leichte Waschspuren lassen sich deutlich reduzieren. Kratzer durch den Klarlack brauchen meist eine Lackreparatur.', slug: 'lackaufbereitung' },
  { x: 76, y: 65, teil: 'Übergang', frage: 'Warum sieht man manche Reparatur?', antwort: 'Weil der Farbcode allein nicht reicht. Der echte Ton wird am Fahrzeug ermittelt, die Nachbarfläche beilackiert.', slug: 'farbtongenauigkeit' },
  { x: 88, y: 77, teil: 'Stoßfänger', frage: 'Schramme am Stoßfänger: alles neu lackieren?', antwort: 'Nicht immer. Ist der Schaden begrenzt und liegt er abseits von Kanten, genügt oft Spot-Repair.', slug: 'spot-repair' },
  { x: 62, y: 77, teil: 'Felge', frage: 'Zählt die Felge bei der Leasingrückgabe?', antwort: 'Ja. Bewertet werden unter anderem Lack, Stoßfänger, Dellen, Felgen, Scheibe und Innenraum.', slug: 'leasingrueckgabe-vorbereiten' },
  { x: 84, y: 43, teil: 'Laderaum', frage: 'Einmal rundum: Was gehört zur Aufbereitung?', antwort: 'Innenraum, Lack, Felgen, Scheiben, Kunststoffe und Polster, jeweils passend zum Zustand behandelt.', slug: 'was-ist-autoaufbereitung' },
];

// Kundenfragen mit sofort sichtbarer Antwort. Texte kommen unverändert aus den Artikel-FAQ (Artikel, Nummer der Frage).
export const KURZ = [
  { slug: 'lackaufbereitung', nr: 0, mass: 'breit' },
  { slug: 'leasingrueckgabe-vorbereiten', nr: 0 },
  { slug: 'dellen-ohne-lackieren-entfernen', nr: 0, mass: 'breit' },
  { slug: 'innenaufbereitung', nr: 1 },
  { slug: 'farbtongenauigkeit', nr: 0, mass: 'breit' },
  { slug: 'was-ist-autoaufbereitung', nr: 0 },
];

export const FAKTEN = [
  { zahl: 'seit 1998', text: 'am Markt' },
  { zahl: 'über 3.500 m²', text: 'Karosserie, Lack und Aufbereitung unter einem Dach' },
  { zahl: 'über 50', text: 'Mitarbeiter' },
  { zahl: 'Glasurit', text: 'Lackpartner mit dem Farbtonsystem des Herstellers' },
];

// Fachwörter (Backlog 3.2). Vorschlag: Vor der Veröffentlichung liest die Werkstatt gegen.
// Zahlen zum Lackaufbau: DeKoLaKa-Merkblatt „Gesamtschichtdicke“, Stand 2025-03-11, Abbildung 1.
export const FACHWOERTER = [
  { wort: 'Alcantara', bereich: 'care', text: 'Markenname eines Mikrofaserstoffs mit samtiger Oberfläche. Kein Leder, deshalb braucht er eine eigene Reinigung.', slug: 'innenaufbereitung' },
  { wort: 'Basislack', bereich: 'repair', text: 'Die Schicht, die man als Farbe sieht, im Serienaufbau 10 bis 25 µm dünn. Bei Metallic- und Perleffektlacken liegen hier die Effektpigmente.', slug: 'farbtongenauigkeit' },
  { wort: 'Beilackierung', bereich: 'repair', text: 'Der neue Lack läuft weich in die Nachbarfläche aus, statt an der Bauteilkante hart zu enden. So verschwindet der Übergang für das Auge.', slug: 'farbtongenauigkeit' },
  { wort: 'Dekontamination', bereich: 'care', text: 'Lackreinigung vor der Politur: Flugrost, Teer und Baumharz werden gelöst, damit beim Polieren nichts über den Lack schleift.', slug: 'lackaufbereitung' },
  { wort: 'Dreischichtlack', bereich: 'repair', text: 'Ein Farbton aus Grundfarbe, Effektschicht und Klarlack. Eine Schicht mehr als üblich, deshalb schwerer nachzustellen.', slug: 'farbtongenauigkeit' },
  { wort: 'Drücktechnik', bereich: 'repair', text: 'Dellen werden mit Spezialhebeln von innen herausgedrückt oder von außen gezogen. Der Originallack bleibt erhalten. Auch als PDR bekannt.', slug: 'dellen-ohne-lackieren-entfernen' },
  { wort: 'Farbcode', bereich: 'repair', text: 'Kennzeichen der Werksfarbe am Fahrzeug. Er nennt den Ausgangston, nicht den heutigen Zustand des Lacks.', slug: 'farbtongenauigkeit' },
  { wort: 'Füller', bereich: 'repair', text: 'Liegt zwischen Grundierung und Basislack, gleicht feine Unebenheiten aus und schafft eine geschlossene, gleichmäßige Fläche.', slug: 'spot-repair' },
  { wort: 'Hologramme', bereich: 'care', text: 'Schlieren, die eine unsaubere Politur hinterlässt. Im Sonnenlicht wandern sie mit dem Blickwinkel.', slug: 'lackaufbereitung' },
  { wort: 'Klarlack', bereich: 'repair', text: 'Die oberste, farblose Schicht, im Serienaufbau rund 40 µm dick. Sie bringt den Glanz und schützt den Farbton darunter.', slug: 'lackaufbereitung' },
  { wort: 'KTL-Grundierung', bereich: 'repair', text: 'Kathodische Tauchlackierung: Die Karosserie erhält ihre Grundierung im Tauchbad. Sie schützt das Blech vor Korrosion und gibt den Schichten darüber Halt.', slug: 'spot-repair' },
  { wort: 'Lackschichtdicke', bereich: 'repair', text: 'Die Summe aller Lackschichten. Ab Werk sind es in der Regel 80 bis 130 µm. Höhere Werte können von einer Nachlackierung stammen, beweisen aber keinen Unfall.' },
  { wort: 'Politur', bereich: 'care', text: 'Trägt eine hauchdünne Schicht Klarlack ab und glättet so feine Spuren. Deshalb gilt: so wenig wie möglich, so viel wie nötig.', slug: 'lackaufbereitung' },
  { wort: 'Richtbank', bereich: 'repair', text: 'Spannt eine verzogene Karosserie ein und bringt sie mit Zug und Messpunkten zurück auf die Maße des Herstellers.' },
  { wort: 'Sicke', bereich: 'repair', text: 'Eine geprägte Linie im Blech, die dem Bauteil Form und Steifigkeit gibt. Dellen auf einer Sicke sind schwerer zu richten.', slug: 'dellen-ohne-lackieren-entfernen' },
  { wort: 'Smart Repair', bereich: 'repair', text: 'Oberbegriff für begrenzte Reparaturen: Bearbeitet wird nur die beschädigte Stelle, nicht das ganze Bauteil.', slug: 'spot-repair' },
  { wort: 'Spaltmaß', bereich: 'repair', text: 'Der Abstand zwischen zwei Karosserieteilen, etwa Tür und Kotflügel. Gleichmäßige Spalte zeigen, dass alles passgenau sitzt.', spalt: true },
  { wort: 'Spot-Repair', bereich: 'repair', text: 'Punktuelle Lackreparatur: Nur die Schadstelle wird neu aufgebaut, der Übergang läuft in den vorhandenen Lack aus.', slug: 'spot-repair' },
  { wort: 'Sprühextraktion', bereich: 'care', text: 'Reinigungslösung wird ins Polster gesprüht und samt gelöstem Schmutz sofort wieder abgesaugt.', slug: 'innenaufbereitung' },
  { wort: 'Steinschlag', bereich: 'repair', text: 'Ein Abplatzer durch aufgewirbelte Steine. Reicht er bis aufs Blech, kann der Rand unterrosten.', slug: 'spot-repair' },
  { wort: 'Versiegelung', bereich: 'care', text: 'Schutz auf dem sauberen, polierten Klarlack, etwa aus Wachs, Polymer oder Keramik. Sie erleichtert die Pflege, repariert aber keine Kratzer.', slug: 'lackaufbereitung' },
  { wort: 'Waschspuren', bereich: 'care', text: 'Haarfeine Kratzer im Klarlack, meist vom Waschen. Im Gegenlicht zeigen sie sich als feines Netz. Fachlich auch Swirls genannt.', slug: 'lackaufbereitung' },
  { wort: 'Wertminderung', bereich: 'repair', text: 'Betrag, um den ein Auto nach einem fachgerecht reparierten Unfall am Markt weniger wert sein kann als ein unfallfreies.' },
  { wort: 'Wiederbeschaffungswert', bereich: 'repair', text: 'Was ein gleichwertiges Fahrzeug unmittelbar vor dem Schaden gekostet hätte. Er entscheidet mit, ob sich eine Reparatur wirtschaftlich lohnt.' },
];
