/**
 * @file pages/home/Pays.tsx
 * @description Educational section highlighting payment security and promotional benefits.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the presentation of payment 
 *   methods and their associated promotional details.
 * 
 * CLEAN CODE:
 * - Componentized Data: Payment methods are structured in a local object, 
 *   ensuring that icon and color logic is separated from the JSX structure.
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';
import { CreditCard, Wallet, Landmark, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

class PaysComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;

    const paymentMethods = [
      {
        icon: <CreditCard size={40} className="text-[var(--primary)]" />,
        title: t('home.pays.methods.credit.title'),
        desc: t('home.pays.methods.credit.desc'),
        promotions: t('home.pays.methods.credit.promotions'),
        tags: t('home.pays.methods.credit.tags', { returnObjects: true }) as string[],
        color: "from-blue-500/10 to-transparent"
      },
      {
        icon: <Wallet size={40} className="text-orange-400" />,
        title: t('home.pays.methods.wallet.title'),
        desc: t('home.pays.methods.wallet.desc'),
        promotions: t('home.pays.methods.wallet.promotions'),
        tags: t('home.pays.methods.wallet.tags', { returnObjects: true }) as string[],
        color: "from-orange-500/10 to-transparent"
      },
      {
        icon: <Landmark size={40} className="text-emerald-400" />,
        title: t('home.pays.methods.cash.title'),
        desc: t('home.pays.methods.cash.desc'),
        promotions: t('home.pays.methods.cash.promotions'),
        tags: t('home.pays.methods.cash.tags', { returnObjects: true }) as string[],
        color: "from-emerald-500/10 to-transparent"
      }
    ];

    return (
      <section className="py-32 relative bg-[var(--bg-surface)] overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[var(--primary)] rounded-full blur-[160px] opacity-[0.04] -translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-20">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6">
                {t('home.pays.title').split(' ')[0]} <span className="gradient-text">{t('home.pays.title').split(' ').slice(1).join(' ')}</span>
              </h2>
              <p className="text-xl text-[var(--text-secondary)] font-mono max-w-xl">
                {t('home.pays.subtitle')}
              </p>
            </div>
            
            <div className="flex items-center gap-6 glass p-6 shadow-metro-md border-l-4 border-[var(--primary)]">
               <ShieldCheck size={48} className="text-[var(--primary)] animate-pulse" />
               <div>
                  <p className="text-sm font-black italic uppercase tracking-tighter">{t('home.pays.encryption')}</p>
                  <p className="text-xs text-[var(--text-secondary)] font-mono">{t('home.pays.encryption_desc')}</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {paymentMethods.map((method, idx) => (
              <div key={idx} className="group relative glass p-10 shadow-metro-lg hover:shadow-metro-xl transition-all duration-500 hover:-translate-y-2 border-b-2 border-transparent hover:border-[var(--primary)] overflow-hidden">
                {/* Background Accent Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                <div className="relative z-10">
                  <div className="mb-8 p-4 glass inline-block rounded-2xl bg-white/5 group-hover:bg-[var(--primary)]/10 group-hover:scale-110 transition-all duration-500">
                    {method.icon}
                  </div>
                  
                  <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-4 text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
                    {method.title}
                  </h3>
                  
                  <p className="text-[var(--text-secondary)] leading-relaxed font-sans mb-8">
                    {method.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {Array.isArray(method.tags) && method.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 glass text-[10px] font-black italic uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--primary)] border border-white/5 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => this.props.showDialog('info', method.title, method.promotions)}
                    className="flex items-center gap-2 text-xs font-black italic uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500 text-[var(--primary)]"
                  >
                    {t('home.pays.see_promotions')} <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Trust Marquee / Banner */}
          <div className="mt-20 glass p-8 flex flex-col md:flex-row items-center justify-around gap-8 border-dashed border border-white/10 opacity-60 hover:opacity-100 transition-opacity">
             <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                <Zap size={16} className="text-[var(--primary)]" />
                {t('home.pays.immediate_accreditation')}
             </div>
             <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
             <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                <ShieldCheck size={16} className="text-[var(--primary)]" />
                {t('home.pays.protected_purchase')}
             </div>
             <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
             <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                <CreditCard size={16} className="text-[var(--primary)]" />
                {t('home.pays.no_extra_commissions')}
             </div>
          </div>
        </div>
      </section>
    );
  }
}

export const Pays = withHooks(PaysComponent);
