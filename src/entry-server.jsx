import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export const routes = [
  ['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/projects', 'Projects'], ['/products', 'Products'], ['/contact', 'Contact'],
];
export const render = path => renderToString(<App initialPath={path} />);
