import React, { useState, useEffect } from 'react';
import { useGameContext } from '../store/GameContext';
import { TournamentState, TournamentMatch, Player, BoardState } from '../types';
import { Users, Play, Trophy, Timer } from 'lucide-react';
import { GameBoard } from './GameBoard';
import { checkWinner, isBoardFull, formatDuration } from '../utils/gameLogic';
import { playPlaceMark, playWin, playDraw, playClick } from '../utils/audio';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';

export default function TournamentMode() {
  const { tournament, updateTournament, addMatch, updateStats, unlockAchievement } = useGameContext();
  const [setupOpend, setSetupOpend] = useState(!tournament?.isActive);
  const [playerCount, setPlayerCount] = useState<4 | 8>(4);
  const [players, setPlayers] = useState<string[]>(Array(4).fill(''));

  // Match State
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [moveTime, setMoveTime] = useState(0);

  const currentMatch = tournament?.isActive ? tournament.matches[tournament.currentMatchIndex] : null;

  useEffect(() => {
    setMoveTime(0);
    let timer: any;
    if (!winner && currentMatch) {
      timer = setInterval(() => setMoveTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [currentPlayer, winner, board.every(cell => cell === null), currentMatch]);

  useEffect(() => {
    if (tournament && !tournament.isActive) {
      setSetupOpend(true);
    } else if (tournament?.isActive) {
      setSetupOpend(false);
    }
  }, [tournament]);

  const handlePlayerCountChange = (count: 4 | 8) => {
    setPlayerCount(count);
    const newPlayers = Array(count).fill('');
    players.forEach((p, i) => { if (i < count) newPlayers[i] = p; });
    setPlayers(newPlayers);
  };

  const handlePlayerNameChange = (index: number, name: string) => {
    const newPlayers = [...players];
    newPlayers[index] = name;
    setPlayers(newPlayers);
  };

  const startTournament = () => {
    playClick();
    // Fill empty names
    const finalPlayers = players.map((p, i) => p.trim() || `Player ${i + 1}`);
    
    // Generate Round 1 matches
    const matches: TournamentMatch[] = [];
    const is8Player = finalPlayers.length === 8;
    const initialRound = is8Player ? 0 : 1; // 0 = QF, 1 = SF

    for (let i = 0; i < finalPlayers.length; i += 2) {
      matches.push({
        id: `M${matches.length}`,
        player1: finalPlayers[i],
        player2: finalPlayers[i+1],
        winner: null,
        round: initialRound
      });
    }

    updateTournament({
      players: finalPlayers,
      matches,
      currentRound: initialRound,
      currentMatchIndex: 0,
      champion: null,
      isActive: true
    });
    setSetupOpend(false);
    resetBoard();
  };

  const handleMove = (index: number) => {
    if (board[index] || winner || !currentMatch) return;

    playPlaceMark(currentPlayer);

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const { winner: newWinner, line } = checkWinner(newBoard);
    
    if (newWinner) {
      setWinner(newWinner);
      setWinningLine(line);
      playWin();
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      // We don't advance immediately to let them see the win
    } else if (isBoardFull(newBoard)) {
      setWinner('Draw');
      playDraw();
      // In a draw, they have to replay
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
  };

  const nextMatch = () => {
    playClick();
    if (!tournament || !currentMatch) return;

    if (winner === 'Draw') {
      // Replay
      resetBoard();
      return;
    }

    if (!winner) return;

    const matchWinnerParams = winner === 'X' ? currentMatch.player1 : currentMatch.player2;
    
    // Update current match
    const newMatches = [...tournament.matches];
    newMatches[tournament.currentMatchIndex] = { ...currentMatch, winner: matchWinnerParams };

    let nextIndex = tournament.currentMatchIndex + 1;
    let nextRound = tournament.currentRound;
    let isFinished = false;
    let champion = null;

    // Check if round is over
    const currentRoundMatches = newMatches.filter(m => m.round === tournament.currentRound);
    if (currentRoundMatches.every(m => m.winner !== null)) {
      // Generate next round
      if (tournament.currentRound === 2) {
        isFinished = true;
        champion = matchWinnerParams;
      } else {
        const nextRoundMatches: TournamentMatch[] = [];
        for (let i = 0; i < currentRoundMatches.length; i += 2) {
          nextRoundMatches.push({
            id: `M${newMatches.length}`,
            player1: currentRoundMatches[i].winner!,
            player2: currentRoundMatches[i+1].winner!,
            winner: null,
            round: tournament.currentRound + 1
          });
        }
        newMatches.push(...nextRoundMatches);
        nextRound++;
        nextIndex = newMatches.findIndex(m => m.round === nextRound);
      }
    }

    if (isFinished && champion) {
      confetti({ particleCount: 300, spread: 150, origin: { y: 0.4 } });
      unlockAchievement('tourney_champ');
    }

    updateTournament({
      ...tournament,
      matches: newMatches,
      currentMatchIndex: nextIndex,
      currentRound: nextRound,
      champion,
      isActive: !isFinished
    });

    addMatch({
      date: new Date().toISOString(),
      mode: 'Tournament',
      winner: matchWinnerParams,
      duration: 0,
      result: `${matchWinnerParams} won`
    });
    updateStats('X'); // Just tracking game count generically 

    resetBoard();
  };

  const quitTournament = () => {
    playClick();
    if (confirm("Are you sure you want to end this tournament? Progress will be lost.")) {
      updateTournament(null);
      setSetupOpend(true);
    }
  };

  if (setupOpend || !tournament) {
    return (
      <div className="max-w-md mx-auto py-8">
        <h3 className="text-3xl font-black mb-6 text-center text-[#111827]">Tournament Setup</h3>
        <div className="mb-6 flex gap-2 p-1.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-full w-full">
          {[4, 8].map(count => (
            <button
              key={count}
              onClick={() => handlePlayerCountChange(count as 4 | 8)}
              className={`flex-1 py-2 font-bold rounded-full transition-colors text-sm ${playerCount === count ? 'bg-[#2563EB] text-white shadow-sm' : 'text-[#6B7280] hover:text-[#111827]'}`}
            >
              {count} Players
            </button>
          ))}
        </div>
        <div className="space-y-4 mb-8">
          {players.map((p, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8FAFC] border border-[#E5E7EB] text-xs font-black text-[#6B7280]">{i + 1}</span>
              <input 
                type="text" 
                value={p}
                onChange={(e) => handlePlayerNameChange(i, e.target.value)}
                placeholder={`Player ${i + 1}`}
                className="flex-1 w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all font-semibold"
              />
            </div>
          ))}
        </div>
        <button 
          onClick={startTournament}
          className="w-full py-4 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-md flex justify-center items-center gap-2"
        >
          <Trophy className="w-5 h-5" />
          Generate Bracket
        </button>
      </div>
    );
  }

  if (tournament.champion) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
        <motion.div
           initial={{ scale: 0, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-6"
        >
          <Trophy className="w-12 h-12" />
        </motion.div>
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Tournament Champion!</h2>
        <p className="text-2xl text-blue-600 font-bold mb-8">{tournament.champion}</p>
        <button
           onClick={quitTournament}
           className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
        >
          Start New Tournament
        </button>
      </div>
    );
  }

  const roundName = tournament.currentRound === 0 ? "Quarter Finals" : tournament.currentRound === 1 ? "Semi Finals" : "Finals";

  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto h-full space-y-8">
      
      <div className="w-full flex items-center justify-between bg-[#F8FAFC] border border-[#E5E7EB] p-4 rounded-2xl shadow-sm">
        <div>
          <p className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest">{roundName}</p>
          <p className="text-xl font-black text-[#111827]">Match {tournament.currentMatchIndex + 1}</p>
        </div>
        <button onClick={quitTournament} className="text-sm font-bold text-[#EF4444] hover:text-red-700">Abandon</button>
      </div>

      <div className="flex gap-2 sm:gap-4 md:gap-12 text-center w-full justify-center items-center px-4 sm:px-0">
        <div className={`flex-1 text-right ${currentPlayer === 'X' ? 'opacity-100' : 'opacity-70'} transition-opacity min-w-0`}>
          <p className="text-xl sm:text-3xl font-black text-[#2563EB] truncate">{currentMatch?.player1}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Plays X</p>
        </div>
        <div className="px-2 sm:px-4 font-black text-[#E5E7EB] text-xl sm:text-2xl">VS</div>
        <div className={`flex-1 text-left ${currentPlayer === 'O' ? 'opacity-100' : 'opacity-70'} transition-opacity min-w-0`}>
          <p className="text-xl sm:text-3xl font-black text-[#EF4444] truncate">{currentMatch?.player2}</p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Plays O</p>
        </div>
      </div>

      <div className="text-center h-8 flex items-center justify-center">
        {winner ? (
          <h3 className="text-xl font-bold text-gray-900 bg-yellow-100 px-4 py-1 rounded-full text-yellow-800">
            {winner === 'Draw' ? "Draw! Replay Match" : `${winner === 'X' ? currentMatch?.player1 : currentMatch?.player2} Wins Match!`}
          </h3>
        ) : (
          <div className="flex items-center gap-3">
            <div className="bg-[#F8FAFC] border border-[#E5E7EB] px-4 py-1 rounded-full flex items-center gap-2 shadow-sm">
              <span className={`text-sm font-black ${currentPlayer === 'X' ? 'text-[#2563EB]' : 'text-[#EF4444]'}`}>Turn: {currentPlayer === 'X' ? currentMatch?.player1 : currentMatch?.player2}</span>
            </div>
            <div className="bg-white border border-[#E5E7EB] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <Timer className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-bold text-gray-600">{formatDuration(moveTime)}</span>
            </div>
          </div>
        )}
      </div>

      <div className="w-full pb-4">
        <GameBoard
          board={board}
          onCellClick={handleMove}
          winningLine={winningLine}
          disabled={winner !== null}
        />
      </div>

      <AnimatePresence>
        {winner && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full justify-center mt-4"
          >
            <button
              onClick={nextMatch}
              className="flex items-center gap-2 px-8 py-3 bg-[#111827] hover:bg-gray-800 text-white rounded-2xl font-bold transition-all shadow-lg text-sm"
            >
              {winner === 'Draw' ? 'Replay Match' : 'Continue Bracket'}
              <Play className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
