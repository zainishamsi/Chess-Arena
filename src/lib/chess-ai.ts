// Chess AI - Simple minimax with alpha-beta pruning

import {
  GameState,
  Square,
  PieceType,
  PieceColor,
  getLegalMoves,
  makeMove,
} from './chess-engine';

// Piece values for evaluation
const PIECE_VALUES: Record<PieceType, number> = {
  pawn: 100,
  knight: 320,
  bishop: 330,
  rook: 500,
  queen: 900,
  king: 20000,
};

// Position tables for piece-square evaluation
const PAWN_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5, 5, 10, 25, 25, 10, 5, 5],
  [0, 0, 0, 20, 20, 0, 0, 0],
  [5, -5, -10, 0, 0, -10, -5, 5],
  [5, 10, 10, -20, -20, 10, 10, 5],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

const KNIGHT_TABLE = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20, 0, 0, 0, 0, -20, -40],
  [-30, 0, 10, 15, 15, 10, 0, -30],
  [-30, 5, 15, 20, 20, 15, 5, -30],
  [-30, 0, 15, 20, 20, 15, 0, -30],
  [-30, 5, 10, 15, 15, 10, 5, -30],
  [-40, -20, 0, 5, 5, 0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50],
];

const BISHOP_TABLE = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 10, 10, 5, 0, -10],
  [-10, 5, 5, 10, 10, 5, 5, -10],
  [-10, 0, 10, 10, 10, 10, 0, -10],
  [-10, 10, 10, 10, 10, 10, 10, -10],
  [-10, 5, 0, 0, 0, 0, 5, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20],
];

const ROOK_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [5, 10, 10, 10, 10, 10, 10, 5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [0, 0, 0, 5, 5, 0, 0, 0],
];

const QUEEN_TABLE = [
  [-20, -10, -10, -5, -5, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 5, 5, 5, 0, -10],
  [-5, 0, 5, 5, 5, 5, 0, -5],
  [0, 0, 5, 5, 5, 5, 0, -5],
  [-10, 5, 5, 5, 5, 5, 0, -10],
  [-10, 0, 5, 0, 0, 0, 0, -10],
  [-20, -10, -10, -5, -5, -10, -10, -20],
];

const KING_TABLE = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [20, 20, 0, 0, 0, 0, 20, 20],
  [20, 30, 10, 0, 0, 10, 30, 20],
];

const POSITION_TABLES: Record<PieceType, number[][]> = {
  pawn: PAWN_TABLE,
  knight: KNIGHT_TABLE,
  bishop: BISHOP_TABLE,
  rook: ROOK_TABLE,
  queen: QUEEN_TABLE,
  king: KING_TABLE,
};

function evaluateBoard(state: GameState): number {
  if (state.status === 'checkmate') {
    return state.winner === 'white' ? 100000 : -100000;
  }
  if (state.status === 'stalemate' || state.status === 'draw') {
    return 0;
  }

  let score = 0;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = state.board[row][col];
      if (!piece) continue;

      const pieceValue = PIECE_VALUES[piece.type];
      const table = POSITION_TABLES[piece.type];
      
      // Flip table for black pieces
      const tableRow = piece.color === 'white' ? row : 7 - row;
      const positionValue = table[tableRow][col];

      const totalValue = pieceValue + positionValue;
      score += piece.color === 'white' ? totalValue : -totalValue;
    }
  }

  return score;
}

function getAllMoves(state: GameState): { from: Square; to: Square }[] {
  const moves: { from: Square; to: Square }[] = [];
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = state.board[row][col];
      if (piece?.color === state.currentTurn) {
        const from = { row, col };
        const legalMoves = getLegalMoves(state, from);
        for (const to of legalMoves) {
          moves.push({ from, to });
        }
      }
    }
  }
  
  return moves;
}

function minimax(
  state: GameState,
  depth: number,
  alpha: number,
  beta: number,
  maximizing: boolean
): number {
  if (depth === 0 || state.status === 'checkmate' || 
      state.status === 'stalemate' || state.status === 'draw') {
    return evaluateBoard(state);
  }

  const moves = getAllMoves(state);

  if (maximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      const newState = makeMove(state, move.from, move.to);
      if (newState) {
        const evaluation = minimax(newState, depth - 1, alpha, beta, false);
        maxEval = Math.max(maxEval, evaluation);
        alpha = Math.max(alpha, evaluation);
        if (beta <= alpha) break;
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      const newState = makeMove(state, move.from, move.to);
      if (newState) {
        const evaluation = minimax(newState, depth - 1, alpha, beta, true);
        minEval = Math.min(minEval, evaluation);
        beta = Math.min(beta, evaluation);
        if (beta <= alpha) break;
      }
    }
    return minEval;
  }
}

export type AIDifficulty = 'easy' | 'medium' | 'hard';

const DEPTH_MAP: Record<AIDifficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};

export function getAIMove(
  state: GameState,
  difficulty: AIDifficulty
): { from: Square; to: Square } | null {
  const moves = getAllMoves(state);
  if (moves.length === 0) return null;

  const depth = DEPTH_MAP[difficulty];
  const maximizing = state.currentTurn === 'white';

  let bestMove: { from: Square; to: Square } | null = null;
  let bestEval = maximizing ? -Infinity : Infinity;

  // Add some randomness for variety
  const shuffledMoves = moves.sort(() => Math.random() - 0.5);

  for (const move of shuffledMoves) {
    const newState = makeMove(state, move.from, move.to);
    if (newState) {
      const evaluation = minimax(newState, depth - 1, -Infinity, Infinity, !maximizing);
      
      if (maximizing && evaluation > bestEval) {
        bestEval = evaluation;
        bestMove = move;
      } else if (!maximizing && evaluation < bestEval) {
        bestEval = evaluation;
        bestMove = move;
      }
    }
  }

  // Easy mode: sometimes make a random move
  if (difficulty === 'easy' && Math.random() < 0.3) {
    return shuffledMoves[0];
  }

  return bestMove;
}
