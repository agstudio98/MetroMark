/**
 * @file pages/home/Events.tsx
 * @description Marketing section for promoting special events and discounts.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the presentation of event cards 
 *   and their respective informational dialogs.
 * 
 * CLEAN CODE:
 * - Decoupled Data: Events are defined in a local array with internationalized 
 *   strings, making the render logic clean and repetitive.
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';
import { Sparkles, ShoppingBag, Gift, Calendar } from 'lucide-react';

class EventsComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;

    const events = [
      {
        icon: <ShoppingBag className="text-[var(--primary)]" size={32} />,
        title: t('home.events.items.promo.title'),
        desc: t('home.events.items.promo.desc'),
        date: t('home.events.items.promo.date'),
        details: t('home.events.items.promo.details'),
        color: "from-blue-500/20 to-purple-500/20"
      },
      {
        icon: <Gift className="text-orange-400" size={32} />,
        title: t('home.events.items.seniors.title'),
        desc: t('home.events.items.seniors.desc'),
        date: t('home.events.items.seniors.date'),
        details: t('home.events.items.seniors.details'),
        color: "from-orange-500/20 to-red-500/20"
      },
      {
        icon: <Sparkles className="text-yellow-400" size={32} />,
        title: t('home.events.items.gala.title'),
        desc: t('home.events.items.gala.desc'),
        date: t('home.events.items.gala.date'),
        details: t('home.events.items.gala.details'),
        color: "from-yellow-500/20 to-orange-500/20"
      }
    ];

    return (
      <section className="py-32 relative overflow-hidden bg-[var(--bg-surface)]">
        {/* Background Decorative Blurs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--primary)] rounded-full blur-[150px] opacity-[0.05] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-600 rounded-full blur-[150px] opacity-[0.05] translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none mb-6">
              {t('home.events.title')} <span className="gradient-text">{t('home.events.exclusive')}</span>
            </h2>
            <div className="h-1 w-24 bg-[var(--primary)] mx-auto mb-6"></div>
            <p className="text-xl text-[var(--text-secondary)] font-mono max-w-2xl mx-auto uppercase tracking-widest">
              {t('home.events.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {events.map((event, idx) => (
              <div key={idx} className={`group relative p-10 glass shadow-metro-lg hover:shadow-metro-xl transition-all duration-500 hover:-translate-y-4 overflow-hidden border-t-2 border-[var(--primary)]`}>
                {/* Inner Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                <div className="relative z-10">
                  <div className="mb-8 p-4 glass inline-block rounded-xl shadow-inner group-hover:scale-110 transition-transform duration-500">
                    {event.icon}
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4 text-[var(--primary)] font-mono text-xs font-bold uppercase tracking-widest">
                    <Calendar size={14} />
                    {event.date}
                  </div>

                  <h3 className="text-3xl font-black italic tracking-tighter uppercase mb-6 leading-tight group-hover:gradient-text transition-all duration-300">
                    {event.title}
                  </h3>
                  
                  <p className="text-[var(--text-secondary)] leading-relaxed font-sans mb-8">
                    {event.desc}
                  </p>

                  <button 
                    onClick={() => this.props.showDialog('info', event.title, event.details)}
                    className="flex items-center gap-3 text-sm font-black italic uppercase tracking-tighter group-hover:text-[var(--primary)] transition-colors"
                  >
                    {t('home.events.details')}
                    <div className="w-8 h-[2px] bg-[var(--text-primary)] group-hover:bg-[var(--primary)] group-hover:w-12 transition-all"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
}

export const Events = withHooks(EventsComponent);
