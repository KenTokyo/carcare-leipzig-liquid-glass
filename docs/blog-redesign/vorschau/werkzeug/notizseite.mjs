// NOTIZSEITE: schreibt docs/blog-redesign/hub-notizseite.md, den Inhalt der Notizseite im oalab Hub
// (Kunde BS CarCare GmbH, Projekt „Aufbau und Erweiterung der Blogseite“).
//   npx tsx docs/blog-redesign/vorschau/werkzeug/notizseite.mjs
// Danach werkzeug/bestand.mjs: vergleicht die Datei mit den echten Webseiten.
//
// Schreibweise des Hubs: Überschriften bis ###, jede neue Zeile ist ein Zeilenumbruch, Aufklapper als <details>.
// Neue Artikel gehören nach data/knowledgeArticles.ts; dieses Skript führt sie dann von selbst unter „Aktuelle Inhalte“.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { knowledgeArticles, knowledgeCategories } from '../../../../data/knowledgeArticles.ts';
import { OEFFNUNG_ANZEIGE } from '../../../../data/oeffnungszeiten.ts';
import { ARTIKELRAHMEN, BESTAND, KONTAKTBLOCK } from '../inhalt/bestand.mjs';
import { FACHWOERTER, H1_VORSCHLAG, PUNKTE } from '../inhalt/uebersicht.mjs';
import { CHECKLISTE, DELLENCHECK, FARBTON, FLAECHE, VERGLEICH, VORHER, ZUSATZ } from '../inhalt/artikelzusatz.mjs';
import { CLUSTER, THEMEN, WELLEN } from '../inhalt/themen.mjs';
import { ARTEFAKT, STAND, VORSCHAU } from '../inhalt/verweise.mjs';
import { STUFEN } from '../skript/lackschnitt.js';
import { datum, LIVE } from '../vorlage/hilfen.mjs';
import { WURZEL } from './dienst.mjs';

const NB = '\u00a0';
const z = (s) => String(s).replace(/(\d) (m²|µm|€|%|km|mm|cm|Uhr|Min\.|Wochen|Artikel|Fragen)(?![\p{L}])/gu, `$1${NB}$2`).replace(/z\. ?B\./g, `z.${NB}B.`).replace(/§ (\d)/g, `§${NB}$1`);
const abs = (...teile) => teile.flat().filter(Boolean).join('\n\n');
const liste = (punkte) => punkte.map((p) => `- ${z(p)}`).join('\n');
const nummern = (punkte) => punkte.map((p, i) => `${i + 1}. ${z(p)}`).join('\n');
const paare = (zeilen) => zeilen.map(([was, text]) => `- **${z(was)}${/[?.!]$/.test(was) ? '' : ':'}** ${z(text)}`).join('\n');
const fragen = (faqs) => abs(faqs.map((f) => `**${z(f.question)}**\n${z(f.answer)}`));
const klappe = (titel, ...inhalt) => `<details><summary>${z(titel)}</summary>\n\n${abs(...inhalt)}\n\n</details>`;
const feld = (titel, inhalt) => abs(`**${titel}**`, inhalt);

const artikel = (a, i) => abs(
  `### ${i + 1}. ${a.cardTitle}`,
  z(`${a.category}, ${a.readTime} Lesezeit, zuletzt geändert am ${datum(ZUSATZ[a.slug].stand)}. [Seite ansehen](${LIVE}${a.path})`),
  klappe('Ganzer Text',
    `**${z(a.title)}**`,
    z(a.introAnswer),
    feld('Definition', abs(a.definition.map(z))),
    feld('Wann lohnt sich das?', liste(a.whenItPays)),
    feld('Ablauf', nummern(a.process)),
    feld('Kostenfaktoren', liste(a.costFactors)),
    feld('Profi-Tipps vom CarCare Center', liste(a.tips)),
    feld('Häufige Fehler', liste(a.mistakes))),
  klappe('Fragen und Antworten', fragen(a.faqs)),
  klappe('Angaben für Google und die Übersicht', paare([['Titel', a.metaTitle], ['Beschreibung', a.metaDescription], ['Kurztext auf der Karte', a.cardDescription]])),
);

