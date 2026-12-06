import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { assetCssVariables } from './data/assets';
import './styles/globals.css';

for (const [name, value] of Object.entries(assetCssVariables())) {
  document.documentElement.style.setProperty(name, value);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
