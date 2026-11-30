import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Used only at build time to prerender the page into static HTML,
// so search engines get the full content without executing JavaScript.
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
