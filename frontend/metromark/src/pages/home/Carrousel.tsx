/**
 * @file pages/home/Carrousel.tsx
 * @description Visual product showcase with horizontal scrolling and snap behavior.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible only for displaying 
 *   featured imagery in a curated layout.
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';

class CarrouselComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;
    return (
      <section className="py-12 w-full overflow-hidden">
        <div className="container mx-auto">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-8 text-center">{t('home.top.featured')}</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80" alt="Supermercado" className="w-80 h-64 object-cover snap-center metro-card" />
            <img src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=400&q=80" alt="Productos Frescos" className="w-80 h-64 object-cover snap-center metro-card" />
            <img src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=400&q=80" alt="Descuentos" className="w-80 h-64 object-cover snap-center metro-card" />
            <img src="https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=400&q=80" alt="Frutas" className="w-80 h-64 object-cover snap-center metro-card" />
          </div>
        </div>
      </section>
    );
  }
}

export const Carrousel = withHooks(CarrouselComponent);
