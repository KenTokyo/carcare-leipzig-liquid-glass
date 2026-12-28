// Block „Wie tief ist der Kratzer?“. Das Bild wird schon beim Bauen gezeichnet, das Skript übernimmt danach.
import { t, symbol } from './hilfen.mjs';
import { FARBEN, STUFEN, stufeZu, zeichne } from '../skript/lackschnitt.js';

const MARKEN = [[6, 'Waschspur'], [50, 'Bis zur Farbe'], [78, 'Bis zum Füller'], [120, 'Bis aufs Blech']];
const START = 27;

/** `ort` = Ansicht, in der der Block steht: Zeigt eine Stufe auf genau diesen Artikel, entfällt ihr Verweis. */
export const lackschnitt = (id, { ebene = 'h2', klasse = '', ort = '' } = {}) => {
  const s = stufeZu(START);
  const h = Number(ebene.slice(1));
  return `<section class="block block--tief schnitt ${klasse}" id="${id}" data-schnitt data-neu aria-labelledby="${id}-titel">
  <div class="schnitt-kopf">
    <${ebene} id="${id}-titel">Wie tief ist der Kratzer?</${ebene}>
    <p>${t('Ziehen Sie den Regler. Der Schnitt zeigt im Maßstab, welche Schicht getroffen ist und was dann hilft.')}</p>
  </div>
  <div class="schnitt-bild">
    <svg class="schnitt-svg" viewBox="0 0 520 320" role="img" aria-label="Schnitt durch den Lackaufbau eines Autos: Klarlack, Basislack, Füller, Grundierung und Blech, mit einem Kratzer in einstellbarer Tiefe">${zeichne({ b: 520, h: 320, tiefe: START, farbe: FARBEN[0].wert, marke: id })}</svg>
  </div>
  <div class="schnitt-regler">
    <div class="schnitt-zeile"><label for="${id}-tiefe">Kratzertiefe</label><output for="${id}-tiefe" data-wert>${t(`${START} µm`)}</output></div>
    <input type="range" id="${id}-tiefe" min="0" max="125" step="1" value="${START}" style="--anteil:${(START / 125) * 100}%">
    <div class="schnitt-marken" role="group" aria-label="Beispiele für Kratzertiefen">${MARKEN.map(([tiefe, name]) => `<button type="button" data-tiefe="${tiefe}" aria-pressed="${stufeZu(tiefe).id === s.id}">${name}</button>`).join('')}</div>
  </div>
  <div class="schnitt-ergebnis" aria-live="polite">
    <h${h + 1} data-titel>${t(s.titel)}</h${h + 1}>
    <p data-text>${t(s.text)}</p>
    <a class="link" data-link href="#${s.ziel}"${s.ziel === ort ? ' hidden' : ''}><span>${t(s.link)}</span>${symbol('arrow-right', 18)}</a>
  </div>
  <div class="schnitt-fuss">
    <div class="schnitt-farben" role="group" aria-label="Lackfarbe wählen">${FARBEN.map((f, i) => `<button type="button" data-farbe="${f.wert}" aria-label="${f.name}" aria-pressed="${i === 0}" style="--f:${f.wert}"></button>`).join('')}</div>
    <button type="button" class="schalter" data-haar aria-pressed="false">Mit einem Haar vergleichen</button>
    <p class="quelle">${t('Schichtdicken nach dem Merkblatt der Deutschen Kommission für Lack und Karosserieinstandsetzung, 2025. Blech gekürzt.')}</p>
  </div>
</section>`;
};

/** Für Suche und Texte-Ansicht: alle Stufen als reiner Text. */
export const STUFENTEXT = STUFEN.map((s) => `${s.titel}: ${s.text}`);
