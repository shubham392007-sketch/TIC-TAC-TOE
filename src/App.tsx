/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GameProvider } from './store/GameContext';
import { Navbar } from './components/Navbar';
import { Hero, FeatureCards } from './components/Hero';
import { PlaySection } from './components/PlaySection';
import { StatsHistory } from './components/StatsHistory';
import { InfoSections, Footer } from './components/InfoSections';

export default function App() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <FeatureCards />
        <PlaySection />
        <StatsHistory />
        <InfoSections />
        <Footer />
      </div>
    </GameProvider>
  );
}
