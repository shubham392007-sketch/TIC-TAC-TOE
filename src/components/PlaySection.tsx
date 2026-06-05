import React, { useState, useEffect } from 'react';
import { Bot, Users, Trophy } from 'lucide-react';
import { GameMode, BoardTheme } from '../types';
import SinglePlayerMode from './SinglePlayerMode';
import TwoPlayerMode from './TwoPlayerMode';
import TournamentMode from './TournamentMode';
import { playClick } from '../utils/audio';
import { motion, AnimatePresence } from 'motion/react';
import { useGameContext } from '../store/GameContext';

export const PlaySection = () => {
  const [mode, setMode] = useState<GameMode>('Single');
  const { boardTheme, setBoardTheme } = useGameContext();

  return (
    <section id="play" className="py-24 bg-white relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563EB 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Play Tic-Tac-Toe</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Select your game mode and start playing.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10 relative z-10 w-full max-w-sm md:max-w-none mx-auto">
          <div className="bg-[#F8FAFC] p-1.5 rounded-[2rem] sm:rounded-full flex flex-wrap justify-center sm:flex-nowrap gap-1 border border-[#E5E7EB] shadow-sm w-full md:w-auto">
            {[
              { id: 'Single', label: 'Single Player' },
              { id: 'Two', label: 'Two Player' },
              { id: 'Tournament', label: 'Tournament' },
            ].map(m => (
              <button
                key={m.id}
                onClick={() => { playClick(); setMode(m.id as GameMode); }}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex-1 sm:flex-none text-center whitespace-nowrap ${
                  mode === m.id
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="bg-[#F8FAFC] p-1.5 rounded-full flex gap-1 border border-[#E5E7EB] shadow-sm w-full md:w-auto justify-center">
            {(['Classic', 'Neon', 'Minimalist'] as BoardTheme[]).map(t => (
              <button
                key={t}
                onClick={() => { playClick(); setBoardTheme(t); }}
                className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold transition-all flex-1 sm:flex-none text-center ${
                  boardTheme === t
                    ? 'bg-white text-[#111827] shadow-sm border border-[#E5E7EB]'
                    : 'bg-transparent text-[#6B7280] hover:text-[#111827] border border-transparent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 bg-white rounded-[32px] shadow-2xl border border-[#E5E7EB] p-6 md:p-12 min-h-[600px] overflow-hidden flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {mode === 'Single' && <SinglePlayerMode />}
              {mode === 'Two' && <TwoPlayerMode />}
              {mode === 'Tournament' && <TournamentMode />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
