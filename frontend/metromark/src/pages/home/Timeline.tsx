/**
 * @file pages/home/Timeline.tsx
 * @description Historical roadmap of the MetroMark brand and its evolution.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Displays the brand's milestone 
 *   events in a chronological vertical layout.
 * 
 * CLEAN CODE:
 * - Declarative History: Milestone data is decoupled from the render logic, 
 *   using mapping to generate the alternating layout (left/right).
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';
import { Award, Zap, Rocket, Globe } from 'lucide-react';

class TimelineComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;
    const history = [
      { 
        year: '2023', 
        title: t('home.timeline.items.vision.title'), 
        desc: t('home.timeline.items.vision.desc'),
        icon: <Zap size={24} className="text-[var(--primary)]" />
      },
      { 
        year: '2024', 
        title: t('home.timeline.items.beta.title'), 
        desc: t('home.timeline.items.beta.desc'),
        icon: <Rocket size={24} className="text-orange-400" />
      },
      { 
        year: '2025', 
        title: t('home.timeline.items.launch.title'), 
        desc: t('home.timeline.items.launch.desc'),
        icon: <Globe size={24} className="text-blue-400" />
      },
      { 
        year: '2026', 
        title: t('home.timeline.items.ecosystem.title'), 
        desc: t('home.timeline.items.ecosystem.desc'),
        icon: <Award size={24} className="text-yellow-400" />
      }
    ];

    return (
      <section className="py-32 relative bg-[var(--bg-color)] overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--primary)] rounded-full blur-[180px] opacity-[0.03]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none mb-6">
              {t('home.timeline.title').split(' ')[0]} <span className="gradient-text">{t('home.timeline.title').split(' ').slice(1).join(' ')}</span>
            </h2>
            <p className="text-xl text-[var(--text-secondary)] font-mono max-w-2xl mx-auto uppercase tracking-widest">
              {t('home.timeline.subtitle')}
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent hidden md:block"></div>

            {history.map((item, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-center gap-12 mb-20 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <div className={`p-10 glass shadow-metro-lg hover:shadow-metro-xl transition-all duration-500 hover:border-[var(--primary)] group ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                    <div className={`flex items-center gap-4 mb-6 ${i % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                       <span className="text-4xl font-black italic tracking-tighter gradient-text group-hover:scale-110 transition-transform">{item.year}</span>
                       <div className="p-3 glass rounded-lg bg-white/5">{item.icon}</div>
                    </div>
                    <h3 className="text-2xl font-black italic tracking-tighter uppercase mb-4 text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] leading-relaxed font-sans text-lg">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shadow-[0_0_20px_var(--primary-glow)] group-hover:scale-125 transition-all">
                    <div className="w-4 h-4 bg-[var(--primary)] rounded-full animate-pulse shadow-[0_0_10px_var(--primary)]"></div>
                  </div>
                </div>

                {/* Empty Space for alignment */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
}

export const Timeline = withHooks(TimelineComponent);
