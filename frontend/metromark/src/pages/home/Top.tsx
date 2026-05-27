/**
 * @file pages/home/Top.tsx
 * @description Showcase of trending or featured products with quick purchase action.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the display of featured 
 *   products and triggers the authentication-guarded purchase flow.
 * 
 * CLEAN CODE:
 * - Centralized Strings: Replaced hardcoded Spanish strings with internationalized 
 *   keys for consistent UX across languages.
 */

import { Component } from 'react';
import { withHooks } from '../../utils/withHooks';
import type { WithHooksProps } from '../../utils/withHooks';
import { ShoppingCart, Heart, MapPin, Milk, Leaf, Beer } from 'lucide-react';

interface Product {
  id: number;
  nameKey: string;
  price: number;
  oldPrice: number;
  categoryKey: string;
  market: string;
  discount: string;
  iconName: string;
}

interface Props extends WithHooksProps {}

class TopComponent extends Component<Props> {
  // Products with monochromatic SVG icons from internet
  featuredProducts: Product[] = [
    {
      id: 101,
      nameKey: "milk",
      price: 1150,
      oldPrice: 1450,
      categoryKey: "dairy",
      market: "Disco",
      discount: "20% OFF",
      iconName: "milk"
    },
    {
      id: 102,
      nameKey: "mate",
      price: 3800,
      oldPrice: 4200,
      categoryKey: "pantry",
      market: "Vea",
      discount: "10% OFF",
      iconName: "leaf"
    },
    {
      id: 103,
      nameKey: "beer",
      price: 1800,
      oldPrice: 3600,
      categoryKey: "beverages",
      market: "Jumbo",
      discount: "2x1",
      iconName: "beer"
    }
  ];

  handlePurchase = () => {
    const { navigate, showDialog, t } = this.props;
    // CLEAN CODE: Using centralized translation keys for security dialogs
    showDialog(
      'confirm', 
      t('user.dialogs.login_required'), 
      t('user.dialogs.login_required_msg'),
      () => navigate('/user')
    );
  };

  render() {
    const { t } = this.props;

    return (
      <section className="py-24 bg-[var(--bg-surface)] relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">
                {t('home.top.title')} <span className="gradient-text">{t('home.top.featured')}</span>
              </h2>
              <p className="text-xl text-[var(--text-secondary)] font-mono">
                {t('home.top.subtitle')}
              </p>
            </div>
            <button 
              onClick={() => this.props.navigate('/catalog')}
              className="px-8 py-4 glass border border-[var(--border-color)] font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all self-start"
            >
              Ver Catálogo Completo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {this.featuredProducts.map((product) => (
              <div key={product.id} className="metro-card group">
                <div className="absolute top-4 left-4 z-20 bg-red-600 text-white text-[10px] font-black italic px-3 py-1 uppercase tracking-widest shadow-lg">
                  {product.discount}
                </div>
                
                <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                   <button className="p-2 glass rounded-full text-[var(--text-primary)] hover:text-red-500 transition-colors shadow-lg">
                     <Heart size={18} />
                   </button>
                </div>

                {/* Icon Container instead of Image */}
                <div className="relative h-64 flex items-center justify-center bg-[var(--bg-elevated)] overflow-hidden group-hover:bg-[var(--bg-surface)] transition-colors duration-500">
                  <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center pointer-events-none">
                    <span className="text-[120px] font-black italic uppercase tracking-tighter text-[var(--text-primary)] select-none transform -rotate-12">
                      {product.market}
                    </span>
                  </div>
                  <div className="z-10 transform group-hover:scale-110 transition-transform duration-500">
                    <img 
                      src={`https://unpkg.com/lucide-static@latest/icons/${product.iconName}.svg`} 
                      alt={product.nameKey}
                      className="w-20 h-20 opacity-50 group-hover:opacity-100 transition-opacity duration-500 brightness-0 invert-[.5] sepia-[1] saturate-[0] hue-rotate-[180deg] group-hover:brightness-100 group-hover:invert-0 group-hover:sepia-0 group-hover:saturate-100 group-hover:hue-rotate-0 group-hover:filter-none"
                      style={{ filter: 'grayscale(100%) brightness(0.7)' }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 mb-3 text-[var(--primary)] font-mono text-[10px] font-bold uppercase tracking-widest">
                    <MapPin size={12} />
                    {product.market}
                    <span className="text-[var(--text-secondary)] opacity-30">|</span>
                    <span className="text-[var(--text-secondary)]">{t(`catalog.categories.${product.categoryKey}`)}</span>
                  </div>
                  
                  <h3 className="text-xl font-black italic tracking-tighter uppercase mb-2 group-hover:text-[var(--primary)] transition-colors h-14 overflow-hidden">
                    {t(`catalog.products.${product.nameKey}`)}
                  </h3>

                  <div className="flex items-center justify-between gap-4 mt-6">
                    <div className="flex flex-col">
                      <span className="text-xs text-[var(--text-secondary)] line-through font-mono">${product.oldPrice}</span>
                      <span className="text-3xl font-black italic tracking-tighter gradient-text">${product.price}</span>
                    </div>
                    
                    <button 
                      onClick={this.handlePurchase}
                      className="flex items-center justify-center gap-2 bg-[var(--text-primary)] text-[var(--bg-color)] px-5 py-3 font-black italic uppercase tracking-tighter hover:bg-[var(--primary)] hover:text-white transition-all shadow-metro-md"
                    >
                      <ShoppingCart size={18} />
                      {t('catalog.buy')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
}

export const Top = withHooks(TopComponent);
