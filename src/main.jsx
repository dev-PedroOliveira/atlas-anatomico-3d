import { Analytics } from '@vercel/analytics/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { LocaleProvider } from './i18n/LocaleContext';
import { initPwa } from './utils/pwa';

initPwa();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocaleProvider>
      <App />
      <Analytics />
    </LocaleProvider>
  </StrictMode>,
);
