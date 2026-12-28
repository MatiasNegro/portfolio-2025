import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// In produzione l'HTML contiene già i testi (scripts/prerender.js); in sviluppo no
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
