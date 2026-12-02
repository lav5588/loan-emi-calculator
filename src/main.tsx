import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { registerLoanEmiCalculator } from './web-component';
import './index.css';

registerLoanEmiCalculator();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
