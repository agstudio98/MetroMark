/**
 * @file components/ErrorBoundary.tsx
 * @description Catch-all component for runtime React errors to prevent app crashes.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible exclusively for capturing 
 *   component-tree errors and displaying a fallback UI.
 * 
 * CLEAN CODE:
 * - Robustness: Implements getDerivedStateFromError and componentDidCatch to ensure 
 *   that even in critical failures, the user has a path forward (reload).
 */

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col items-center justify-center p-6 font-mono">
          <div className="max-w-2xl w-full glass p-10 border-t-4 border-red-500 shadow-2xl">
            <h1 className="text-4xl font-black italic tracking-tighter uppercase mb-6 text-red-500">
              Error Crítico Detectado
            </h1>
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
              La aplicación ha encontrado un error inesperado. Hemos activado el sistema de seguridad para evitar que el sitio quede inaccesible.
            </p>
            <div className="bg-black/50 p-4 rounded border border-white/10 mb-8 overflow-auto max-h-40">
              <code className="text-xs text-red-300">
                {this.state.error?.toString()}
              </code>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-white text-black py-4 font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all"
            >
              Reiniciar Aplicación
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
