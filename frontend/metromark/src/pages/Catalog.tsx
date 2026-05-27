/**
 * @file pages/Catalog.tsx
 * @description Main product catalog page with filtering, search, and pagination.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Orchestrates the product listing 
 *   experience, including data fetching, filtering logic, and purchase flows.
 * 
 * CLEAN CODE:
 * - Logical Separation: Clearly divides search, category filtering, and 
 *   pagination into distinct class methods.
 * - UX/UI Flow: Implements guard clauses for authentication and profile 
 *   completeness before allowing a purchase.
 */

import { Component, type ChangeEvent } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { 
  Search, Filter, ChevronLeft, ChevronRight
} from 'lucide-react';

interface Product {
  id: number;
  nameKey: string;
  price: number;
  market: string;
  categoryKey: string;
  iconName: string;
}

interface State {
  searchTerm: string;
  currentPage: number;
  itemsPerPage: number;
  activeCategory: string;
}

class CatalogComponent extends Component<WithHooksProps, State> {
  // Over 60 Products for 10+ pages
  allProducts: Product[] = [
    // Almacén
    { id: 1, nameKey: "oil", price: 2900, market: "Disco", categoryKey: "pantry", iconName: "droplet" },
    { id: 2, nameKey: "rice", price: 1500, market: "Vea", categoryKey: "pantry", iconName: "wheat" },
    { id: 3, nameKey: "coffee", price: 6500, market: "Jumbo", categoryKey: "pantry", iconName: "coffee" },
    { id: 10, nameKey: "pasta", price: 1100, market: "Coto", categoryKey: "pantry", iconName: "utensils" },
    { id: 11, nameKey: "mate", price: 3800, market: "Disco", categoryKey: "pantry", iconName: "leaf" },
    { id: 15, nameKey: "mayo", price: 1750, market: "Libertad", categoryKey: "pantry", iconName: "flask-conical" },
    { id: 16, nameKey: "dulce_de_leche", price: 2200, market: "Disco", categoryKey: "pantry", iconName: "cookie" },
    { id: 28, nameKey: "cookies", price: 1200, market: "Carrefour", categoryKey: "pantry", iconName: "cookie" },
    { id: 29, nameKey: "flour", price: 850, market: "Coto", categoryKey: "pantry", iconName: "wheat" },
    { id: 30, nameKey: "sugar", price: 980, market: "Vea", categoryKey: "pantry", iconName: "candy" },
    { id: 31, nameKey: "salt", price: 450, market: "Jumbo", categoryKey: "pantry", iconName: "flask-conical" },
    { id: 32, nameKey: "tuna", price: 2100, market: "Carrefour", categoryKey: "pantry", iconName: "fish" },
    { id: 46, nameKey: "peas", price: 650, market: "Disco", categoryKey: "pantry", iconName: "circle" },
    { id: 47, nameKey: "corn", price: 780, market: "Vea", categoryKey: "pantry", iconName: "sun" },
    { id: 54, nameKey: "oil_olive", price: 8900, market: "Jumbo", categoryKey: "pantry", iconName: "droplet" },
    { id: 55, nameKey: "honey", price: 3400, market: "Disco", categoryKey: "pantry", iconName: "bug" },
    { id: 56, nameKey: "tea", price: 1200, market: "Vea", categoryKey: "pantry", iconName: "cup-soda" },
    { id: 57, nameKey: "chocolate", price: 1800, market: "Coto", categoryKey: "pantry", iconName: "box" },
    { id: 58, nameKey: "chips", price: 2400, market: "Libertad", categoryKey: "pantry", iconName: "frown" },
    { id: 59, nameKey: "cereal", price: 3100, market: "Jumbo", categoryKey: "pantry", iconName: "wheat" },
    { id: 60, nameKey: "spices", price: 1200, market: "Disco", categoryKey: "pantry", iconName: "flame" },
    { id: 61, nameKey: "vinegar", price: 950, market: "Vea", categoryKey: "pantry", iconName: "droplet" },
    { id: 62, nameKey: "jam", price: 2100, market: "Coto", categoryKey: "pantry", iconName: "apple" },
    { id: 63, nameKey: "mustard", price: 1400, market: "Jumbo", categoryKey: "pantry", iconName: "flask-conical" },
    { id: 64, nameKey: "ketchup", price: 1600, market: "Carrefour", categoryKey: "pantry", iconName: "flask-conical" },
    
    // Lácteos
    { id: 8, nameKey: "cheese", price: 2800, market: "Jumbo", categoryKey: "dairy", iconName: "pie-chart" },
    { id: 12, nameKey: "milk", price: 1150, market: "Jumbo", categoryKey: "dairy", iconName: "milk" },
    { id: 17, nameKey: "butter", price: 1400, market: "Vea", categoryKey: "dairy", iconName: "square" },
    { id: 27, nameKey: "yogurt", price: 950, market: "Coto", categoryKey: "dairy", iconName: "cup-soda" },
    { id: 33, nameKey: "ham", price: 4500, market: "Disco", categoryKey: "dairy", iconName: "beef" },
    { id: 34, nameKey: "bacon", price: 3200, market: "Jumbo", categoryKey: "dairy", iconName: "beef" },
    { id: 35, nameKey: "eggs", price: 5800, market: "Vea", categoryKey: "dairy", iconName: "egg" },
    { id: 65, nameKey: "yogurt_drink", price: 1100, market: "Disco", categoryKey: "dairy", iconName: "cup-soda" },
    { id: 66, nameKey: "cream", price: 1800, market: "Vea", categoryKey: "dairy", iconName: "droplets" },
    { id: 67, nameKey: "ricotta", price: 2400, market: "Coto", categoryKey: "dairy", iconName: "circle" },
    
    // Bebidas
    { id: 7, nameKey: "water", price: 950, market: "Vea", categoryKey: "beverages", iconName: "droplets" },
    { id: 13, nameKey: "soda", price: 1950, market: "Carrefour", categoryKey: "beverages", iconName: "cup-soda" },
    { id: 18, nameKey: "wine", price: 4500, market: "Jumbo", categoryKey: "beverages", iconName: "wine" },
    { id: 36, nameKey: "juice", price: 1400, market: "Coto", categoryKey: "beverages", iconName: "apple" },
    { id: 37, nameKey: "beer", price: 1200, market: "Disco", categoryKey: "beverages", iconName: "beer" },
    { id: 38, nameKey: "whiskey", price: 25000, market: "Jumbo", categoryKey: "beverages", iconName: "glass-water" },
    { id: 68, nameKey: "energy_drink", price: 1500, market: "Disco", categoryKey: "beverages", iconName: "zap" },
    { id: 69, nameKey: "sparkling_water", price: 1100, market: "Vea", categoryKey: "beverages", iconName: "droplets" },
    { id: 70, nameKey: "tonic_water", price: 1300, market: "Coto", categoryKey: "beverages", iconName: "droplets" },
    
    // Limpieza
    { id: 4, nameKey: "detergent", price: 1200, market: "Carrefour", categoryKey: "cleaning", iconName: "droplets" },
    { id: 6, nameKey: "toilet_paper", price: 2100, market: "Disco", categoryKey: "cleaning", iconName: "scroll" },
    { id: 14, nameKey: "laundry_soap", price: 8500, market: "ChangoMás", categoryKey: "cleaning", iconName: "wind" },
    { id: 42, nameKey: "bleach", price: 1100, market: "Vea", categoryKey: "cleaning", iconName: "flask-conical" },
    { id: 43, nameKey: "sponge", price: 850, market: "Coto", categoryKey: "cleaning", iconName: "square" },
    { id: 44, nameKey: "napkins", price: 1400, market: "Disco", categoryKey: "cleaning", iconName: "file" },
    { id: 71, nameKey: "softener", price: 3500, market: "Disco", categoryKey: "cleaning", iconName: "wind" },
    { id: 72, nameKey: "glass_cleaner", price: 1800, market: "Vea", categoryKey: "cleaning", iconName: "search" },
    { id: 73, nameKey: "multipurpose", price: 2200, market: "Coto", categoryKey: "cleaning", iconName: "shield" },
    
    // Perfumería
    { id: 5, nameKey: "shampoo", price: 4200, market: "Coto", categoryKey: "personal_care", iconName: "bath" },
    { id: 39, nameKey: "deodorant", price: 2800, market: "Vea", categoryKey: "personal_care", iconName: "wind" },
    { id: 40, nameKey: "toothpaste", price: 1950, market: "Carrefour", categoryKey: "personal_care", iconName: "frown" },
    { id: 41, nameKey: "soap", price: 950, market: "Jumbo", categoryKey: "personal_care", iconName: "bath" },
    { id: 74, nameKey: "perfume", price: 15000, market: "Disco", categoryKey: "personal_care", iconName: "flower-2" },
    { id: 75, nameKey: "lotion", price: 6500, market: "Vea", categoryKey: "personal_care", iconName: "droplets" },
    { id: 76, nameKey: "razor", price: 1200, market: "Coto", categoryKey: "personal_care", iconName: "scissors" },
    { id: 77, nameKey: "mouthwash", price: 3100, market: "Jumbo", categoryKey: "personal_care", iconName: "droplets" },
    
    // Panadería
    { id: 9, nameKey: "bread", price: 2400, market: "Carrefour", categoryKey: "bakery", iconName: "croissant" },
    { id: 78, nameKey: "muffins", price: 1800, market: "Disco", categoryKey: "bakery", iconName: "cookie" },
    { id: 79, nameKey: "baguette", price: 950, market: "Vea", categoryKey: "bakery", iconName: "croissant" },
    { id: 80, nameKey: "medialunas", price: 2100, market: "Coto", categoryKey: "bakery", iconName: "croissant" },
    
    // Carnicería
    { id: 19, nameKey: "beef", price: 9500, market: "Coto", categoryKey: "meat", iconName: "beef" },
    { id: 20, nameKey: "chicken", price: 4200, market: "Vea", categoryKey: "meat", iconName: "beef" },
    { id: 45, nameKey: "hamburger", price: 3800, market: "Carrefour", categoryKey: "meat", iconName: "beef" },
    { id: 81, nameKey: "pork", price: 7500, market: "Disco", categoryKey: "meat", iconName: "beef" },
    { id: 82, nameKey: "fish", price: 8200, market: "Vea", categoryKey: "meat", iconName: "fish" },
    { id: 83, nameKey: "lamb", price: 12000, market: "Jumbo", categoryKey: "meat", iconName: "beef" },
    
    // Frutas y Verduras
    { id: 21, nameKey: "tomato", price: 1800, market: "Jumbo", categoryKey: "produce", iconName: "apple" },
    { id: 22, nameKey: "potato", price: 950, market: "Disco", categoryKey: "produce", iconName: "circle" },
    { id: 23, nameKey: "apple", price: 2100, market: "Vea", categoryKey: "produce", iconName: "apple" },
    { id: 24, nameKey: "banana", price: 1400, market: "Coto", categoryKey: "produce", iconName: "apple" },
    { id: 48, nameKey: "onions", price: 850, market: "Carrefour", categoryKey: "produce", iconName: "circle" },
    { id: 49, nameKey: "carrots", price: 750, market: "Jumbo", categoryKey: "produce", iconName: "circle" },
    { id: 50, nameKey: "lettuce", price: 1200, market: "Disco", categoryKey: "produce", iconName: "leaf" },
    { id: 51, nameKey: "strawberry", price: 3500, market: "Vea", categoryKey: "produce", iconName: "apple" },
    { id: 52, nameKey: "orange", price: 1100, market: "Coto", categoryKey: "produce", iconName: "citrus" },
    { id: 53, nameKey: "garlic", price: 950, market: "Libertad", categoryKey: "produce", iconName: "circle" },
    { id: 84, nameKey: "broccoli", price: 1500, market: "Disco", categoryKey: "produce", iconName: "leaf" },
    { id: 85, nameKey: "spinach", price: 1100, market: "Vea", categoryKey: "produce", iconName: "leaf" },
    { id: 86, nameKey: "grapes", price: 2800, market: "Coto", categoryKey: "produce", iconName: "apple" },
    { id: 87, nameKey: "lemon", price: 800, market: "Jumbo", categoryKey: "produce", iconName: "citrus" },
    
    // Congelados
    { id: 25, nameKey: "ice_cream", price: 7500, market: "Jumbo", categoryKey: "frozen", iconName: "ice-cream" },
    { id: 26, nameKey: "pizza", price: 4800, market: "Carrefour", categoryKey: "frozen", iconName: "pizza" },
    { id: 88, nameKey: "frozen_veggies", price: 3200, market: "Disco", categoryKey: "frozen", iconName: "leaf" },
    { id: 89, nameKey: "nuggets", price: 4500, market: "Vea", categoryKey: "frozen", iconName: "beef" }
  ];

