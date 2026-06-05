import React, { useState } from 'react';
import { useGameContext } from '../store/GameContext';
import { Trophy, TrendingUp, Search, XCircle, Award, Medal, Crown, Star, Flame, Swords, Calendar } from 'lucide-react';
import { formatDuration } from '../utils/gameLogic';
import { MatchRecord } from '../types';

export const StatsHistory = () => {
  const { stats, matches, achievements, clearHistory, resetStats } = useGameContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<string>('All');

  const filteredMatches = matches.filter(m => {
    const matchesSearch = m.winner.toLowerCase().includes(searchTerm.toLowerCase()) || m.result.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMode = filterMode === 'All' || m.mode === filterMode;
    return matchesSearch && matchesMode;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-8 h-8" />;
      case 'Medal': return <Medal className="w-8 h-8" />;
      case 'Trophy': return <Trophy className="w-8 h-8" />;
      case 'Crown': return <Crown className="w-8 h-8" />;
      case 'Star': return <Star className="w-8 h-8" />;
      default: return <Award className="w-8 h-8" />;
    }
  };

  return (
    <div className="bg-slate-50 py-24">
      {/* Statistics */}
      <section id="stats" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4 md:gap-0">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Statistics</h2>
            <p className="mt-2 text-gray-600">Your lifetime performance metrics.</p>
          </div>
          <button onClick={resetStats} className="text-sm font-medium text-rose-500 hover:text-rose-600">
            Reset Statistics
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { label: 'Total Games', value: stats.totalGamesPlayed, icon: Swords, color: 'text-[#2563EB]' },
            { label: 'Win Rate', value: `${stats.winRate}%`, icon: TrendingUp, color: 'text-[#10B981]' },
            { label: 'Longest Streak', value: stats.longestWinStreak, icon: Flame, color: 'text-amber-500' },
            { label: 'Tournaments', value: stats.tournamentWins, icon: Trophy, color: 'text-purple-500' },
            { label: 'X Wins', value: stats.xWins, icon: XCircle, color: 'text-[#2563EB]' },
            { label: 'O Wins', value: stats.oWins, icon: XCircle, color: 'text-[#EF4444]' },
            { label: 'Draws', value: stats.draws, icon: Calendar, color: 'text-[#6B7280]' },
            { label: 'Current Streak', value: stats.currentWinStreak, icon: Flame, color: 'text-amber-600' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm transition-shadow hover:shadow-md">
              <div className="flex justify-between items-start mb-4">
                <p className="text-[10px] sm:text-xs font-bold text-[#6B7280] uppercase tracking-widest">{stat.label}</p>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-3xl sm:text-4xl font-black text-[#111827]">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Match History */}
      <section id="history" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 md:gap-0">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Match History</h2>
            <p className="mt-2 text-gray-600">Recent completed games.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 w-full border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className="px-4 py-2 w-full sm:w-auto border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Modes</option>
              <option value="Single">Single Player</option>
              <option value="Two">Two Player</option>
              <option value="Tournament">Tournament</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[10px] uppercase font-bold text-[#6B7280] tracking-widest">
                  <th className="p-4 pl-6">Date</th>
                  <th className="p-4">Mode</th>
                  <th className="p-4">Winner</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4 pr-6">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-sm">
                {filteredMatches.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[#6B7280]">No matches found.</td>
                  </tr>
                ) : (
                  filteredMatches.map((m: MatchRecord) => (
                    <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 pl-6 text-[#6B7280] whitespace-nowrap">{new Date(m.date).toLocaleDateString()}</td>
                      <td className="p-4 font-semibold text-[#111827]">{m.mode}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          m.winner === 'Draw' ? 'bg-gray-100 text-gray-700' : 
                          m.winner === 'X' || m.winner === 'Player' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {m.winner}
                        </span>
                      </td>
                      <td className="p-4 text-[#6B7280]">{formatDuration(m.duration)}</td>
                      <td className="p-4 pr-6 text-[#111827] font-semibold">{m.result}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {matches.length > 0 && (
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-right">
               <button onClick={clearHistory} className="text-sm font-medium text-rose-500 hover:text-rose-600">
                Clear History
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Achievements</h2>
          <p className="mt-2 text-gray-600">Unlock milestones as you play.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map(a => (
            <div key={a.id} className={`flex items-start gap-4 p-6 rounded-2xl border transition-all ${a.isUnlocked ? 'bg-white border-yellow-200 shadow-md shadow-yellow-100/50' : 'bg-slate-100 border-transparent opacity-60 grayscale'}`}>
              <div className={`p-4 rounded-xl ${a.isUnlocked ? 'bg-gradient-to-br from-yellow-200 to-amber-400 text-white shadow-inner' : 'bg-slate-200 text-slate-400'}`}>
                {getIcon(a.icon)}
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">{a.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{a.description}</p>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div className={`h-full ${a.isUnlocked ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, (a.progress / a.target) * 100)}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
