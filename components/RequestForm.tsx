import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BriefcaseBusiness, Building2, CalendarClock, CheckCircle2, Send } from 'lucide-react';
import { terminLeistungen } from '../data/leistungsauswahl';
import { zusatzleistungen } from '../data/zusatzleistungen';
import { abgewaehlteZusaetze, bereinigteZusaetze } from '../data/zusatzregeln';
import { ANDERES_MODELL } from '../data/fahrzeugmarken';
import { HONIGTOPF, KONTAKT_POSTFACH } from '../data/anfrageSchema';
import { useVersandBereitschaft } from '../hooks/useVersandBereitschaft';
import { schadenFelder, sichtbareFelder } from '../data/schadenFelder';
import SchadenFelder from './formulare/SchadenFelder';
import TerminFelder from './formulare/TerminFelder';
import GeschaeftskundenFelder from './formulare/GeschaeftskundenFelder';
import BewerbungFelder from './formulare/BewerbungFelder';
import type { FormFieldsByKind } from './formulare/felder';
import { RequestFormKind } from '../types';
import { standSchon } from '../lib/erstaufbau';

interface RequestFormProps {
  kind: RequestFormKind;
  /**
   * Vorausgewaehlte Leistung fuer die Termin-Variante (Backlog 1.19). Kommt vom
   * Anfrage-Dialog, der sie aus der aufrufenden Seite ableitet
   * (`data/leistungsauswahl.ts`). Ohne Angabe bleibt das Feld auf „Bitte waehlen".
   */
  vorauswahl?: string;
}

const initialState: FormFieldsByKind = {
  // Aus der Feldliste abgeleitet — ein gestrichenes Feld verschwindet damit auch hier.
  schaden: Object.fromEntries(schadenFelder.map((f) => [f.id, ''])),
  termin: { name: '', phone: '', email: '', marke: '', modell: '', modellFrei: '', service: '', zusatzleistungen: [], preferredDate: '', description: '' },
  business: { company: '', contact: '', phone: '', email: '', partnerType: '', description: '' },
  bewerbung: { name: '', email: '', phone: '', position: '', description: '' },
};

const headlineByKind: Record<RequestFormKind, { icon: React.ReactNode; eyebrow: string; title: string; subtitle: string }> = {
  schaden: {
    icon: <AlertTriangle size={14} />,
    eyebrow: 'Schaden melden',
    title: 'Unfall- oder Hagelschaden direkt melden.',
    subtitle: 'Name, Fahrzeug, Schadenart, Versicherung und Bilder helfen uns bei der schnellen Ersteinschätzung.',
  },
  termin: {
    icon: <CalendarClock size={14} />,
    eyebrow: 'Aufbereitungstermin',
    title: 'Aufbereitungstermin anfragen.',
    subtitle: 'Nennen Sie Fahrzeug, gewünschte Leistung und Wunschtermin. Wir melden uns persönlich zurück.',
  },
  business: {
    icon: <Building2 size={14} />,
    eyebrow: 'Geschäftskunden',
    title: 'Geschäftskundenanfrage stellen.',
    subtitle: 'Für Autohäuser, Fuhrparks, Versicherungen und Versicherungsagenturen mit strukturierten Abläufen.',
  },
  bewerbung: {
    icon: <BriefcaseBusiness size={14} />,
    eyebrow: 'Bewerbung',
    title: 'Bewerbung senden.',
    subtitle: 'Name, Kontakt und ein paar Sätze zu Ihrer Erfahrung genügen. Lebenslauf und Zeugnisse können Sie anhängen, müssen aber nicht.',
  },
};

/**
 * Frischer Startwert je Variante.
 *
 * BEWUSST EINE KOPIE: `initialState` ist eine Vorlage, kein Zustand. Seit `termin` ein
 * Array fuehrt (`zusatzleistungen`), waere die geteilte Referenz zwischen zwei
 * gleichzeitig sichtbaren Formularen — Kontaktseite und Anfrage-Dialog — dieselbe Liste.
 * Bei reinen Zeichenketten fiel das nie auf, weil jede Aenderung ohnehin ein neues
 * Objekt erzeugt hat.
 */
