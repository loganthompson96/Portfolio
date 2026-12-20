// The resume page: the PDF, with a button back to the portfolio.
import '@fontsource-variable/archivo/wdth.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Resume from './components/Resume.jsx';
import './global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Resume />
  </StrictMode>,
);
