import * as React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@progress/kendo-theme-default/dist/all.css'; 
import './style.css';

// Use the correct element ID (like <div id="root"></div>)
const container = document.getElementById('root');

if (!container) {
  throw new Error("No root element found! Make sure <div id='root'></div> is in your index.html.");
}

const root = createRoot(container);
root.render(<App />);
