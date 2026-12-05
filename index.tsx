import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Discount Store PK</h1>
      <p>Storefront is live.</p>
    </main>
  </StrictMode>
);
