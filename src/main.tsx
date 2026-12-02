import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import App from './App';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/motion.css';
import './styles/visual-components.css';
import './styles/pink-theme.css';

const root = document.getElementById('root')!;
document.documentElement.classList.add('js');
const app = <React.StrictMode><App /></React.StrictMode>;
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
