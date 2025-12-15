import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register service worker for PWA functionality

serviceWorkerRegistration.register();

// Development helper: Add keyboard shortcut to clear cache (Ctrl+Shift+R)
if (process.env.NODE_ENV === 'development') {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'R') {
      e.preventDefault();
      console.log('Clearing all caches and reloading...');
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name));
      }).then(() => {
        window.location.reload(true);
      });
    }
  });
  
  // Add console helper
  console.log('%c🚀 Development Mode Active', 'color: #4CAF50; font-size: 16px; font-weight: bold;');
  console.log('%cPress Ctrl+Shift+R to clear cache and reload', 'color: #2196F3; font-size: 12px;');
  console.log('%cOr run: clearAppCache()', 'color: #2196F3; font-size: 12px;');
  
  // Add global function to clear cache
  window.clearAppCache = () => {
    console.log('Clearing all caches...');
    caches.keys().then((names) => {
      return Promise.all(names.map((name) => {
        console.log('Deleting cache:', name);
        return caches.delete(name);
      }));
    }).then(() => {
      console.log('All caches cleared! Reloading...');
      window.location.reload(true);
    });
  };
}
