import React, { useState, useEffect } from 'react';
import { GameBoard } from './GameBoard';
import { BoardState, Player } from '../types';
import { checkWinner, isBoardFull, formatDuration } from '../utils/gameLogic';
import { useGameContext } from '../store/GameContext';
import { playPlaceMark, playWin, playDraw, playClick } from '../utils/audio';
import { RotateCcw, Timer } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TwoPlayerMode() {
  const { addMatch, updateStats } = useGameContext();
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [scores, setScores] = useState({ X: 0, O: 0, Draws: 0 });
  const [moveTime, setMoveTime] = useState(0);

  useEffect(() => {
    setMoveTime(0);
    let timer: any;
    if (!winner) {
      timer = setInterval(() => setMoveTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [currentPlayer, winner, board.every(cell => cell === null)]);

  const handleMove = (index: number) => {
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
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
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
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }

    setScores(prev => ({
      ...prev,
      [result === 'Draw' ? 'Draws' : result]: prev[result === 'Draw' ? 'Draws' : result as 'X' | 'O'] + 1
    }));

    updateStats(result === 'Draw' ? 'Draw' : result);
    addMatch({
      date: new Date().toISOString(),
      mode: 'Two',
      winner: result,
      duration,
      result: result === 'Draw' ? 'Draw' : `Player ${result} wins`
    });
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningLine(null);
    setCurrentPlayer('X'); // X always starts next game
    setStartTime(Date.now());
  };

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto h-full justify-center space-y-8">
      
      <div className="flex gap-4 md:gap-12 text-center bg-[#F8FAFC] border border-[#E5E7EB] p-4 rounded-2xl w-full justify-center shadow-sm">
        <div>
          <p className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest mb-1">Player X</p>
          <p className="text-3xl font-black text-[#2563EB]">{scores.X}</p>
        </div>
        <div className="px-6 border-l border-r border-[#E5E7EB]">
          <p className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest mb-1">Draws</p>
          <p className="text-3xl font-black text-[#6B7280]">{scores.Draws}</p>
        </div>
        <div>
          <p className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest mb-1">Player O</p>
          <p className="text-3xl font-black text-[#EF4444]">{scores.O}</p>
        </div>
      </div>

      <div className="text-center h-12 flex items-center justify-center">
        {winner ? (
          <h3 className="text-2xl font-black text-[#111827]">
            {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
          </h3>
        ) : (
          <div className="flex items-center gap-3">
            <div className="bg-[#F8FAFC] border border-[#E5E7EB] px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <span className={`text-sm font-black ${currentPlayer === 'X' ? 'text-[#2563EB]' : 'text-[#EF4444]'}`}>Turn: {currentPlayer}</span>
            </div>
            <div className="bg-white border border-[#E5E7EB] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <Timer className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-sm font-bold text-gray-600">{formatDuration(moveTime)}</span>
            </div>
          </div>
        )}
      </div>

      <div className="w-full">
        <GameBoard
          board={board}
          onCellClick={handleMove}
          winningLine={winningLine}
          disabled={winner !== null}
        />
      </div>

      <div className="flex gap-2 sm:gap-4 mt-6 sm:mt-8 flex-col sm:flex-row w-full sm:w-auto">
        <button
          onClick={() => { playClick(); resetGame(); }}
          className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-[#111827] hover:bg-gray-800 text-white rounded-2xl font-bold transition-colors shadow-lg text-sm w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4" />
          {winner ? 'Next Round' : 'Restart Round'}
        </button>
        <button
          onClick={() => { playClick(); resetGame(); setScores({ X: 0, O: 0, Draws: 0 }); }}
          className="px-6 sm:px-8 py-3 bg-white border border-[#E5E7EB] text-[#111827] rounded-2xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors w-full sm:w-auto text-center"
        >
          Reset Match
        </button>
      </div>

    </div>
  );
}
