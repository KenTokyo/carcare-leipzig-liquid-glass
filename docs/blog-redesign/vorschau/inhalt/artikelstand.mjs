// STAND DER ARTIKEL, MIT DEM DIE ENTWÜRFE GEZEIGT WURDEN (bis 2026-12-29). Texte kommen weiter aus data/knowledgeArticles.ts.
// Die Website hat seit Phase 8 neue Adressen (/wissen), gemessene statt geschätzte Lesezeiten und eine andere Ordnung
// (data/wissen/). Was sie dafür abgegeben hat, steht hier, damit sich Entwurf und Klick-Dummy unverändert bauen lassen.
import { knowledgeArticles as heute } from '../../../../data/knowledgeArticles.ts';

const LESEZEIT = {
  'was-ist-autoaufbereitung': '6 Min.', innenaufbereitung: '7 Min.', lackaufbereitung: '8 Min.', 'leasingrueckgabe-vorbereiten': '7 Min.',
  'dellen-ohne-lackieren-entfernen': '7 Min.', 'spot-repair': '6 Min.', farbtongenauigkeit: '6 Min.',
};
const THEMA = {
  'was-ist-autoaufbereitung': 'Grundlagen', innenaufbereitung: 'Innenraum', lackaufbereitung: 'Lackpflege', 'leasingrueckgabe-vorbereiten': 'Werterhalt',
  'dellen-ohne-lackieren-entfernen': 'Smart Repair', 'spot-repair': 'Smart Repair', farbtongenauigkeit: 'Smart Repair',
};

export const knowledgeArticles = heute
  .filter((a) => LESEZEIT[a.slug])
  .map((a) => ({ ...a, path: `/autoaufbereitung-wissen/${a.slug}`, category: THEMA[a.slug], readTime: LESEZEIT[a.slug] }));

export const knowledgeCategories = [
  { id: 'grundlagen', title: 'Grundlagen & Pflege', description: 'Was Autoaufbereitung leistet, wie Innenraum und Lack fachgerecht gepflegt werden und wo die Grenzen liegen.', articleSlugs: ['was-ist-autoaufbereitung', 'innenaufbereitung', 'lackaufbereitung'] },
  { id: 'werterhalt', title: 'Werterhalt & Leasing', description: 'Wissenswertes zu Leasingrückgabe, Aufbereitung vor dem Verkauf und sinnvoller Vorbereitung vor Bewertung oder Übergabe.', articleSlugs: ['leasingrueckgabe-vorbereiten'] },
  { id: 'smart-repair', title: 'Smart Repair & kleine Schäden', description: 'Einordnung kleiner Dellen, Lackspuren und reparaturnaher Themen, die vor Rückgabe oder Verkauf wichtig werden.', articleSlugs: ['dellen-ohne-lackieren-entfernen', 'spot-repair', 'farbtongenauigkeit'] },
];
