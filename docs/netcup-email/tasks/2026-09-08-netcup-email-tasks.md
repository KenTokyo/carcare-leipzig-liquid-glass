# Netcup-Formularversand und gestaltete E-Mails

## Abnahmekriterien
- Nur Geschäftskundenanfragen gehen über carcare.center.business@oalab.de an abosse@carcare-center.de.
- Schaden, Termin und Bewerbung gehen über carcare.center.info@oalab.de an info@carcare-center.de.
- E-Mail enthält alle erfassten Angaben, lesbare Auswahlwerte, Vorgangsnummer und direkte Antwortmöglichkeit. Mobil lesbar, auch ohne Bilder.
- Fehler führen zu keiner falschen Versandbestätigung. SMTP-Annahme und tatsächlicher Eingang werden getrennt bewertet.
- Deployment unter carcare-center.vercel.app prüfen; keine Zugangsdaten ins Repository.

### Phase 1 — Bestand und Einrichtung
* [x] Vorhandenen Handler, gemeinsames Schema, Formular und Backlog 1.17/2.24 geprüft. Keine weitere parallele Formularimplementierung erforderlich.
* [x] Resend-HTTP, Netcup-SMTP und reine Weiterleitung verglichen: Netcup-SMTP nutzt das vom Nutzer eingerichtete Postfach und braucht kein zusätzliches Resend-Konto.
* [x] SMTP-Host mxe989.netcup.net, TLS-Port 465 im WCP verifiziert.
* [x] Beide Weiterleitungen im WCP bestätigt. Business ohne Postfach und zusätzlichen Plesk-Login angelegt; Info behält zunächst Kopien für Eingangstests.

### Phase 2 — Umsetzung
* [x] Gemeinsame React-Email-Vorlage für vier Anfragearten mit Klartextalternative, Textmarke, Kontaktdaten, Vorgangsnummer und Antwort-Button.
* [x] SMTP-Versand, sichere Validierung und verbindliche Empfängertrennung. SMTP-TLS und Anmeldung real verifiziert.
* [x] Formularstatus und direkte Kontaktwege angepasst. Geschäftskunden reichen Unterlagen an die Geschäftsführung nach; Fehler und Vorgangsnummer werden beim Formularwechsel zurückgesetzt.