  state: State = {
    searchTerm: '',
    currentPage: 1,
    itemsPerPage: 8,
    activeCategory: 'all'
  };

  handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ 
      searchTerm: e.target.value,
      currentPage: 1
    });
  };

  handlePurchase = (product: Product) => {
    const { navigate, showDialog, userContext, t } = this.props;
    const { isLoggedIn, userData } = userContext;

    if (!isLoggedIn) {
      return showDialog(
        'confirm', 
        t('user.dialogs.login_required'), 
        t('user.dialogs.login_required_msg'),
        () => navigate('/user')
      );
    }

    // Validate Address
    const hasAddress = userData?.address.street && userData?.address.city && userData?.address.zipCode;
    if (!hasAddress) {
      return showDialog(
        'error',
        t('purchase.info_incomplete'),
        t('purchase.info_incomplete_msg'),
        () => navigate('/user')
      );
    }

    // Validate Payment Method
    const hasPayment = userData?.paymentMethods && userData?.paymentMethods.length > 0;
    if (!hasPayment) {
      return showDialog(
        'error',
        t('purchase.payment_required'),
        t('purchase.payment_required_msg'),
        () => navigate('/user')
      );
    }

    // Confirm Purchase
    showDialog(
      'confirm',
      t('purchase.confirm_title'),
      t('purchase.confirm_msg', { product: t(`catalog.products.${product.nameKey}`), price: product.price }),
      () => {
        // Start Mock Delivery Search
        showDialog('info', t('purchase.searching_driver'), t('purchase.searching_driver_msg'));
        
        const drivers = ['Carlos', 'Sebastián', 'Mateo', 'Lucía', 'Florencia', 'Nicolás'];
        const apps = ['PedidosYa', 'Rappi'];
        const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];
        const randomApp = apps[Math.floor(Math.random() * apps.length)];
        const randomTime = Math.floor(Math.random() * 20) + 15; // 15-35 mins

        setTimeout(() => {
          showDialog(
            'success',
            t('purchase.success_title'),
            t('purchase.success_msg', { driver: randomDriver, app: randomApp, time: randomTime })
          );
        }, 3000);
      }
    );
  };

  handlePageChange = (page: number) => {
    this.setState({ currentPage: page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  render() {
    const { t } = this.props;
    const { searchTerm, currentPage, itemsPerPage, activeCategory } = this.state;

    const filteredProducts = this.allProducts.filter(product => {
      const name = t(`catalog.products.${product.nameKey}`).toLowerCase();
      const market = product.market.toLowerCase();
      const category = t(`catalog.categories.${product.categoryKey}`).toLowerCase();
      const matchesSearch = name.includes(searchTerm.toLowerCase()) || 
                           market.includes(searchTerm.toLowerCase()) ||
                           category.includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'all' || product.categoryKey === activeCategory;
      return matchesSearch && matchesCategory;
    });

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    const categories = [
      'all', 'pantry', 'dairy', 'beverages', 'cleaning', 
      'personal_care', 'bakery', 'meat', 'produce', 'frozen'
    ];

    return (
      <div className="container mx-auto px-6 py-24 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="max-w-xl text-center md:text-left">
            <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4 leading-none">
              {t('catalog.title').split(' ')[0]} <span className="gradient-text">{t('catalog.title').split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-[var(--text-secondary)] font-mono uppercase tracking-widest text-sm">
              Explora productos reales en las mejores cadenas de Argentina.
            </p>
          </div>

          <div className="w-full md:w-[400px] relative group">
            <input 
              type="text" 
              value={searchTerm}
              onChange={this.handleSearchChange}
              placeholder={t('catalog.search')}
              className="w-full p-5 glass border border-[var(--border-color)] text-[var(--text-primary)] font-mono text-sm outline-none focus:border-[var(--primary)] transition-all shadow-metro-md group-hover:shadow-metro-lg"
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-hover:text-[var(--primary)] transition-colors" size={20} />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="w-full lg:w-64 space-y-10">
            <div className="glass p-8 border-l-4 border-[var(--primary)] shadow-metro-md sticky top-24">
              <div className="flex items-center gap-2 mb-6 font-black italic uppercase tracking-tighter text-lg">
                <Filter size={18} />
                {t('catalog.filter')}
              </div>
              <ul className="space-y-4 font-mono text-xs uppercase tracking-widest">
                {categories.map(cat => (
                  <li 
                    key={cat} 
                    onClick={() => this.setState({ activeCategory: cat, currentPage: 1 })}
                    className={`cursor-pointer flex items-center justify-between group transition-colors ${activeCategory === cat ? 'text-[var(--primary)]' : 'hover:text-[var(--primary)]'}`}
                  >
                    {t(`catalog.categories.${cat}`)}
                    <span className={`transition-all ${activeCategory === cat ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>→</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="flex-grow flex flex-col">
            {currentProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {currentProducts.map(product => (
                  <div key={product.id} className="metro-card group flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="relative h-48 flex items-center justify-center bg-[var(--bg-elevated)] overflow-hidden group-hover:bg-[var(--bg-surface)] transition-colors duration-500">
                      <div className="absolute inset-0 opacity-[0.03] flex items-center justify-center pointer-events-none">
                        <span className="text-[80px] font-black italic uppercase tracking-tighter text-[var(--text-primary)] select-none transform -rotate-12">
                          {product.market}
                        </span>
                      </div>
                      <div className="z-10 transform group-hover:scale-110 transition-transform duration-500">
                        <img 
                          src={`https://unpkg.com/lucide-static@latest/icons/${product.iconName}.svg`} 
                          alt={product.nameKey}
                          className="w-16 h-16 opacity-50 group-hover:opacity-100 transition-opacity duration-500 brightness-0 invert-[.5] sepia-[1] saturate-[0] hue-rotate-[180deg] group-hover:brightness-100 group-hover:invert-0 group-hover:sepia-0 group-hover:saturate-100 group-hover:hue-rotate-0 group-hover:filter-none"
                          style={{ filter: 'grayscale(100%) brightness(0.7)' }}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-2 mb-2 text-[var(--primary)] font-mono text-[9px] font-bold uppercase tracking-widest">
                        <span>{product.market}</span>
                        <span className="text-[var(--text-secondary)] opacity-30">|</span>
                        <span className="text-[var(--text-secondary)]">{t(`catalog.categories.${product.categoryKey}`)}</span>
                      </div>
                      
                      <h3 className="text-base font-black italic tracking-tighter uppercase mb-4 h-10 overflow-hidden group-hover:text-[var(--primary)] transition-colors">
                        {t(`catalog.products.${product.nameKey}`)}
                      </h3>

                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                        <span className="text-2xl font-black italic tracking-tighter gradient-text">${product.price}</span>
                        <button 
                          onClick={() => this.handlePurchase(product)}
                          className="bg-[var(--text-primary)] text-[var(--bg-color)] px-4 py-2 font-black italic uppercase tracking-tighter text-[10px] hover:bg-[var(--primary)] hover:text-white transition-all shadow-metro-md active:scale-95"
                        >
                          {t('catalog.buy')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center py-20 glass border-2 border-dashed border-white/10">
                <p className="text-2xl font-black italic tracking-tighter uppercase text-[var(--text-secondary)]">No hay resultados</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-4">
                <button 
                  onClick={() => this.handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-3 glass transition-all ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[var(--primary)] hover:text-white'}`}
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => this.handlePageChange(page)}
                      className={`w-12 h-12 glass font-black italic transition-all ${currentPage === page ? 'bg-[var(--primary)] text-white' : 'hover:text-[var(--primary)]'}`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => this.handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-3 glass transition-all ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[var(--primary)] hover:text-white'}`}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export const Catalog = withHooks(CatalogComponent);
