import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
// Las fuentes de los carruseles, servidas desde el sitio (DECISIONS → D-4).
import '@fontsource/anton/400.css';
import '@fontsource-variable/montserrat/wght.css';
import '@fontsource-variable/montserrat/wght-italic.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/permanent-marker/400.css';
import '@/styles/main.scss';

const container = document.getElementById('root');
if (!container) throw new Error('index.html no tiene el elemento #root.');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