const uebersicht = abs(
  '### Übersicht „Wissen“',
  z(`Die Einstiegsseite mit allen Artikeln. [Seite ansehen](${LIVE}/autoaufbereitung-wissen)`),
  klappe('Ganzer Text',
    `**${z(BESTAND.h1)}**`, z(BESTAND.text),
    paare([['Zeile über der Überschrift', BESTAND.kicker], ['Knöpfe', BESTAND.knoepfe.join(', ')], ['Stichworte', BESTAND.stichworte.join(', ')]]),
    feld(BESTAND.themenKicker, abs(z(BESTAND.themenTitel), z(BESTAND.themenText), paare(knowledgeCategories.map((k) => [k.title, k.description])))),
    feld(BESTAND.artikelKicker, abs(z(BESTAND.artikelTitel), z(BESTAND.artikelText))),
    feld('Verweise auf andere Seiten', paare(BESTAND.verweise.map((v) => [v.titel, `${v.text} (${v.link})`])))),
  klappe('Fragen und Antworten', `**${z(BESTAND.faqTitel)}**`, fragen(BESTAND.faq)),
  klappe('Angaben für Google', paare([['Titel', BESTAND.metaTitel], ['Beschreibung', BESTAND.metaText]])),
);

const gleich = abs(
  '### Auf mehreren Seiten gleich',
  klappe('In jedem Artikel',
    `**${z(ARTIKELRAHMEN.rufTitel)}**\n${z(ARTIKELRAHMEN.rufText)}`,
    `**${z(ARTIKELRAHMEN.faqTitel)}**\n${z(ARTIKELRAHMEN.faqText)}`,
    paare([['Knöpfe am Anfang', ARTIKELRAHMEN.knoepfe.join(', ')], ['Knöpfe am Ende', ARTIKELRAHMEN.rufKnoepfe.join(', ')], ['Zeile über der Überschrift', ARTIKELRAHMEN.rufKicker]])),
  klappe('Kontaktblock am Seitenende',
    `**${z(KONTAKTBLOCK.titel)}**\n${z(KONTAKTBLOCK.text)}`,
    paare([['Knöpfe', KONTAKTBLOCK.knoepfe.join(', ')], [KONTAKTBLOCK.rufTitel, `${KONTAKTBLOCK.ruf}. ${KONTAKTBLOCK.rufText}`], ['Adresse', 'An den Tierkliniken 42, 04103 Leipzig'], ['Öffnungszeiten', `${OEFFNUNG_ANZEIGE.werktage}: ${OEFFNUNG_ANZEIGE.zeit} Uhr, Sa: ${OEFFNUNG_ANZEIGE.samstag}`], ['Zeile über der Überschrift', KONTAKTBLOCK.kicker]])),
);

/* Neue Texte, die schon im Gestaltungsvorschlag stehen */
const name = (slug) => knowledgeArticles.find((a) => a.slug === slug).cardTitle;
const entwuerfe = abs(
  '### Entwürfe aus dem Gestaltungsvorschlag',
  'Diese Texte sind neu und stehen noch nicht online. Vor dem Einbau liest die Werkstatt gegen.',
  klappe('Neue Hauptüberschrift', z(H1_VORSCHLAG)),
  klappe(`${FACHWOERTER.length} Fachwörter`, paare([...FACHWOERTER].sort((a, b) => a.wort.localeCompare(b.wort, 'de')).map((f) => [f.wort, f.text]))),
  klappe('Wo sitzt das Problem? Antworten am Foto', paare(PUNKTE.map((p) => [p.frage, `${p.antwort} (Punkt: ${p.teil})`]))),
  klappe('Wie tief ist der Kratzer? Texte je Schicht', paare(STUFEN.map((s) => [s.titel, s.text]))),
  klappe(`Baustein für „${name('was-ist-autoaufbereitung')}“`, `**${z(VERGLEICH.titel)}**\n${z(VERGLEICH.text)}`, `| Was gemacht wird | Autowäsche | Aufbereitung |\n| --- | --- | --- |\n${VERGLEICH.zeilen.map((r) => `| ${r.map(z).join(' | ')} |`).join('\n')}`),
  klappe(`Baustein für „${name('innenaufbereitung')}“`, `**${z(VORHER.titel)}**\n${z(VORHER.text)}`),
  klappe(`Baustein für „${name('leasingrueckgabe-vorbereiten')}“`, `**${z(CHECKLISTE.titel)}**\n${z(CHECKLISTE.text)}`, CHECKLISTE.gruppen.map(([g, p]) => feld(g, liste(p)))),
  klappe(`Baustein für „${name('dellen-ohne-lackieren-entfernen')}“`, `**${z(DELLENCHECK.titel)}**\n${z(DELLENCHECK.text)}`, nummern(DELLENCHECK.fragen.map((f) => f.frage)), feld('Ergebnis', paare(Object.entries(DELLENCHECK.ergebnis).filter(([id]) => id !== 'offen').map(([, [t, s]]) => [t.replace(/\.$/, ''), s])))),
  klappe(`Baustein für „${name('spot-repair')}“`, `**${z(FLAECHE.titel)}**\n${z(FLAECHE.text)}`, [FLAECHE.spot, FLAECHE.ganz].map((w) => feld(z(`${w.knopf}: ${w.titel}`), liste(w.punkte)))),
  klappe(`Baustein für „${name('farbtongenauigkeit')}“`, `**${z(FARBTON.titel)}**\n${z(FARBTON.text)}`, paare([FARBTON.code, FARBTON.gemessen])),
);

