// FOTOS: Zeigt der leichte Ausschnitt fürs Handy (AVIF) dasselbe wie das WebP, das bis zum 2026-12-29 auch das Handy lud?
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { SEITENFOTOS } from '../../../data/seitenfotos';

/** Fenster eines Handys, Breite zu Höhe. */
const FENSTER = 393 / 780;
/** So breit kann ein Fenster das Foto brauchen, für das der Browser den Ausschnitt nimmt (`HOCHKANT_FENSTER`, data/seitenfotos.ts). */
const BREITESTES = 0.84;

/** Was das Handy davon zeigt: Das Foto ist so hoch wie das Fenster, mittig oder am rechten Rand. */
const imFenster = async (datei, rechts) => {
  const { width, height } = await sharp(datei).metadata();
  const breite = Math.round(height * FENSTER);
  const punkte = await sharp(datei).extract({ left: rechts ? width - breite : Math.round((width - breite) / 2), top: 0, width: breite, height }).resize(200, 397, { fit: 'fill' }).removeAlpha().raw().toBuffer();
  return { punkte, verhaeltnis: width / height, kb: fs.statSync(datei).size / 1000 };
};

/** Mittlerer Abstand je Farbwert (0 bis 255). Dieselbe Aufnahme in zwei Formaten liegt bei rund 2, ein anderes Motiv bei über 20. */
export async function fotos({ ordner, funde, zeilen, liste = SEITENFOTOS }) {
  const werte = await Promise.all(liste.map(async ({ bild, hochkant, rechts }) => {
    const name = path.basename(hochkant);
    const [webp, avif] = [bild, hochkant].map((d) => path.join(ordner, d));
    if (!fs.existsSync(avif)) { funde.push(`${name} fehlt. npm run handyfotos`); return null; }
    const [a, w] = await Promise.all([avif, webp].map((d) => imFenster(d, rechts)));
    const abstand = a.punkte.reduce((s, x, i) => s + Math.abs(x - w.punkte[i]), 0) / a.punkte.length;
    if (abstand > 5) funde.push(`${name} zeigt nicht denselben Ausschnitt wie ${path.basename(webp)} (Abstand ${abstand.toFixed(1)}). npm run handyfotos`);
    if (a.verhaeltnis < BREITESTES) funde.push(`${name} ist zu schmal (${a.verhaeltnis.toFixed(2)} statt mindestens ${BREITESTES}), breite Handys zeigten es vergrößert`);
    if (a.kb > w.kb * 0.7) funde.push(`${name} ist mit ${Math.round(a.kb)} KB kaum leichter als das WebP mit ${Math.round(w.kb)} KB`);
    return { abstand, a: a.kb, w: w.kb };
  }));
  const da = werte.filter(Boolean);
  const spanne = (feld) => `${Math.round(Math.min(...da.map((x) => x[feld])))} bis ${Math.round(Math.max(...da.map((x) => x[feld])))}`;
  if (da.length) zeilen.push(`${da.length} Fotos fürs Handy: ${spanne('a')} statt ${spanne('w')} KB, größter Abstand ${Math.max(...da.map((x) => x.abstand)).toFixed(1)}`);
}