### Phase 3 — Prüfung und Deployment
* [x] Routing aller vier Arten, Reply-To, lesbare Auswahlwerte, Fehler, HTML-Escaping, Body-Limit, unbekannte Felder und fehlende Business-Konfiguration geprüft (`npx tsx scripts/test-email.tsx`). Tests verwenden Mock-SMTP und sind kein Zustellnachweis.
* [x] Geschäftskunden-Mail am Desktop und bei 390 px mobil fachlich bewertet: klare Hierarchie, vollständige Nachricht, lesbare Daten, sichtbarer Antwort-Button. Gemeinsame Vorlage für alle Varianten. Dies ist ein Browser-Render, kein Outlook-/Gmail-Zustellnachweis.
* [x] Build, Deployment, vier Formulararten und reale Testmails prüfen. **2026-10-22:** Schaden läuft seit 16.09. über reparatur.info, die drei übrigen live auf carcare-center.vercel.app über das echte Formular abgeschickt (Puppeteer, erst Probelauf mit abgefangenem POST, dann je genau ein Versand; Antwortadresse `funktionstest@example.com`, Telefon `0341 000000`, Text „TEST: Bitte ignorieren …“): Termin „Brillant Außenpflege“ `CC-1022-6QR23` (23:35:30), Geschäftskunden „Sonstiges“ `CC-1022-2YPTT` (23:35:44), Bewerbung mit 670-Byte-PDF `CC-1022-2EAPV` (23:35:58). Alle HTTP 200 mit `ok: true`, das ist SMTP-Annahme, kein Eingangsnachweis. Dabei gefunden: Das Stellen-Pop-up auf /karriere nahm nach 1,2 s den Fokus und schluckte Tastenanschläge im Bewerbungsformular („OALAB Funktion“); behoben in `components/JobPopup.tsx` (Fokus nur, wenn noch nichts fokussiert ist). Nachweis per Puppeteer (1440 × 900 und 393 × 851 Touch, Tippen während das Pop-up erscheint): live, alter Stand, kommen nur „OALAB F“ an, der Fokus springt auf den Schließknopf. Mit dem neuen Build (22.10., 23:36) stehen alle Zeichen im Feld und der Fokus bleibt dort. Ohne Eingabe bekommt der Schließknopf den Fokus wie bisher. `npm run mobil -- /karriere`: 0 harte Befunde. Auf `main` seit 2026-12-25.
* [ ] Weiterleitungseingang nachweisen oder konkrete Nachweislücke dokumentieren. **2026-10-23, nachgewiesen:** André hat den Eingang bei info@ (Termin `CC-1022-6QR23`) und abosse@ (Geschäftskunden `CC-1022-2YPTT`) bestätigt. Offen nur noch Andrés Bestätigung für bewerbung@ (Ende dieses Punktes). **2026-10-23:** Die Testbewerbung `CC-1022-2EAPV` kam bei info@ an (User), nicht bei bewerbung@. Damit ist der Weg Netcup → info@carcare-center.de nachgewiesen. Ursache: `ANFRAGE_EMPFAENGER_BEWERBUNG` fehlte in Production; ohne sie fällt `empfaengerFuer` absichtlich auf `ANFRAGE_EMPFAENGER` zurück (6.13). Von außen war das nicht zu sehen: `GET /api/anfrage` meldete `bereit: true`. Seither meldet er auch `bewerbungspostfach` (Test in `scripts/test-email.tsx`). Grenze: `true` heißt nur „Variable gesetzt und gültig“, nicht „Postfach empfängt“. Das zeigt nur eine echte Testmail. **Noch am 2026-10-23 behoben:** Variable in Vercel (Production) gesetzt, neu ausgerollt, Testbewerbung `CC-1023-A9EMM` vom SMTP angenommen (`docs/formulare/2026-10-23-bewerbung-postfach.md`). Offen: André bestätigt, dass sie in bewerbung@ liegt (auch im Spam-Ordner).
* [x] 2026-10-22: `npm run test:email` war seit dem Lektorat rot (Preise mit geschütztem Leerzeichen vor „€“, Stilblatt), die Routing-Prüfungen davor grün. Preis-Regex auf `\s€` umgestellt, wieder beide PASS. Live `GET /api/anfrage` auf carcare-center.vercel.app: `bereit: true`. Zielpostfächer info@/abosse@ liegen bei Microsoft 365 (MX `carcarecenter-de01i.mail.protection.outlook.com`); beim Eingangstest auch Junk und Quarantäne prüfen.
* [x] 2026-12-25 vor dem Push am sauberen Checkout geprüft: `npm run test:email` PASS; `npm run mobil -- /karriere` 0 harte Befunde; Tippen, während das Stellen-Fenster erscheint (Puppeteer, 1440 × 900 und 393 × 851 Touch, POST gesperrt): „OALAB Funktionstest“ steht ganz im Feld, der Fokus bleibt dort. Gegenprobe gegen die Live-Seite vor dem Push: nur „OALAB F“ kommt an. Ohne Eingabe bekommt der Schließknopf den Fokus, Escape schließt. Nach dem Deploy muss `GET /api/anfrage` zusätzlich `bewerbungspostfach: true` melden.

## Referenzen
api/anfrage.ts
components/RequestForm.tsx
data/anfrageSchema.ts
https://react.email/templates
https://react.email/docs/utilities/render
https://nodemailer.com/smtp

## Kommentare
Status: in Arbeit. Technischen Nachtrag im Datenschutz-Faktenblatt ergänzt. Keine rechtliche Abnahme behaupten.

### Phase 1 und 2
**Eingehalten:** bestehende Formularlogik erweitert, keine Duplikate, unter 700 Zeilen pro Datei, serverseitige Secrets, TLS, keine personenbezogenen Versandlogs.
**Befunde:** Mobiler Überschriftenüberlauf in der Geschäftskunden-Mail gefunden und mit bedingten Trennstellen behoben; DOM-Messung bei 390 px: clientWidth = scrollWidth = 375 px. Alte Schadenbilder-Aufforderung und Info-Adresse für Geschäftskunden korrigiert. Fünf behebbare Entwicklungsabhängigkeiten mit kompatiblem `npm audit fix` aktualisiert; danach null gemeldete Schwachstellen. Node-24-Build mit 29/29 vorgerenderten Routen und nachgelagerten Inhaltsprüfungen bestanden.

## Betriebsdaten
- SMTP-Host: mxe989.netcup.net, Port 465 mit TLS.
- SMTP-Login und Absender: carcare.center.info@oalab.de; Passwort ausschließlich in lokaler ignorierter `.env.local`, Nutzer-Accountdatei und Vercel-Secrets.
- Sieben Vercel-Variablen als Secrets ausschließlich für Production gespeichert; Vorschau-Branches senden ohne gesonderte Konfiguration keine E-Mail.
- Plesk-Business-Adresse dient nur der Weiterleitung, kein Postfach/SMTP-Login. Das vom WCP auch hierfür verlangte Zufallspasswort wird für den Betrieb nicht benötigt und wurde nicht ausgelesen.
