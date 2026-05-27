/**
 * @file pages/home/Main.tsx
 * @description Hero section of the application, designed for maximum visual impact.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for the first-fold UX, 
 *   including calls to action and brand positioning.
 * 
 * CLEAN CODE:
 * - Visual Hierarchy: Uses large typography, gradients, and animated elements 
 *   to guide the user towards the primary CTA (Catalog).
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props extends WithHooksProps {}

class MainComponent extends Component<Props> {
  render() {
    const { t } = this.props;

    return (
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[var(--primary)] rounded-full blur-[120px] opacity-20 animate-pulse overflow-hidden"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500 rounded-full blur-[120px] opacity-20 animate-pulse overflow-hidden" style={{ animationDelay: '2s' }}></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--primary)] text-[var(--primary)] text-xs font-bold font-mono uppercase tracking-widest mb-10 animate-float">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]"></span>
              </span>
              {t('home.main.badge')}
            </div>
            
            <div className="flex flex-col items-center justify-center mb-12 p-4 group">
              <div className="relative flex items-center justify-center w-24 h-24 md:w-36 md:h-36 bg-[var(--primary)] text-white overflow-visible shadow-[0_0_50px_var(--primary-glow)] transform group-hover:rotate-12 transition-transform duration-700 animate-float mb-8">
                <ShoppingCart size={48} className="z-10 md:w-20 md:h-20" />
                <div className="absolute -bottom-3 -left-3 w-14 h-14 bg-white/20 rotate-45"></div>
                <div className="absolute top-0 right-0 w-8 h-8 bg-white/30 rounded-full blur-[6px] animate-pulse"></div>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-relaxed text-center mb-6 py-6 overflow-visible">
                <span className="gradient-text uppercase block mb-2">Metro</span>
                <span className="text-[var(--text-primary)] uppercase block">Mark</span>
              </h1>
              
              <div className="flex items-center gap-4 w-full justify-center">
                <div className="h-[1px] flex-grow max-w-[60px] bg-gradient-to-r from-transparent to-[var(--text-secondary)]"></div>
                <span className="text-xs md:text-sm font-mono uppercase tracking-[0.6em] text-[var(--text-secondary)] whitespace-nowrap">
                  Premium Delivery
                </span>
                <div className="h-[1px] flex-grow max-w-[60px] bg-gradient-to-l from-transparent to-[var(--text-secondary)]"></div>
              </div>
            </div>
            
            <p className="text-lg md:text-2xl text-[var(--text-secondary)] font-mono max-w-2xl mx-auto mb-14 leading-relaxed">
              {t('home.main.slogan')}
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/catalog" className="group relative w-full md:w-auto px-10 py-5 bg-[var(--primary)] text-white font-black italic text-xl uppercase tracking-tighter shadow-[0_20px_40px_var(--primary-glow)] hover:shadow-[0_25px_50px_var(--primary-glow)] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
                <ShoppingCart size={24} />
                {t('home.main.cta_buy')}
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              
              <Link to="/user" className="w-full md:w-auto px-10 py-5 glass border border-[var(--border-color)] text-[var(--text-primary)] font-black italic text-xl uppercase tracking-tighter hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                {t('home.main.cta_more')}
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Decorative Elements */}
        <div className="absolute bottom-10 left-10 hidden xl:block animate-float">
           <div className="glass p-6 shadow-metro-lg max-w-[200px]">
              <p className="text-4xl font-black gradient-text">{t('home.main.stats.discount_value')}</p>
              <p className="text-[10px] font-mono uppercase text-[var(--text-secondary)]">{t('home.main.stats.discount_label')}</p>
           </div>
        </div>

        <div className="absolute top-40 right-10 hidden xl:block animate-float" style={{ animationDelay: '1s' }}>
           <div className="glass p-6 shadow-metro-lg max-w-[200px]">
              <p className="text-4xl font-black gradient-text">{t('home.main.stats.delivery_time')}</p>
              <p className="text-[10px] font-mono uppercase text-[var(--text-secondary)]">{t('home.main.stats.delivery_label')}</p>
           </div>
        </div>
      </section>
    );
  }
}

export const Main = withHooks(MainComponent);
