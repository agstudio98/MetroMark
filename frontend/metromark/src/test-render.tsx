/**
 * @file test-render.tsx
 * @description Debugging and health-check utility for the Vite dev server.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Provides an isolated render target 
 *   to verify build toolchain integrity independently of the application logic.
 * 
 * CLEAN CODE:
 * - Fail-safe: Minimalist UI used only for troubleshooting environment issues.
 */

import { createRoot } from 'react-dom/client'

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <div style={{background: 'white', color: 'black', height: '100vh', padding: '20px'}}>
      <h1>VITE IS WORKING</h1>
      <p>If you see this, the problem is in your imports or main code.</p>
    </div>
  );
}
