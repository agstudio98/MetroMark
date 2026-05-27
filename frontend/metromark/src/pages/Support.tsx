/**
 * @file pages/Support.tsx
 * @description Dedicated support page with a legacy inquiry form.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Focuses on the standalone support 
 *   experience outside the floating widget.
 * 
 * CLEAN CODE:
 * - Semantic Form: Uses appropriate input types and focus transitions for 
 *   a professional UX.
 */

import { Component } from 'react';

export class Support extends Component {
  render() {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center font-sans">Soporte y Reclamos</h1>
        <div className="max-w-2xl mx-auto metro-card p-6">
          <form className="flex flex-col gap-4 font-mono">
             <input type="text" placeholder="Asunto" className="p-3 border border-gray-400 dark:border-gray-600 bg-transparent text-[var(--text-color)] outline-none focus:border-[var(--primary)] transition-colors" />
             <textarea placeholder="Mensaje" rows={5} className="p-3 border border-gray-400 dark:border-gray-600 bg-transparent text-[var(--text-color)] outline-none focus:border-[var(--primary)] transition-colors"></textarea>
             <button type="submit" className="bg-[var(--primary)] text-[var(--secondary)] py-3 font-bold uppercase hover:opacity-90 transition-opacity">Enviar Consulta</button>
          </form>
        </div>
      </div>
    );
  }
}
