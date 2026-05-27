/**
 * @file components/Navbar.tsx
 * @description Primary navigation component with responsive mobile drawer.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages top-level routing links, 
 *   user session visibility, and mobile menu state.
 * 
 * CLEAN CODE:
 * - Event Lifecycle: Properly handles scroll event listeners (add/remove) to 
 *   prevent memory leaks.
 * - Dynamic Styling: Uses template literals and state-driven classes for the 
 *   scrolled navbar effect.
 */

import { Component } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, User as UserIcon } from 'lucide-react';
import { Lenguage } from './Lenguage';
import { Mode } from './Mode';

interface State {
  isOpen: boolean;
  scrolled: boolean;
}

class NavbarComponent extends Component<WithHooksProps, State> {
  state: State = {
    isOpen: false,
    scrolled: false
  };

  componentDidMount() {
    window.addEventListener('scroll', this.handleScroll);
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll = () => {
    this.setState({ scrolled: window.scrollY > 20 });
  };

  toggleMenu = () => {
    this.setState({ isOpen: !this.state.isOpen });
  };

  closeMenu = () => {
    this.setState({ isOpen: false });
  };

  render() {
    const { t, userContext } = this.props;
    const { isOpen } = this.state;
    const { isLoggedIn, userData } = userContext;

    return (
      <>
        <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 h-20 glass shadow-lg`}>
          <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3" onClick={this.closeMenu}>
              <div className="w-10 h-10 bg-[var(--primary)] flex items-center justify-center text-white">
                <ShoppingCart size={20} />
              </div>
              <span className="text-2xl font-black uppercase italic gradient-text">
                MetroMark
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <Link to="/" className="font-mono text-sm font-bold uppercase text-[var(--text-primary)] hover:text-[var(--primary)]">
                {t('navbar.home')}
              </Link>
              <Link to="/catalog" className="font-mono text-sm font-bold uppercase text-[var(--text-primary)] hover:text-[var(--primary)]">
                {t('navbar.catalog')}
              </Link>
              <Link to="/user" className="font-mono text-sm font-bold uppercase text-[var(--text-primary)] hover:text-[var(--primary)] flex items-center gap-2">
                {isLoggedIn ? (
                  <div className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-full bg-[var(--primary)] overflow-hidden flex items-center justify-center text-white border-2 border-transparent group-hover:border-[var(--primary)] transition-all">
                      {userData?.profileImage ? (
                        <img src={userData.profileImage} alt={userData.name} className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon size={16} />
                      )}
                    </div>
                    <span className="hidden xl:inline">{userData?.name.split(' ')[0]}</span>
                  </div>
                ) : (
                  t('navbar.user')
                )}
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Lenguage />
              <Mode />
              <button className="lg:hidden text-[var(--text-primary)]" onClick={this.toggleMenu}>
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] transition-opacity duration-500 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={this.closeMenu}
        ></div>

        {/* Mobile Menu Panel */}
        <div className={`fixed top-0 right-0 w-[80%] max-w-xs h-full bg-[var(--bg-elevated)] glass z-[110] transition-transform duration-500 transform lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full p-8">
            <div className="flex justify-end mb-12">
              <button onClick={this.closeMenu} className="text-[var(--text-primary)]">
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col gap-8 font-mono text-lg font-bold uppercase tracking-widest">
              <Link to="/" onClick={this.closeMenu} className="hover:text-[var(--primary)] transition-colors">
                {t('navbar.home')}
              </Link>
              <Link to="/catalog" onClick={this.closeMenu} className="hover:text-[var(--primary)] transition-colors">
                {t('navbar.catalog')}
              </Link>
              <Link to="/user" onClick={this.closeMenu} className="hover:text-[var(--primary)] transition-colors flex items-center gap-4">
                {isLoggedIn ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-[var(--primary)] overflow-hidden flex items-center justify-center text-white">
                      {userData?.profileImage ? (
                        <img src={userData.profileImage} alt={userData.name} className="w-full h-full object-cover" />
                      ) : (
                        <UserIcon size={20} />
                      )}
                    </div>
                    {userData?.name}
                  </>
                ) : (
                  <>
                    <UserIcon size={20} />
                    {t('navbar.user')}
                  </>
                )}
              </Link>
            </div>

            <div className="mt-auto pt-8 border-t border-white/5">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
                MetroMark © 2026
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export const Navbar = withHooks(NavbarComponent);
