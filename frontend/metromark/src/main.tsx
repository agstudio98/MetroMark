/**
 * @file main.tsx
 * @description Client-side bootstrap and provider orchestration.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for mounting the 
 *   React application and wrapping it with global context providers.
 * 
 * CLEAN CODE:
 * - Provider Nesting: Clearly organizes authentication, internationalization, 
 *   and error boundary layers at the highest level.
 */

import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { GoogleOAuthProvider } from '@react-oauth/google';
import i18n from './i18n';
import './index.css'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary';

const container = document.getElementById('root');

if (container) {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <ErrorBoundary>
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || "222452005310-v7id7pfe0h5i1rlt1h896qu9v2cohvrf.apps.googleusercontent.com"}>
          <I18nextProvider i18n={i18n}>
            <Suspense fallback={<div style={{background: '#1a1a1a', color: 'white', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Iniciando...</div>}>
              <Router>
                <App />
              </Router>
            </Suspense>
          </I18nextProvider>
        </GoogleOAuthProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}