const muster = klappe('Muster für einen neuen Artikel', liste([
  'Titel als Frage, so wie Kunden sie stellen',
  'Kurzantwort in zwei Sätzen',
  'Definition',
  'Wann lohnt sich das?',
  'Ablauf in Schritten',
  'Kostenfaktoren',
  'Profi-Tipps und häufige Fehler',
  'Drei bis fünf Fragen mit Antwort',
  'Eigener Baustein und echte Fotos',
  'Titel für Google mit 50 bis 60 Zeichen, Beschreibung mit 140 bis 160 Zeichen',
  'Quellen, Datum und wer gegengelesen hat',
]));

const thema = (x) => klappe(x.titel,
  feld('Belegte Fakten', liste(x.fakten)),
  [['Eigener Baustein', x.baustein], ['Aus der Werkstatt gebraucht', x.braucht], ['Themenblock', CLUSTER.find((c) => c.id === x.cluster).titel]].map(([was, text]) => `**${was}:** ${z(text)}`).join('\n'),
  `**Quellen:** ${x.quellen.map(([n, u]) => `[${z(n)}](${u})`).join(', ')}`);
const welle = (w) => {
  const themen = THEMEN.filter((x) => x.welle === w);
  return abs(`### ${WELLEN[w].titel}: ${themen.length} Themen`, z(WELLEN[w].text), themen.map(thema));
};

const seite = `${abs(
  `**Vorschau im Browser öffnen:** [${new URL(VORSCHAU).hostname}](${VORSCHAU}). Geht ohne Anmeldung, bitte nur an Beteiligte weitergeben. Der Link zu Claude weiter unten zeigt dieselbe Vorschau, öffnet sich aber nur für den Eigentümer.`,
  `> 💡 Alle Inhalte der Wissensseite an einem Ort: was heute online steht, was neu dazukommt und welche Themen wir vorschlagen. Stand: ${datum(STAND)}.`,
  liste([
    `Vorschau der neuen Gestaltung: ${ARTEFAKT ? `[Blog-Vorschlag ansehen](${ARTEFAKT})` : 'folgt'}`,
    `Heutige Seite: [carcare-center.de/autoaufbereitung-wissen](${LIVE}/autoaufbereitung-wissen)`,
  ]),
  '## Aktuelle Inhalte',
  `| Artikel | Thema | Lesezeit | Zuletzt geändert |\n| --- | --- | --- | --- |\n${knowledgeArticles.map((a) => `| ${z(a.cardTitle)} | ${z(a.category)} | ${z(a.readTime)} | ${datum(ZUSATZ[a.slug].stand)} |`).join('\n')}`,
  uebersicht,
  knowledgeArticles.map(artikel),
  gleich,
  '---',
  '## Neue Inhalte',
  'Hier kommt jeder neue Artikel dazu, sobald er geschrieben ist.',
  muster,
  entwuerfe,
  '---',
  '## Vorschläge für neue Artikel',
  z(`${THEMEN.length} Themen in drei Schritten. Mit den heutigen sieben Artikeln wären es ${THEMEN.length + knowledgeArticles.length}. Wie oft danach gesucht wird, zeigt erst die Google Search Console.`),
  [1, 2, 3].map(welle),
  '### Vorher mit der Werkstatt klären',
  [
    // Die genauen Fragen stehen nur im Hub, dieses Repo ist öffentlich. Beim Ersetzen der Hub-Seite dort übernehmen.
    '- [ ] **Felgen:** Eigenes Verfahren beschreiben und fachlich freigeben.',
    '- [ ] **Hagel:** Ablauf der Abrechnung mit der Versicherung bestätigen, mit und ohne Werkstattbindung.',
    '- [ ] **Recht:** Welche Kanzlei liest die acht Themen aus dem zweiten Schritt gegen?',
    '- [ ] **Fachtexte:** Wer in der Werkstatt gibt Karosserie, Lack und Aufbereitung frei?',
  ].join('\n'),
)}\n`;

const ziel = path.join(WURZEL, 'docs/blog-redesign/hub-notizseite.md');
writeFileSync(ziel, seite);
console.log(`${path.relative(WURZEL, ziel)}: ${seite.length.toLocaleString('de-DE')} Zeichen, ${seite.split('\n').length} Zeilen, ${(seite.match(/<details>/g) ?? []).length} Aufklapper`);
