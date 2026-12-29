// Vier Fragen (Fragenlauf.tsx). Links verändert sich das Blech unter der Lichtleiste mit jeder Antwort; bei guten
// Voraussetzungen wird die Delle am Ende in Schritten herausgedrückt.
import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { artikelVon } from '../../../data/wissen/bereiche';
import { DELLENCHECK, type Dellenergebnis } from '../../../data/wissen/werkzeuge';
import { RUHIG } from '../grund/Auftritt';
import Fragenlauf, { type Antworten } from './Fragenlauf';
import { zeichneBlech, type Blech } from './lichtlinien';

const { fragen: FRAGEN, ergebnis: ERGEBNIS } = DELLENCHECK;
const URZUSTAND: Blech = { tiefe: 1, radius: 0.24, kante: 0, riss: 0 };

const zustand = (a: Antworten): Blech => ({
  tiefe: a.form === false ? 1.5 : 1, radius: a.form === false ? 0.32 : 0.24, kante: a.lage === false ? 1 : 0, riss: a.lack === false ? 1 : 0,
});

const Lichtleiste = ({ antworten, gut }: { antworten: Antworten; gut: boolean }) => {
  const flaeche = useRef<HTMLCanvasElement>(null);
  const jetzt = useRef<Blech>({ ...URZUSTAND });
  const male = () => {
    const el = flaeche.current;
    if (!el) return;
    const mass = Math.min(2, window.devicePixelRatio || 1);
    const b = el.clientWidth, h = el.clientHeight;
    if (el.width !== Math.round(b * mass) || el.height !== Math.round(h * mass)) { el.width = Math.round(b * mass); el.height = Math.round(h * mass); }
    const c = el.getContext('2d')!;
    c.setTransform(mass, 0, 0, mass, 0, 0);
    zeichneBlech(c, b, h, jetzt.current);
  };
  useEffect(() => {
    const waechter = new ResizeObserver(male);
    waechter.observe(flaeche.current!);
    return () => waechter.disconnect();
  }, []);
  useEffect(() => {
    const von = { ...jetzt.current };
    const nach = zustand(antworten);
    const mische = (p: number) => { (Object.keys(nach) as (keyof Blech)[]).forEach((k) => { jetzt.current[k] = von[k] + (nach[k] - von[k]) * p; }); male(); };
    const lauf = animate(0, 1, { duration: 0.7, ease: RUHIG, onUpdate: mische });
    // Gedrückt wird in kleinen Schritten von innen, nicht in einem Zug.
    const drueckt = gut ? animate(1, [1, 0.74, 0.74, 0.46, 0.46, 0.2, 0.2, 0], { duration: 3.1, delay: 0.95, times: [0, 0.13, 0.25, 0.4, 0.53, 0.68, 0.8, 1], ease: 'easeInOut', onUpdate: (t) => { jetzt.current.tiefe = nach.tiefe * t; male(); } }) : null;
    return () => { lauf.stop(); drueckt?.stop(); };
  }, [antworten, gut]);
  return <canvas ref={flaeche} role="img" aria-label="Lichtstreifen auf dem Blech, an der Delle verbogen" className="block h-full w-full" />;
};

/** Ein Lackschaden entscheidet zuerst. Alles andere macht es nur schwieriger. */
const auswerten = (a: Antworten): Dellenergebnis => (a.lack === false ? 'lack' : Object.values(a).every(Boolean) ? 'gut' : 'grenze');
const ergebnisse = () => ERGEBNIS.map((e) => {
  const weg = e.id === 'lack' ? artikelVon('spot-repair') : null;
  return { ...e, weg: weg && { name: weg.cardTitle, href: weg.path } };
});

const Dellencheck = ({ schluessel }: { schluessel: string }) => (
  <Fragenlauf
    schluessel={schluessel} titel={DELLENCHECK.titel} text={DELLENCHECK.text} fragen={FRAGEN} ergebnisse={ergebnisse()} auswerten={auswerten} knopf="Delle zeigen"
    bild={({ antworten, gut }) => <Lichtleiste antworten={antworten} gut={gut} />}
  />
);

export default Dellencheck;
