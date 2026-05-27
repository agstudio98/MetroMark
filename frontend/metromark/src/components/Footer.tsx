/**
 * @file components/Footer.tsx
 * @description Site-wide footer containing brand info, navigation, and contact data.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for rendering the 
 *   organizational metadata and global links.
 * 
 * CLEAN CODE:
 * - Data-Driven Rendering: Uses arrays and mapping for navigation links and 
 *   social icons, making the structure easily extensible.
 */

import { Component } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { Link } from 'react-router-dom';
import { ShoppingCart, Share2, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

class FooterComponent extends Component<WithHooksProps> {
  render() {
    const { t } = this.props;

    return (
      <footer className="relative bg-[var(--bg-surface)] pt-24 pb-12 overflow-hidden border-t border-[var(--border-color)]">
        {/* Background Decorative Element */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[var(--primary)] opacity-[0.03] rounded-full blur-[100px] translate-y-1/2 translate-x-1/2"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            {/* Brand Column */}
            <div className="space-y-8">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="relative flex items-center justify-center w-10 h-10 bg-[var(--primary)] text-white overflow-hidden shadow-lg transform group-hover:rotate-12 transition-transform duration-500">
                  <ShoppingCart size={20} className="z-10" />
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-white/20 rotate-45"></div>
                </div>
                <span className="text-2xl font-black logo-font tracking-tighter uppercase italic gradient-text">
                  MetroMark
                </span>
              </Link>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs">
                {t('footer.about_desc')}
              </p>
              <div className="flex gap-4">
                {[Share2, Share2, Share2, Share2].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 glass rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all transform hover:-translate-y-1">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-black italic uppercase tracking-tighter mb-8 gradient-text">
                {t('footer.links_title')}
              </h4>
              <ul className="space-y-4 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                {['home', 'catalog', 'user', 'support'].map((link) => (
                  <li key={link}>
                    <Link to={`/${link === 'home' ? '' : link}`} className="hover:text-[var(--primary)] transition-colors flex items-center gap-2 group">
                      <span className="w-0 group-hover:w-4 h-[1px] bg-[var(--primary)] transition-all"></span>
                      {t(`navbar.${link}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-black italic uppercase tracking-tighter mb-8 gradient-text">
                {t('footer.contact')}
              </h4>
              <ul className="space-y-6 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                <li className="flex items-start gap-4">
                  <MapPin size={18} className="text-[var(--primary)] shrink-0" />
                  <span>Av. del Libertador 1200, CABA,<br />Argentina</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={18} className="text-[var(--primary)] shrink-0" />
                  <span>+54 11 4567-8900</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail size={18} className="text-[var(--primary)] shrink-0" />
                  <span>info@metromark.com.ar</span>
                </li>
              </ul>
            </div>

            {/* Newsletter / CTA */}
            <div>
              <h4 className="text-lg font-black italic uppercase tracking-tighter mb-8 gradient-text">
                {t('footer.studio')}
              </h4>
              <div className="glass p-6 border-l-2 border-[var(--primary)] group cursor-pointer hover:bg-white/5 transition-all">
                <p className="text-[10px] font-mono uppercase tracking-widest mb-4 opacity-60">Design & Development</p>
                <div className="flex items-center justify-between text-[var(--text-primary)]">
                  <span className="font-black italic uppercase tracking-tighter">Ag Studio's 2026</span>
                  <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-secondary)]">
              {t('footer.rights')}
            </p>
            <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              <button className="hover:text-[var(--primary)] transition-colors">{t('footer.privacy')}</button>
              <button className="hover:text-[var(--primary)] transition-colors">{t('footer.terms')}</button>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export const Footer = withHooks(FooterComponent);
