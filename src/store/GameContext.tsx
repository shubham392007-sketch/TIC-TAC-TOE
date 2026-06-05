import React, { createContext, useContext, useEffect, useState } from 'react';
import { MatchRecord, PlayerStats, Achievement, TournamentState, BoardTheme } from '../types';

interface GameContextType {
  stats: PlayerStats;
  matches: MatchRecord[];
  achievements: Achievement[];
  tournament: TournamentState | null;
  boardTheme: BoardTheme;
  addMatch: (match: Omit<MatchRecord, 'id'>) => void;
  updateStats: (result: 'X' | 'O' | 'Draw') => void;
  updateTournament: (state: TournamentState | null) => void;
  setBoardTheme: (theme: BoardTheme) => void;
  clearHistory: () => void;
  resetStats: () => void;
  unlockAchievement: (id: string) => void;
}

const defaultStats: PlayerStats = {
  totalGamesPlayed: 0,
  xWins: 0,
  oWins: 0,
  draws: 0,
  winRate: 0,
  longestWinStreak: 0,
  currentWinStreak: 0,
  tournamentWins: 0
};

const initialAchievements: Achievement[] = [
  { id: 'first_win', title: 'First Victory', description: 'Win your first game', isUnlocked: false, progress: 0, target: 1, icon: 'Award' },
  { id: 'win_5', title: '5 Wins', description: 'Win 5 games', isUnlocked: false, progress: 0, target: 5, icon: 'Medal' },
  { id: 'win_10', title: '10 Wins', description: 'Win 10 games', isUnlocked: false, progress: 0, target: 10, icon: 'Trophy' },
  { id: 'win_50', title: '50 Wins', description: 'Win 50 games', isUnlocked: false, progress: 0, target: 50, icon: 'Crown' },
  { id: 'tourney_champ', title: 'Tournament Champion', description: 'Win a tournament', isUnlocked: false, progress: 0, target: 1, icon: 'Trophy' },
  { id: 'perfect', title: 'Perfect Game', description: 'Win in 3 moves', isUnlocked: false, progress: 0, target: 1, icon: 'Star' }
];

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<PlayerStats>(defaultStats);
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [tournament, setTournament] = useState<TournamentState | null>(null);
  const [boardTheme, setBoardTheme] = useState<BoardTheme>('Classic');

  // Load from local storage
  useEffect(() => {
    const savedStats = localStorage.getItem('ttt_stats');
    if (savedStats) setStats(JSON.parse(savedStats));

    const savedMatches = localStorage.getItem('ttt_matches');
    if (savedMatches) setMatches(JSON.parse(savedMatches));

    const savedAchievements = localStorage.getItem('ttt_achievements');
    if (savedAchievements) {
      const parsed = JSON.parse(savedAchievements);
      // Merge with initial to get new icons/titles if changed
      setAchievements(initialAchievements.map(a => {
        const saved = parsed.find((p: any) => p.id === a.id);
        return saved ? { ...a, isUnlocked: saved.isUnlocked, progress: saved.progress } : a;
      }));
    }

    const savedTournament = localStorage.getItem('ttt_tournament');
    if (savedTournament) setTournament(JSON.parse(savedTournament));

    const savedTheme = localStorage.getItem('ttt_board_theme');
    if (savedTheme) setBoardTheme(savedTheme as BoardTheme);
  }, []);

  // Save changes
  useEffect(() => {
    localStorage.setItem('ttt_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('ttt_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('ttt_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    if (tournament) {
      localStorage.setItem('ttt_tournament', JSON.stringify(tournament));
    } else {
      localStorage.removeItem('ttt_tournament');
    }
  }, [tournament]);

  useEffect(() => {
    localStorage.setItem('ttt_board_theme', boardTheme);
    document.documentElement.setAttribute('data-theme', boardTheme);
  }, [boardTheme]);

  const addMatch = (matchData: Omit<MatchRecord, 'id'>) => {
    const newMatch = { ...matchData, id: Math.random().toString(36).substring(2, 9) };
    setMatches(prev => [newMatch, ...prev].slice(0, 20)); // Keep last 20
  };

  const updateStats = (result: 'X' | 'O' | 'Draw') => {
    setStats(prev => {
      const newStats = { ...prev };
      newStats.totalGamesPlayed++;
      
      if (result === 'X') newStats.xWins++;
      if (result === 'O') newStats.oWins++;
      if (result === 'Draw') newStats.draws++;

      if (result === 'X' || result === 'O') {
        newStats.currentWinStreak++;
        if (newStats.currentWinStreak > newStats.longestWinStreak) {
          newStats.longestWinStreak = newStats.currentWinStreak;
        }
      } else {
        newStats.currentWinStreak = 0;
      }

      newStats.winRate = Math.round(((newStats.xWins + newStats.oWins) / newStats.totalGamesPlayed) * 100);

      // Simple achievement logic
      if ((newStats.xWins + newStats.oWins) === 1) unlockAchievement('first_win');
      if ((newStats.xWins + newStats.oWins) === 5) unlockAchievement('win_5');
      if ((newStats.xWins + newStats.oWins) === 10) unlockAchievement('win_10');
      if ((newStats.xWins + newStats.oWins) === 50) unlockAchievement('win_50');

      return newStats;
    });
  };

  const clearHistory = () => {
    setMatches([]);
  };

  const resetStats = () => {
    setStats(defaultStats);
  };

  const unlockAchievement = (id: string) => {
    setAchievements(prev => prev.map(a => 
      a.id === id && !a.isUnlocked ? { ...a, isUnlocked: true, progress: a.target } : a
    ));
  };

  return (
    <GameContext.Provider value={{
      stats, matches, achievements, tournament, boardTheme,
      addMatch, updateStats, updateTournament: setTournament, setBoardTheme, clearHistory, resetStats, unlockAchievement
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameContext must be used within GameProvider');
  return ctx;
};
