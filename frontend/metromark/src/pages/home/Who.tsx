/**
 * @file pages/home/Who.tsx
 * @description Branding section explaining MetroMark's origin, mission, and vision.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for the narrative 
 *   storytelling of the brand's identity.
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';

class WhoComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;
    return (
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[var(--primary)] opacity-10 blur-[80px]"></div>
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
                alt="MetroMark Team" 
                className="metro-card w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-6 -right-6 glass p-8 shadow-metro-xl hidden md:block">
                 <p className="text-5xl font-black italic tracking-tighter gradient-text">2026</p>
                 <p className="text-[10px] font-mono uppercase tracking-widest">Fundación de la marca</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-8 text-left">
              <div>
                <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
                  {t('home.who.title')}
                </h2>
                <p className="text-[var(--primary)] font-mono font-bold uppercase tracking-[0.3em] text-sm">
                  {t('home.who.subtitle')}
                </p>
              </div>
              
              <p className="text-xl text-[var(--text-secondary)] leading-relaxed font-sans">
                {t('home.who.description')}
              </p>

              <div className="p-8 border-l-4 border-[var(--primary)] bg-white/5 italic text-[var(--text-primary)] text-lg font-sans">
                "{t('home.who.mission')}"
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export const Who = withHooks(WhoComponent);
