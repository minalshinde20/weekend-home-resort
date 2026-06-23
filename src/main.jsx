import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css'; // ya './index.css' agar wahi CSS use kar rahe ho
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);