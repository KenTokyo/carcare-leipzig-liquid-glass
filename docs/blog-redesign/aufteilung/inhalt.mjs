// EINE Ordnung für den ganzen Wissensbereich: drei Bereiche in der Reihenfolge der Überschrift, jeder Artikel in genau einem.
// Titel, Beschreibungen und Texte der Artikel kommen aus data/knowledgeArticles.ts, Fotos aus dem Entwurf (vorschau/inhalt/).
// Die Zeichen sind dieselben wie auf der Website (data/services.ts: Aufbereitung, Unfallinstandsetzung, Lackierung).

export const BEREICHE = [
  {
    id: 'aufbereitung', titel: 'Aufbereitung', worum: 'Innenraum, Politur, Schutz', symbol: 'sparkles',
    artikel: ['was-ist-autoaufbereitung', 'innenaufbereitung', 'lackaufbereitung', 'leasingrueckgabe-vorbereiten'],
    leistung: ['Fahrzeugaufbereitung Leipzig', '/fahrzeugaufbereitung-leipzig'],
  },
  {
    id: 'karosserie', titel: 'Karosserie', worum: 'Dellen, Unfall, Richten', symbol: 'wrench',
    artikel: ['dellen-ohne-lackieren-entfernen'],
    leistung: ['Unfallinstandsetzung Leipzig', '/unfallinstandsetzung-leipzig'],
  },
  {
    id: 'lack', titel: 'Lack', worum: 'Kratzer, Farbton, Klarlack', symbol: 'paint-bucket',
    artikel: ['spot-repair', 'farbtongenauigkeit'],
    leistung: ['Autolackierung Leipzig', '/autolackierung-leipzig'],
  },
];

export const bereichVon = (slug) => BEREICHE.find((b) => b.artikel.includes(slug));

// Alles, was heute zwischen den Artikeln steht und beim Suchen eines Artikels ablenkt: ein Ort am Ende, zugeklappt.
export const NACHSCHLAGEN = {
  titel: 'Nachschlagen',
  auto: ['Wo sitzt das Problem?', 'Stelle am Auto wählen und zum passenden Artikel springen.'],
  fach: ['Fachwörter von A bis Z', 'Begriffe aus Karosserie, Lack und Aufbereitung, in ein bis zwei Sätzen erklärt.'],
};
