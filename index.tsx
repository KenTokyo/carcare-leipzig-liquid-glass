import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { formularLaden } from './components/gutschein/GutscheinDialog';
import { GUTSCHEIN_SEITE } from './data/gutscheinAngebot';
import { uebernimm } from './lib/erstaufbau';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
const zeichne = () => {
  uebernimm(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

// Das Formular der Gutscheinseite ist ein eigenes Paket. Es steht im ausgelieferten Inhalt und darf beim Tausch nicht fehlen.
if (window.location.pathname.startsWith(GUTSCHEIN_SEITE)) formularLaden().then(zeichne, zeichne);
else zeichne();
