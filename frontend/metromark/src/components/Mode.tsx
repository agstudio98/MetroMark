/**
 * @file components/Mode.tsx
 * @description Theme switcher (Dark/Light mode) using Tailwind's class-based system.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the visual state of the 
 *   application's root element.
 * 
 * CLEAN CODE:
 * - Direct DOM Manipulation (Controlled): Carefully toggles the 'dark' class on 
 *   the document element while keeping internal state synced for the UI.
 */

import { Component } from 'react';
import { Sun, Moon } from 'lucide-react';

export class Mode extends Component {
  state = {
    isDark: document.documentElement.classList.contains('dark')
  };

  toggleMode = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    this.setState({ isDark });
  };

  render() {
    const { isDark } = this.state;
    return (
      <button 
        onClick={this.toggleMode}
        className="flex items-center gap-2 px-3 py-1 hover:bg-white/10 transition-colors"
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    );
  }
}
