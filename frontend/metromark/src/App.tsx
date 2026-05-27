/**
 * @file App.tsx
 * @description Main application layout and high-level routing controller.
 * 
 * SOLID Principles:
 * - Single Responsibility Principle (SRP): Manages the global visual layout 
 *   and the primary routing map.
 * 
 * CLEAN CODE:
 * - Composition over Monoliths: Composes global components (Navbar, Footer, 
 *   FloatingSupport) to keep the core application structure clean.
 */

import { Component } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Support } from './pages/Support';
import { User } from './pages/User';
import { UserProvider } from './context/UserContext';
import { FloatingSupport } from './components/FloatingSupport';

export class App extends Component {
  render() {
    return (
      <UserProvider>
        <div className="flex flex-col min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)]">
          <Navbar />
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/support" element={<Support />} />
              <Route path="/user" element={<User />} />
            </Routes>
          </main>
          <Footer />
          <FloatingSupport />
        </div>
      </UserProvider>
    );
  }
}

export default App;
