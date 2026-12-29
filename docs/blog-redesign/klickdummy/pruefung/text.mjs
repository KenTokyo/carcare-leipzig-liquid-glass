// TEXT: aller sichtbarer Text der Ansichten und des Rahmens gegen die Regeln des Lektorats (scripts/lib/lektorat-pruefung.mjs).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pruefe } from '../../../../scripts/lib/lektorat-pruefung.mjs';
import { WURZEL, mitSeite, oeffne } from './dienst.mjs';

const sammle = (ort) => {
  const texte = [];
  const jeBlock = new Map();
  document.querySelectorAll('main, [data-ortszeile]').forEach((wurzel) => {
    const gang = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    while (gang.nextNode()) {
      const el = gang.currentNode.parentElement;
      if (el.closest('script, style')) continue;
      let block = el;
      while (block.parentElement && block.tagName !== 'text' && (/^(inline|contents)$/.test(getComputedStyle(block).display) || (getComputedStyle(block).display === 'inline-block' && block.closest('h1, h2, h3') && !/^H\d$/.test(block.tagName)))) block = block.parentElement;
      jeBlock.set(block, (jeBlock.get(block) ?? '') + gang.currentNode.data);
    }
  });
  jeBlock.forEach((roh) => { const text = roh.replace(/[ \n\t]+/g, ' ').trim(); if (text) texte.push({ ort, text }); });
  document.querySelectorAll('main :is([aria-label], [alt], [aria-valuetext])').forEach((e) => ['aria-label', 'alt', 'aria-valuetext'].forEach((m) => { const text = e.getAttribute(m); if (text) texte.push({ ort: `${ort}, ${m}`, text }); }));
  return texte;
};

export const textePruefen = async ({ ansichten, funde }) => mitSeite({ breite: 1440, hoehe: 900, fehler: funde.Browser }, async (seite) => {
  const texte = [];
  for (const a of ansichten) { await oeffne(seite, a); texte.push(...await seite.evaluate(sammle, a)); }
  const rahmen = readFileSync(path.join(WURZEL, 'docs/blog-redesign/klickdummy/buehne/buehne.html'), 'utf8').replace(/<(style|script|svg)[\s\S]*?<\/\1>/g, '');
  rahmen.split(/<\/?(?:li|p|h2|button|div|title)[^>]*>/).map((t) => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).filter((t) => t.length > 3 && !t.startsWith('<')).forEach((text) => texte.push({ ort: 'Rahmen', text }));
  const treffer = pruefe(texte).filter((x) => x.art === 'K');
  funde.Text.push(...treffer.map((x) => `${x.ort}: ${x.regel} … ${x.ausschnitt}`));
  const strich = /\s[\u2012-\u2015]\s|\s-\s/;
  texte.filter((x) => strich.test(x.text.replaceAll(/0341[\s\u00a0]-[\s\u00a0]261/g, ''))).forEach((x) => funde.Text.push(`${x.ort}: Gedankenstrich … ${x.text.slice(0, 90)}`));
  texte.filter((x) => /CarCare(?!\s+Center)/.test(x.text)).forEach((x) => funde.Text.push(`${x.ort}: „CarCare“ allein … ${x.text.slice(0, 90)}`));
  return texte.length;
});
