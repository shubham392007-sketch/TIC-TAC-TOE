import React from 'react';
import { BoardState, Player } from '../types';
import { motion } from 'motion/react';
import { useGameContext } from '../store/GameContext';

interface GameBoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  disabled: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({ board, onCellClick, winningLine, disabled }) => {
  return (
    <div className="grid grid-cols-3 max-w-[360px] mx-auto w-full aspect-square game-board">
      {board.map((cell, index) => {
        const isWinningCell = winningLine?.includes(index);
        
        const cellClasses = [
          "relative w-full h-full flex items-center justify-center board-cell outline-none",
          disabled && cell === null ? "cursor-default opacity-50" : "",
          !disabled && cell === null ? "cursor-pointer" : "",
          cell !== null ? "is-filled cursor-default" : "",
          isWinningCell ? "is-winning" : ""
        ].filter(Boolean).join(" ");

        const iconClasses = [
          "cell-icon text-5xl sm:text-7xl",
          cell === 'X' ? "is-x" : "is-o"
        ].join(" ");

        return (
          <button
            key={index}
            disabled={disabled || cell !== null}
            onClick={() => onCellClick(index)}
            className={cellClasses}
          >
            {cell && (
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={iconClasses}
              >
                {cell}
              </motion.span>
            )}
          </button>
        );
      })}
    </div>
  );
};
