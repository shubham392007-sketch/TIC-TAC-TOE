import React, { useState, useEffect } from 'react';
import { GameBoard } from './GameBoard';
import { BoardState, Player, Difficulty } from '../types';
import { checkWinner, isBoardFull, formatDuration } from '../utils/gameLogic';
import { getBestMove } from '../utils/ai';
import { useGameContext } from '../store/GameContext';
import { playPlaceMark, playWin, playDraw, playClick } from '../utils/audio';
import { RotateCcw, Play } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SinglePlayerMode() {
  const { addMatch, updateStats } = useGameContext();
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true); // Player is X, AI is O
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());

  const player: Player = 'X';
  const ai: Player = 'O';

  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        const move = getBestMove(board, ai, difficulty);
        if (move !== -1) {
          handleMove(move, ai);
        }
      }, 500); // slight delay for feel
      return () => clearTimeout(timer);
    }
  }, [isPlayerTurn, winner, board, difficulty]);

  const handleMove = (index: number, currentPlayer: Player) => {
    if (board[index] || winner) return;

    playPlaceMark(currentPlayer);

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const { winner: newWinner, line } = checkWinner(newBoard);
    
    if (newWinner) {
      handleGameOver(newWinner, line);
    } else if (isBoardFull(newBoard)) {
      handleGameOver('Draw', null);
    } else {
      setIsPlayerTurn(currentPlayer === ai);
    }
  };

  const handleGameOver = (result: Player | 'Draw', line: number[] | null) => {
    setWinner(result);
    setWinningLine(line);
    const duration = Math.floor((Date.now() - startTime) / 1000);
    
    if (result === 'Draw') {
      playDraw();
    } else {
      playWin();
      if (result === player) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }

    // Persist
    updateStats(result);
    addMatch({
      date: new Date().toISOString(),
      mode: 'Single',
      winner: result === 'Draw' ? 'Draw' : result === player ? 'Player' : 'Computer',
      duration,
      result: result === 'Draw' ? 'Draw' : `${result} wins`
    });
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningLine(null);
    setIsPlayerTurn(true);
    setStartTime(Date.now());
  };

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto h-full justify-center space-y-6 sm:space-y-8 px-2 sm:px-0">
      
      <div className="flex items-center gap-1 bg-[#F8FAFC] p-1.5 rounded-full border border-[#E5E7EB] w-full sm:w-auto overflow-x-auto justify-center">
        {['Easy', 'Medium', 'Hard'].map((diff) => (
          <button
            key={diff}
            onClick={() => { playClick(); setDifficulty(diff as Difficulty); resetGame(); }}
            className={`px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-full transition-all flex-1 sm:flex-none text-center ${difficulty === diff ? 'bg-white shadow-sm text-[#2563EB]' : 'text-[#6B7280] hover:text-[#111827]'}`}
          >
            {diff}
          </button>
        ))}
      </div>

      <div className="text-center h-12">
        {winner ? (
          <h3 className="text-2xl font-black text-[#111827]">
            {winner === 'Draw' ? "It's a Draw!" : winner === player ? "You Win!" : "Computer Wins!"}
          </h3>
        ) : (
          <p className="text-sm font-bold uppercase tracking-widest text-[#6B7280]">
            {isPlayerTurn ? "Your Turn (X)" : "Computer Thinking..."}
          </p>
        )}
      </div>

      <div className="w-full">
        <GameBoard
          board={board}
          onCellClick={(idx) => isPlayerTurn && handleMove(idx, player)}
          winningLine={winningLine}
          disabled={!isPlayerTurn || winner !== null}
        />
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => { playClick(); resetGame(); }}
          className="flex items-center gap-2 px-8 py-3 bg-[#111827] hover:bg-gray-800 text-white rounded-2xl font-bold transition-colors shadow-lg text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          {winner ? 'Play Again' : 'Restart'}
        </button>
      </div>

    </div>
  );
}