const startwerte = (kind: RequestFormKind, vorauswahl?: string) => {
  const werte = structuredClone(initialState[kind]);
  // Vorauswahl gilt nur fuer die Termin-Variante und nur, wenn die Leistung existiert.
  // Ein unbekannter Wert wuerde das <select> auf einen Zustand setzen, den es nicht
  // anzeigen kann — das Feld saehe leer aus, waere aber belegt.
  const istLeistung = Boolean(vorauswahl) && terminLeistungen.some((l) => l.id === vorauswahl);
  if (kind === 'termin' && vorauswahl && istLeistung) {
    const termin = werte as FormFieldsByKind['termin'];
    termin.service = vorauswahl;
    // Eine Versiegelung als Leistung (6.6, seit 2026-10-03) bringt ihr Kaestchen fest angehakt mit: dieselbe Regel wie
    // beim Waehlen in der Liste (`bereinigteZusaetze`). Bei einem Paket bleibt die Liste leer.
    termin.zusatzleistungen = bereinigteZusaetze(vorauswahl, []);
  }
  // Seit 2026-09-28 kann die Vorauswahl auch eine ZUSATZLEISTUNG sein (Preiskachel „Felgenintensivreinigung“):
  // Dann ist ihr Kaestchen angehakt und die Leistung bleibt offen — ob Paket oder „Nur Zusatzleistungen“,
  // entscheidet der Kunde. Ohne Leistung sperrt keine Buchungsregel (6.7, data/zusatzregeln.ts); das Kaestchen nennt
  // nur seine Bedingung. AUSNAHME Keramik und Nano (6.6, vom 28.09. bis 02.10. und seit 2026-10-03 wieder): Ihre ID ist
  // auch eine Leistung, also waehlt ihre Kachel oben die Leistung vor, und das Kaestchen kommt fest angehakt mit.
  if (kind === 'termin' && vorauswahl && !istLeistung && zusatzleistungen.some((z) => z.id === vorauswahl)) {
    (werte as FormFieldsByKind['termin']).zusatzleistungen = [vorauswahl];
  }
  // Bei der Schadenmeldung belegt die Vorauswahl die Schadenart (R8): Wer von
  // `/felgenreparatur-leipzig` kommt, findet „Felgenschaden" gewaehlt. Den
  // KOSTENTRAEGER setzt die Herkunftsseite bewusst NICHT — ein Bordsteinschaden
  // kann Kasko sein, und eine falsche Vorauswahl sieht aus wie eine Entscheidung
  // des Nutzers und wird deshalb nicht korrigiert.
  const schadenarten = schadenFelder.find((f) => f.id === 'incident')?.optionen ?? [];
  if (kind === 'schaden' && vorauswahl && schadenarten.some((o) => o.id === vorauswahl)) {
    (werte as Record<string, string>).incident = vorauswahl;
  }
  return werte;
};

/**
 * Titel je Variante, abgeleitet aus derselben Quelle wie die sichtbare Ueberschrift.
 * Der Anfrage-Dialog braucht ihn fuer sein `aria-label` — ohne diesen Export haette er
 * einen zweiten Titelsatz gefuehrt, der beim naechsten Textwechsel auseinanderlaeuft.
 */
export const formularTitel = Object.fromEntries(
  Object.entries(headlineByKind).map(([art, kopf]) => [art, kopf.title])
) as Record<RequestFormKind, string>;

/** Datei als Base64 ohne `data:`-Vorsatz — so erwartet sie `api/anfrage.ts` (Backlog 5.29). */
const alsBase64 = (datei: File) =>
  new Promise<string>((ok, fehler) => {
    const leser = new FileReader();
    leser.onload = () => ok(String(leser.result).split(',')[1] ?? '');
    leser.onerror = () => fehler(leser.error);
    leser.readAsDataURL(datei);
  });

