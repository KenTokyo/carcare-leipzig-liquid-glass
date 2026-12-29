import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Preloader from './components/Preloader';
import JsonLd from './components/JsonLd';
import StructuredData from './components/StructuredData';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AccidentRepairPage from './pages/AccidentRepairPage';
import VehicleDetailingPage from './pages/VehicleDetailingPage';
import AussenaufbereitungPage from './pages/AussenaufbereitungPage';
import InnenaufbereitungPage from './pages/InnenaufbereitungPage';
import GutscheinPage from './pages/GutscheinPage';
import LeasingrueckgabePage from './pages/LeasingrueckgabePage';
import SmartRepairPage from './pages/SmartRepairPage';
import AutolackierungPage from './pages/AutolackierungPage';
import DellenentfernungPage from './pages/DellenentfernungPage';
import HagelschadenreparaturPage from './pages/HagelschadenreparaturPage';
import FelgenreparaturPage from './pages/FelgenreparaturPage';
import FuhrparkservicePage from './pages/FuhrparkservicePage';
import AutoglasPage from './pages/AutoglasPage';
import BusinessCustomersPage from './pages/BusinessCustomersPage';
import PrivatkundenPage from './pages/PrivatkundenPage';
import UeberUnsPage from './pages/UeberUnsPage';
import CareerPage from './pages/CareerPage';
import ContactPage from './pages/ContactPage';
import ImpressumPage from './pages/ImpressumPage';
import DatenschutzPage from './pages/DatenschutzPage';
import NichtGeladenPage from './pages/NichtGeladenPage';
import NotFoundPage from './pages/NotFoundPage';
import { pageSchemas } from './seo/pageSchemas';
import { useSmoothScroll, getLenis } from './hooks/useSmoothScroll';
import { usePreloader } from './hooks/usePreloader';
import { uebernommen } from './lib/erstaufbau';
import { positionBeansprucht, wechsle } from './lib/seitenwechsel';
import { istWissen, ladeWissen, wissenSeite } from './lib/wissenPaket';

const normalizePath = (path: string) => {
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path || '/';
};

