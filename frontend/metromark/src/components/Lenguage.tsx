/**
 * @file components/Lenguage.tsx
 * @description Language switcher component leveraging i18next.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Solely responsible for triggering 
 *   locale changes in the application context.
 */

import { Component } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { Languages } from 'lucide-react';

interface Props extends WithHooksProps {}

class LenguageComponent extends Component<Props> {
  toggleLanguage = () => {
    const { i18n } = this.props;
    const nextLng = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(nextLng);
  };

  render() {
    const { i18n } = this.props;
    return (
      <button 
        onClick={this.toggleLanguage}
        className="flex items-center gap-2 px-3 py-1 hover:bg-white/10 transition-colors uppercase font-mono text-sm"
      >
        <Languages size={18} />
        <span>{i18n.language}</span>
      </button>
    );
  }
}

export const Lenguage = withHooks(LenguageComponent);