const RequestFormInhalt: React.FC<RequestFormProps> = ({ kind, vorauswahl }) => {
  const [values, setValues] = useState(() => startwerte(kind, vorauswahl));
  const [submitted, setSubmitted] = useState(false);
  const { ready: bereit, disable: versandDeaktivieren } = useVersandBereitschaft();
  const [sendet, setSendet] = useState(false);
  /** Vorgangsnummer aus der Antwort des Servers. Nur gesetzt, wenn wirklich gesendet wurde. */
  const [vorgang, setVorgang] = useState<string | null>(null);
  const [fehler, setFehler] = useState<string | null>(null);
  /** Honigtopf. Fuer Menschen unsichtbar, Formularroboter fuellen ihn aus. */
  const [honigtopf, setHonigtopf] = useState('');
  /** Anhaenge der Bewerbung (5.29) und wie viele davon tatsaechlich mitgingen — fuer die Bestaetigung. */
  const [anhaenge, setAnhaenge] = useState<File[]>([]);
  const [gesendeteAnhaenge, setGesendeteAnhaenge] = useState(0);
  /** Beim letzten Leistungswechsel herausgefallene Zusatzleistungen (6.7) — der Hinweis in `TerminFelder`. */
  const [abgewaehlt, setAbgewaehlt] = useState<ReturnType<typeof abgewaehlteZusaetze>>([]);

  const versandMoeglich = bereit;
  // Seit 6.13 aus `KONTAKT_POSTFACH` (data/anfrageSchema.ts) — Bewerbungen nennen bewerbung@carcare-center.de.
  const kontaktMail = KONTAKT_POSTFACH[kind];
  const unterlagen = kind === 'bewerbung' || kind === 'business';
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    // Neue Leistung: Was dabei herausfaellt, nennt das Formular (6.7). Aus `values` des Renders, der das Ereignis
    // ausgeloest hat — dieselben Werte, die der Aktualisierer unten als `prev` bekommt (ein Ereignis, eine Aenderung).
    if (kind === 'termin' && e.target.name === 'service') {
      setAbgewaehlt(abgewaehlteZusaetze(e.target.value, (values as FormFieldsByKind['termin']).zusatzleistungen ?? []));
    }
    setValues((prev) => {
      const naechste = { ...prev, [e.target.name]: e.target.value };
      // Neue Leistung gewaehlt: Zusatzleistungen, die dazu nicht buchbar sind, fallen heraus (5.20/6.7,
      // Regeln in data/zusatzregeln.ts). Das Kaestchen ist dann gesperrt — mitgeschickt wuerde es sonst trotzdem.
      // Ist die neue Leistung eine Versiegelung (6.6, seit 2026-10-03), kommt ihr Kaestchen fest angehakt hinzu.
      // Neue Marke: Modell und Freitext gehoeren zur alten Marke und fallen weg. Anderes Modell abgewaehlt:
      // Der Freitext dazu faellt weg — sonst stuende in der Mail ein Modell, das der Kunde zurueckgenommen hat.
      if (kind === 'termin' && e.target.name === 'marke') return { ...naechste, modell: '', modellFrei: '' } as never;
      if (kind === 'termin' && e.target.name === 'modell' && e.target.value !== ANDERES_MODELL) return { ...naechste, modellFrei: '' } as never;
      if (kind === 'termin' && e.target.name === 'service') {
        const termin = naechste as FormFieldsByKind['termin'];
        return { ...termin, zusatzleistungen: bereinigteZusaetze(termin.service, termin.zusatzleistungen ?? []) } as never;
      }
      // Ausgeblendete Felder verlieren ihren Wert. Sonst stuende eine Schadennummer in
      // der Mail, obwohl der Absender am Ende „Ich selbst" gewaehlt hat — die Werkstatt
      // laese eine Angabe, die der Kunde zurueckgenommen hat.
      if (kind !== 'schaden') return naechste as never;
      const werte = naechste as Record<string, string>;
      const sichtbar = new Set(sichtbareFelder(werte).map((f) => f.id));
      for (const feld of schadenFelder) if (!sichtbar.has(feld.id)) werte[feld.id] = '';
      return werte as never;
    });
  };

  /** Mehrfachauswahl: an- und abwaehlen, ohne die uebrigen Felder anzufassen. */
  const handleZusatzleistung = (id: string, aktiv: boolean) => {
    // Wer selbst ein Kaestchen anfasst, hat den Hinweis zur letzten Abwahl gesehen — er wuerde sonst veralten.
    setAbgewaehlt([]);
    setValues((prev) => {
      const termin = prev as FormFieldsByKind['termin'];
      const bisher = termin.zusatzleistungen ?? [];
      const neu = aktiv ? [...bisher, id] : bisher.filter((eintrag) => eintrag !== id);
      return { ...prev, zusatzleistungen: bereinigteZusaetze(termin.service ?? '', neu) } as never;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Zweite Sperre neben dem inaktiven Knopf: faengt das Absenden per Eingabetaste
    // und ein spaeter versehentlich geaendertes `disabled`. Ohne bestaetigten Versand
    // gibt es keine Bestaetigung.
    if (!versandMoeglich || sendet) return;
    setSendet(true);
    setFehler(null);
    try {
      const mitAnhang = kind === 'bewerbung' && anhaenge.length > 0;
      const dateien = mitAnhang
        ? await Promise.all(anhaenge.map(async (datei) => ({ name: datei.name, daten: await alsBase64(datei) })))
        : undefined;
      const antwort = await fetch('/api/anfrage', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ art: kind, daten: { ...values, [HONIGTOPF]: honigtopf }, ...(dateien ? { anhaenge: dateien } : {}) }),
        signal: AbortSignal.timeout(35_000),
      });
      const inhalt = await antwort.json().catch(() => ({}));
      if (!antwort.ok) {
        // Die Funktion liefert bei 503 mit, dass sie nicht eingerichtet ist. Dann ist
        // der Knopf ab sofort gesperrt statt bei jedem Versuch erneut zu scheitern.
        if (antwort.status === 503) {
          versandDeaktivieren();
        }
        setFehler(
          inhalt?.fehler ??
            `Die Anfrage konnte nicht versendet werden. Bitte rufen Sie uns an oder schreiben Sie direkt an ${kontaktMail}.`
        );
        return;
      }
      if (inhalt?.ok !== true || typeof inhalt?.vorgang !== 'string') {
        setFehler('Der Versand wurde nicht bestätigt. Bitte kontaktieren Sie uns direkt per E-Mail.');
        return;
      }
      setVorgang(inhalt.vorgang);
      setGesendeteAnhaenge(mitAnhang ? anhaenge.length : 0);
      setSubmitted(true);
    } catch {
      setFehler(
        'Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung, oder rufen Sie uns unter 0341 - 261 77 90 an.'
      );
    } finally {
      setSendet(false);
    }
  };

  const head = headlineByKind[kind];

  return (
    <motion.div
      key={kind}
      data-auftritt={`formular-${kind}`}
      initial={standSchon(`formular-${kind}`) ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl border border-gray-100 bg-gray-50/70 p-6 md:p-10"
    >
      <div className="mb-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5">
          <span className="text-blue-600">{head.icon}</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-700">{head.eyebrow}</span>
        </div>
        <h3 className="mb-3 text-2xl font-bold leading-tight text-gray-950 md:text-3xl">{head.title}</h3>
        <p className="text-sm leading-relaxed text-gray-600 md:text-base">{head.subtitle}</p>
      </div>

      {submitted && versandMoeglich ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white">
            <CheckCircle2 size={24} />
          </div>
          <h4 className="mb-2 text-lg font-bold text-gray-950">
            {kind === 'bewerbung' ? 'Bewerbung übermittelt.' : 'Anfrage übermittelt.'}
          </h4>
          <p className="text-sm leading-relaxed text-gray-600">
            Vielen Dank, wir melden uns zeitnah bei Ihnen. Bei dringenden Anliegen erreichen Sie uns telefonisch unter
            <span className="font-semibold text-gray-950"> 0341 - 261 77 90</span>.
          </p>

          {/*
            VORGANGSNUMMER UND DER WEG FUER DIE ANHAENGE (Backlog R9).
            Solange Dateien nicht mitgesendet werden koennen, waere ein Uploadfeld eine
            Luege: Wer drei Fotos seines Schadens anhaengt und absendet, glaubt, den
            Schaden mit Beleg gemeldet zu haben. Das Feld ist deshalb entfernt, und an
            seine Stelle tritt ein Weg, der heute funktioniert — vorbereitete Mail mit
            der Vorgangsnummer im Betreff, der Absender haengt nur noch die Dateien an.

            Die Nummer kommt vom Server und NUR bei tatsaechlichem Versand. Eine Nummer
            fuer einen Vorgang, den es nicht gibt, waere dasselbe Muster wie eine
            Erfolgsmeldung ohne Versand.
          */}
          {vorgang && (
            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5 text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-600">Ihre Vorgangsnummer</p>
              <p className="mt-1 font-mono text-lg font-bold tracking-wide text-gray-950">{vorgang}</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {kind === 'bewerbung'
                  ? gesendeteAnhaenge > 0
                    ? `Ihre ${gesendeteAnhaenge === 1 ? 'Datei ist' : `${gesendeteAnhaenge} Dateien sind`} mit der Bewerbung bei uns angekommen. Weitere Unterlagen können Sie per E-Mail nachreichen. Die Vorgangsnummer im Betreff genügt.`
                    : 'Ihre Unterlagen wie Lebenslauf und Zeugnisse schicken Sie uns bitte per E-Mail nach. Die Vorgangsnummer im Betreff genügt, damit wir sie Ihrer Bewerbung zuordnen.'
                  : kind === 'business'
                    ? 'Weitere Unterlagen zu Ihrer Anfrage können Sie direkt an unsere Geschäftsführung senden. Bitte nennen Sie die Vorgangsnummer im Betreff.'
                    : kind === 'termin'
                      ? 'Bei Bedarf können Sie Fahrzeugbilder oder weitere Angaben per E-Mail nachreichen. Bitte nennen Sie die Vorgangsnummer im Betreff.'
                  : 'Bilder vom Schaden helfen uns sehr bei der Einschätzung. Schicken Sie sie bitte per E-Mail nach. Die Vorgangsnummer im Betreff genügt, damit wir sie Ihrer Anfrage zuordnen.'}
              </p>
              <a
                href={`mailto:${kontaktMail}?subject=${encodeURIComponent(
                  (unterlagen ? 'Unterlagen zum Vorgang ' : 'Bilder zum Vorgang ') + vorgang
                )}&body=${encodeURIComponent(
                  `Guten Tag,

anbei ${unterlagen ? 'meine Unterlagen' : 'die Bilder'} zum Vorgang ${vorgang}.

Mit freundlichen Grüßen
`
                )}`}
                className="cc-gradient-button mt-4 inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold text-white"
              >
                <Send size={14} />
                {unterlagen
                  ? gesendeteAnhaenge > 0 ? 'Weitere Unterlagen per E-Mail' : 'Unterlagen per E-Mail nachreichen'
                  : 'Bilder per E-Mail nachreichen'}
              </a>
              <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
                Öffnet sich kein E-Mail-Programm: an{' '}
                <span className="font-semibold text-gray-950">{kontaktMail}</span> mit{' '}
                <span className="font-semibold text-gray-950">{vorgang}</span> im Betreff.
              </p>
            </div>
          )}
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-5">
          {kind === 'schaden' && (
            <SchadenFelder werte={values as FormFieldsByKind['schaden']} onChange={handleChange} />
          )}

          {kind === 'termin' && (
            <TerminFelder
              werte={values as FormFieldsByKind['termin']}
              onChange={handleChange}
              onZusatzleistung={handleZusatzleistung}
              abgewaehlt={abgewaehlt}
            />
          )}

          {kind === 'business' && (
            <GeschaeftskundenFelder werte={values as FormFieldsByKind['business']} onChange={handleChange} />
          )}

          {kind === 'bewerbung' && (
            <BewerbungFelder
              werte={values as FormFieldsByKind['bewerbung']}
              onChange={handleChange}
              anhaenge={anhaenge}
              onAnhaenge={setAnhaenge}
            />
          )}

          {/*
            ABSENDEN IST INAKTIV, SOLANGE DIE SMTP-KONFIGURATION FEHLT — fuer ALLE Varianten.
            Bis zum 2026-09-05 galt das nur fuer die Bewerbung; die drei aelteren
            Varianten meldeten „Anfrage uebermittelt", ohne dass etwas hinausging.

            Was das geaendert hat: Seit 1.20 haengt dasselbe Formular im Anfrage-Dialog,
            und der oeffnet sich an rund 40 Handlungsaufrufen im ganzen Projekt. Eine
            Erfolgsmeldung, die nichts versendet, war vorher ein Fehler auf zwei Seiten —
            jetzt waere sie einer auf jeder.

            Statt Erfolg zu melden, nennt der Hinweis darunter die Wege, die funktionieren.
            Dasselbe Muster wie beim Bewerbungsformular aus Paket D.
          */}
          {/* Honigtopf: fuer Menschen unsichtbar, Formularroboter fuellen ihn aus.
              Bewusst NICHT `display:none` — manche Roboter ueberspringen genau das.
              `tabIndex={-1}` und `aria-hidden` halten Tastatur und Screenreader fern. */}
          <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
            <label htmlFor={`${kind}-${HONIGTOPF}`}>Bitte nicht ausfüllen</label>
            <input
              id={`${kind}-${HONIGTOPF}`}
              name={HONIGTOPF}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honigtopf}
              onChange={(e) => setHonigtopf(e.target.value)}
            />
          </div>

          {fehler && (
            <p role="alert" className="rounded-xl border border-gray-200 bg-white p-4 text-sm leading-relaxed text-gray-950">
              {fehler}
            </p>
          )}

          <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={!versandMoeglich || sendet}
              className="cc-gradient-button inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <Send size={14} />
              {sendet
                ? 'Wird gesendet …'
                : kind === 'bewerbung'
                  ? 'Bewerbung senden'
                  : 'Anfrage absenden'}
            </button>
            {!versandMoeglich ? (
              // `data-ohne-versand`: Vor der App weiss niemand, ob der Versand bereit ist. Bis sie da ist, bleibt der Satz unsichtbar
              // (scripts/lib/erst-der-inhalt.mjs), sonst laese man ihn sekundenlang, obwohl er meist nicht stimmt.
              <p data-ohne-versand className="text-[11px] leading-relaxed text-gray-700">
                <span className="font-semibold text-gray-950">
                  {kind === 'bewerbung' ? 'Bewerbungen' : 'Anfragen'} nehmen wir derzeit telefonisch oder per E-Mail entgegen.
                </span>{' '}
                Der Online-Versand wird gerade eingerichtet. Sie erreichen uns unter{' '}
                <a href="tel:+493412617790" className="font-semibold text-gray-950 underline">0341 - 261 77 90</a>
                {' '}oder{' '}
                <a href={`mailto:${kontaktMail}`} className="font-semibold text-gray-950 underline">{kontaktMail}</a>.
              </p>
            ) : (
              /* 2026-10-04: Hinweis statt Einwilligungsformel („stimmen Sie … zu“). Die Datenschutzerklaerung stuetzt
                 Anfragen und Bewerbungen auf Art. 6 Abs. 1 lit. b/f DSGVO bzw. § 26 BDSG; eine erzwungene Einwilligung
                 machte die Verarbeitung ohne Not widerruflich. Art. 13 DSGVO verlangt den Hinweis mit Link, mehr nicht. */
              <p className="text-[11px] leading-relaxed text-gray-600">
                Wir verwenden Ihre Angaben nur für {kind === 'bewerbung' ? 'Ihre Bewerbung' : 'die Bearbeitung Ihrer Anfrage'}.
                Mehr dazu in unserer{' '}
                <a href="/datenschutz" className="font-semibold text-gray-950 underline">Datenschutzerklärung</a>.
              </p>
            )}
          </div>
        </form>
      )}
    </motion.div>
  );
};

/** A new request kind owns its own state, including pending async submissions. */
const RequestForm: React.FC<RequestFormProps> = (props) => (
  <RequestFormInhalt key={`${props.kind}:${props.vorauswahl ?? ""}`} {...props} />
);

export default RequestForm;
