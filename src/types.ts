export type Player = 'X' | 'O' | null;

export type BoardState = Player[];

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type GameMode = 'Single' | 'Two' | 'Tournament';

export type GameResult = 'X' | 'O' | 'Draw' | null;

export type BoardTheme = 'Classic' | 'Neon' | 'Minimalist';

export interface MatchRecord {
  id: string;
  date: string;
  mode: GameMode;
  winner: string | 'Draw';
  duration: number; // in seconds
  result: string;
}

export interface PlayerStats {
  totalGamesPlayed: number;
  xWins: number;
  oWins: number;
  draws: number;
  winRate: number;
  longestWinStreak: number;
  currentWinStreak: number;
  tournamentWins: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  isUnlocked: boolean;
  progress: number;
  target: number;
  icon: string;
}

export interface TournamentMatch {
  id: string;
  player1: string;
  player2: string;
  winner: string | null;
  round: number; // 0 for QF, 1 for SF, 2 for F
}

export interface TournamentState {
  players: string[];
  matches: TournamentMatch[];
  currentRound: number;
  currentMatchIndex: number;
  champion: string | null;
  isActive: boolean;
}
