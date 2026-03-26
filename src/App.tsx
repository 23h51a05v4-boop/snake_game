/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-cyan crt-flicker relative overflow-hidden flex flex-col items-center justify-center p-4">
      <div className="scanlines"></div>

      <header className="mb-8 text-center z-10">
        <h1 className="text-2xl md:text-4xl text-magenta glitch mb-2" data-text="NEON_SERPENT_OS">
          NEON_SERPENT_OS
        </h1>
        <p className="text-[10px] md:text-xs text-cyan tracking-widest">
          v2.0.26 // UNAUTHORIZED ACCESS DETECTED
        </p>
      </header>

      <main className="flex flex-col lg:flex-row gap-8 items-center justify-center z-10 w-full max-w-6xl">
        <div className="flex-1 flex justify-end w-full lg:w-auto">
          <MusicPlayer />
        </div>

        <div className="flex-none">
          <SnakeGame />
        </div>

        <div className="flex-1 hidden lg:block text-[10px] text-magenta opacity-50 leading-relaxed">
          <p className="mb-2">&gt; INITIALIZING CORE...</p>
          <p className="mb-2">&gt; LOADING NEURAL NET...</p>
          <p className="mb-2">&gt; BYPASSING SECURITY...</p>
          <p className="mb-2 animate-pulse">&gt; AWAITING INPUT_</p>
        </div>
      </main>

      <footer className="mt-12 text-[8px] text-gray-600 z-10 text-center">
        (C) 2026 CYBER_DYNE SYSTEMS. ALL RIGHTS RESERVED.
      </footer>
    </div>
  );
}
