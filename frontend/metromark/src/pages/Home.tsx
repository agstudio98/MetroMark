/**
 * @file pages/Home.tsx
 * @description Landing page of MetroMark, aggregating multiple high-impact sections.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Acts as a high-level layout 
 *   orchestrator, composing various domain-specific sections.
 * 
 * CLEAN CODE:
 * - Composition: Instead of a monolithic file, it leverages small, specialized 
 *   sub-components (Main, Who, Carrousel, etc.) for a clean and readable structure.
 */

import { Component } from 'react';
import { Main } from './home/Main';
import { Who } from './home/Who';
import { Timeline } from './home/Timeline';
import { Top } from './home/Top';
import { Events } from './home/Events';
import { Pays } from './home/Pays';
import { Carrousel } from './home/Carrousel';

export class Home extends Component {
  render() {
    return (
      <div className="w-full">
        <Main />
        <Who />
        <Carrousel />
        <Top />
        <Events />
        <Timeline />
        <Pays />
      </div>
    );
  }
}
