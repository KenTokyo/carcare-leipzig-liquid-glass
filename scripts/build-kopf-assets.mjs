// Bilder der Marke für Seitenkopf und Fußzeile. Aufruf: `npm run kopf-assets` (nur nötig, wenn sich das Logo ändert).
//
// 1. Wortmarke `carcare-center-wordmark-927.webp`: Die Vorlage ist 3711 × 1205 px groß und 86 KB schwer, der Seitenkopf zeigt
//    sie höchstens 114 px breit, und sie lädt auf jeder Seite der Website mit, vor dem Inhalt. Verkleinert wird sie hier so,
//    wie der Browser es selbst täte: zweimal halbiert, immer vier Bildpunkte zu einem. Nur dann sieht der Schriftzug aus wie
//    vorher (gemessen in sechs Fenstern: höchstens 23 von 255 Stufen Unterschied; mit `resize` auf 480 px war „Center“ am
//    Rechner merklich blasser). Verlustfrei, weil Schrift mit harten Kanten und Transparenz sonst Artefakte zeigt.
// 2. Standbild `carcare-center-mark-standbild.webp`: das erste Bild des Logo-Videos. Es steht da, solange das Video lädt, und
//    im Wissensbereich, bis die App übernimmt (lib/erstaufbau.ts). Aufgenommen in Chrome und nicht mit ffmpeg, denn beide
//    rechnen die Farben des Videos etwas anders um, und der Wechsel zum laufenden Video soll nicht zu sehen sein.
import { readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import sharp from 'sharp';

const datei = (name) => resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public/assets', name);
const kb = (name) => `${(statSync(datei(name)).size / 1024).toFixed(1)} KB`;

const WORT = 'carcare-center-wordmark.png';
const WORT_KLEIN = 'carcare-center-wordmark-927.webp';
/** Vier Bildpunkte zu einem. Farben zählen nach ihrer Deckkraft, sonst zöge der durchsichtige Rand die Schrift ins Helle. */
const halbiere = ({ data, info }) => {
  const width = info.width >> 1, height = info.height >> 1;
  const neu = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const vier = [0, 4, info.width * 4, info.width * 4 + 4].map((d) => (2 * y * info.width + 2 * x) * 4 + d);
    const deckung = vier.reduce((s, p) => s + data[p + 3], 0);
    for (let k = 0; k < 3; k += 1) neu[(y * width + x) * 4 + k] = deckung ? Math.round(vier.reduce((s, p) => s + data[p + k] * data[p + 3], 0) / deckung) : 0;
    neu[(y * width + x) * 4 + 3] = Math.round(deckung / 4);
  }
  return { data: neu, info: { width, height, channels: 4 } };
};
const wort = halbiere(halbiere(await sharp(datei(WORT)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })));
await sharp(wort.data, { raw: wort.info }).webp({ lossless: true, effort: 6 }).toFile(datei(WORT_KLEIN));
console.log(`[kopf-assets] Wortmarke ${kb(WORT)} -> ${kb(WORT_KLEIN)}`);

const VIDEO = 'carcare-center-mark-animated.mp4';
const STANDBILD = 'carcare-center-mark-standbild.webp';
const browser = await puppeteer.launch({ headless: true });
try {
  const [seite] = await browser.pages();
  const bild = await seite.evaluate(async (quelle) => {
    const video = document.createElement('video');
    video.muted = true;
    video.src = quelle;
    document.body.append(video); // Ein loses Video zeichnet Chrome nicht, das Standbild wäre leer.
    await new Promise((fertig, fehler) => { video.requestVideoFrameCallback(fertig); video.onerror = () => fehler(new Error('Das Logo-Video lässt sich nicht lesen')); });
    const flaeche = document.createElement('canvas');
    flaeche.width = video.videoWidth;
    flaeche.height = video.videoHeight;
    flaeche.getContext('2d').drawImage(video, 0, 0);
    return flaeche.toDataURL('image/png').split(',')[1];
  }, `data:video/mp4;base64,${readFileSync(datei(VIDEO)).toString('base64')}`);
  const vorlage = sharp(Buffer.from(bild, 'base64'));
  if ((await vorlage.stats()).channels[0].stdev < 20) throw new Error('Das Standbild ist leer');
  const { width, height } = await vorlage.webp({ quality: 95, effort: 6, smartSubsample: true }).toFile(datei(STANDBILD));
  console.log(`[kopf-assets] Standbild ${width} × ${height} px, ${kb(STANDBILD)}`);
} finally {
  await browser.close();
}
