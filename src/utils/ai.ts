import { BoardState, Player } from '../types';
import { checkWinner, isBoardFull } from './gameLogic';

export function getBestMove(board: BoardState, aiPlayer: Player, difficulty: 'Easy' | 'Medium' | 'Hard'): number {
  const emptyCells = board.map((cell, index) => cell === null ? index : null).filter(val => val !== null) as number[];
  
  if (emptyCells.length === 0) return -1;
  if (emptyCells.length === 9) return Math.floor(Math.random() * 9); // First move optimization

  if (difficulty === 'Easy') {
    // Random move
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  }

  if (difficulty === 'Medium') {
    // 70% optimal, 30% random
    if (Math.random() > 0.7) {
      return emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }
  }

  // Hard or the 70% part of Medium - Minimax
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  
  let bestScore = -Infinity;
  let move = -1;

  for (let i = 0; i < emptyCells.length; i++) {
    const idx = emptyCells[i];
    board[idx] = aiPlayer;
    let score = minimax(board, 0, false, aiPlayer, humanPlayer);
    board[idx] = null;
    
    if (score > bestScore) {
      bestScore = score;
      move = idx;
    }
  }

  return move;
}

function minimax(board: BoardState, depth: number, isMaximizing: boolean, aiPlayer: Player, humanPlayer: Player): number {
  const { winner } = checkWinner(board);
  
  if (winner === aiPlayer) return 10 - depth;
  if (winner === humanPlayer) return depth - 10;
  if (isBoardFull(board)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = aiPlayer;
        let score = minimax(board, depth + 1, false, aiPlayer, humanPlayer);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = humanPlayer;
        let score = minimax(board, depth + 1, true, aiPlayer, humanPlayer);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}
