/**
 * @file components/Soporte.tsx
 * @description Mini-component for navigation to the dedicated Support page.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Solely responsible for rendering 
 *   a stylized support link button.
 */

import { Component } from 'react';
import { withHooks } from '../utils/withHooks';
import type { WithHooksProps } from '../utils/withHooks';
import { HelpCircle } from 'lucide-react';

interface Props extends WithHooksProps {}

class SoporteComponent extends Component<Props> {
...
    const { t, navigate } = this.props;
    return (
      <button 
        onClick={() => navigate('/support')}
        className="flex items-center gap-2 px-3 py-1 hover:bg-white/10 transition-colors uppercase font-mono text-sm"
      >
        <HelpCircle size={18} />
        <span>{t('navbar.support')}</span>
      </button>
    );
  }
}

export const Soporte = withHooks(SoporteComponent);
