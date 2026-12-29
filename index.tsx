import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { uebernimm } from './lib/erstaufbau';
import { istWissen, ladeWissen } from './lib/wissenPaket';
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

// Der Wissensbereich ist ein eigenes Paket und muss da sein, bevor gezeichnet wird (lib/wissenPaket.ts). Bis dahin steht
// der ausgelieferte Inhalt da, und kommt das Paket nicht an, bleibt er lesbar stehen (lib/erstaufbau.ts).
if (istWissen(window.location.pathname)) ladeWissen().then(zeichne, () => { if (!rootElement.childElementCount) zeichne(); });
else zeichne();
