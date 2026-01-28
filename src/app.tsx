// Import React and ReactDOM
import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import ReactDOM from 'react-dom/client';

import './css/app.scss';

import './css/global.css';

import './utils/extensions';

import './fonts/index.css';

// lazy image
import 'react-lazy-load-image-component/src/effects/blur.css';

// Import App Component
import App from './components/app';

// Mount React App
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <BrowserRouter>
    <Suspense>
      <App />
    </Suspense>
  </BrowserRouter>
);
