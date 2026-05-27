/**
 * @file pages/home/Slogans.tsx
 * @description Animated marquee showcasing brand keywords and styling.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Responsible for the visual motion 
 *   and brand messaging through a scrolling marquee.
 */

import { Component } from 'react';

export class Slogans extends Component {
  render() {
    const slogans = [
      "ESTILO URBANO",
      "METRO MARCA",
      "CALIDAD PREMIUM",
      "DISEÑO ÚNICO",
      "CULTURA STREET",
      "MODA ETERNA"
    ];

    return (
      <section className="bg-primary py-12 overflow-hidden whitespace-nowrap border-y border-black/10">
        <div className="flex animate-marquee">
          {[...slogans, ...slogans].map((slogan, i) => (
            <span key={i} className="text-black font-mono text-4xl font-bold mx-12 tracking-widest uppercase">
              {slogan}
            </span>
          ))}
        </div>
      </section>
    );
  }
}