const App: React.FC = () => {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  // Globales Smooth-Scrolling (Lenis) — gibt der ganzen Seite und damit auch dem
  // Hero-Parallax die Fluessigkeit der skiper29-Referenz. Siehe hooks/useSmoothScroll.ts.
  useSmoothScroll();

  // MUSS nach useSmoothScroll() stehen: Effects laufen in Deklarationsreihenfolge, und
  // der Preloader sperrt Lenis ueber `getLenis()`. Weiter oben waere die Instanz noch null.
  const { showPreloader, handleHoldComplete, handleExitComplete } = usePreloader();

  // Der ausgelieferte Inhalt ist getauscht (Wissensbereich, lib/erstaufbau.ts).
  useEffect(uebernommen, []);

  useEffect(() => {
    const syncPath = (ereignis: Event) => {
      const neu = normalizePath(window.location.pathname);
      // Ueber `wechsle`: Der Wissensbereich zeigt seine Wechsel selbst (Foto waechst in den Artikel, lib/seitenwechsel.ts).
      const weiter = () => wechsle(neu, () => setPath(neu), ereignis);
      if (!istWissen(neu) || wissenSeite()) { weiter(); return; }
      // Eigenes Paket (lib/wissenPaket.ts). Bis es da ist, bleibt die alte Seite stehen; in der Zeit kann schon die naechste
      // Adresse gewaehlt sein. Fehlt es (kein Netz, neue Fassung online), holt der Browser die Seite selbst.
      ladeWissen().then(() => { if (normalizePath(window.location.pathname) === neu) weiter(); }, () => window.location.reload());
    };
    const vorladen = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('a[href^="/wissen"]')) ladeWissen().catch(() => { /* der Klick versucht es noch einmal */ });
    };
    window.addEventListener('popstate', syncPath);
    window.addEventListener('carcare:navigate', syncPath);
    window.addEventListener('pointerover', vorladen, { passive: true });
    window.addEventListener('focusin', vorladen);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('carcare:navigate', syncPath);
      window.removeEventListener('pointerover', vorladen);
      window.removeEventListener('focusin', vorladen);
    };
  }, []);

  const gezeigt = useRef<string | null>(null);
  useEffect(() => {
    const ersterAufruf = gezeigt.current === null || gezeigt.current === path; // gleicher Pfad: StrictMode ruft beim Entwickeln doppelt
    gezeigt.current = path;
    if (positionBeansprucht()) return; // die Seite bestimmt selbst, wo sie steht (lib/seitenwechsel.ts)
    const hash = window.location.hash.replace('#', '');
    // Beim ersten Aufruf weiss der Browser, wohin: an den Anfang, nach dem Neuladen an die alte Stelle, bei einem Link aus einer
    // Google- oder KI-Antwort zum Satz (`#:~:text=`). Bis 2026-12-29 holte die App ihn nach 50 ms an den Anfang zurueck.
    if (ersterAufruf && !hash) return;
    window.setTimeout(() => {
      // Ueber Lenis scrollen, solange es laeuft: ein nativer window.scrollTo wuerde gegen
      // dessen Interpolation arbeiten (sichtbares Zurueckspringen). Fallback bleibt nativ.
      const lenis = getLenis();
      // NEUE SEITE, NEUE HOEHE: Lenis kennt nach dem Wechsel noch die Scrollgrenze der ALTEN Seite
      // und kappt `scrollTo` daran. Gemessen 2026-09-24 (globale Suche): /kontakt → /#faq blieb bei
      // y = 2354 stehen — der Maximalhoehe von /kontakt —, die FAQ lag 13 000 px tiefer. Betraf auch
      // jeden Navbar-Link auf einen Startseiten-Anker. `resize()` liest die Hoehe neu.
      lenis?.resize();
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          // Am Ende einmal nachjustieren: Bauen sich waehrend des Scrollens noch Bilder oder
          // gepinnte Buehnen auf, wandert das Ziel — der erste Sprung landete dann zu frueh.
          if (lenis) {
            lenis.scrollTo(target, {
              offset: -88,
              onComplete: () => {
                lenis.resize();
                if (Math.abs(target.getBoundingClientRect().top - 88) > 4) lenis.scrollTo(target, { offset: -88, immediate: true });
              },
            });
          } else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' });
          return;
        }
      }
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'auto' });
    }, 50);
  }, [path]);

  const page = useMemo(() => {
    if (istWissen(path)) {
      const WissenPage = wissenSeite();
      return WissenPage ? <WissenPage path={path} /> : <NichtGeladenPage path={path} />;
    }

    switch (path) {
      case '/':
        return <HomePage />;
      case '/leistungen':
        return <ServicesPage />;
      case '/unfallinstandsetzung-leipzig':
        return <AccidentRepairPage />;
      case '/fahrzeugaufbereitung-leipzig':
        return <VehicleDetailingPage />;
      case '/aussenaufbereitung-leipzig':
        return <AussenaufbereitungPage />;
      case '/innenaufbereitung-leipzig':
        return <InnenaufbereitungPage />;
      case '/gutschein-fahrzeugaufbereitung-leipzig':
        return <GutscheinPage />;
      case '/leasingrueckgabe-leipzig':
        return <LeasingrueckgabePage />;
      case '/smart-repair-leipzig':
        return <SmartRepairPage />;
      case '/autolackierung-leipzig':
        return <AutolackierungPage />;
      case '/dellenentfernung-leipzig':
        return <DellenentfernungPage />;
      case '/hagelschadenreparatur-leipzig':
        return <HagelschadenreparaturPage />;
      case '/felgenreparatur-leipzig':
        return <FelgenreparaturPage />;
      case '/fuhrparkservice-leipzig':
        return <FuhrparkservicePage />;
      case '/autoglas-leipzig':
        return <AutoglasPage />;
      case '/geschaeftskunden':
        return <BusinessCustomersPage />;
      case '/privatkunden':
        return <PrivatkundenPage />;
      case '/ueber-uns':
        return <UeberUnsPage />;
      case '/karriere':
        return <CareerPage />;
      case '/kontakt':
        return <ContactPage />;
      case '/impressum':
        return <ImpressumPage />;
      case '/datenschutz':
        return <DatenschutzPage />;
      default:
        return <NotFoundPage />;
    }
  }, [path]);

  return (
    <>
      {/* Ausserhalb von <Layout>, damit das Overlay nicht in dessen Stacking-Context
          (site-main-shell mit overflow-clip) faellt und dort beschnitten wuerde. */}
      <AnimatePresence onExitComplete={handleExitComplete}>
        {showPreloader && <Preloader onHoldComplete={handleHoldComplete} />}
      </AnimatePresence>

      <Layout>
        <StructuredData />
        {pageSchemas[path] && <JsonLd data={pageSchemas[path]} />}
        {page}
      </Layout>
    </>
  );
};

export default App;
