import React from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';
import './App.css';
import './components/SiteHeader.css';
import './components/CinematicHero.css';
import './components/SiteFooter.css';
import './pages/HomePage.css';
import './pages/ProductsPage.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>,
);
