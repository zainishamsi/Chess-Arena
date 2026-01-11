import { useState, useCallback } from 'react';
import { Square, GameState, getLegalMoves, PieceType } from '@/lib/chess-engine';

export interface PreMove {
  from: Square;
  to: Square;
  promotion?: PieceType;
}

export function usePreMove(
  gameState: GameState,
  playerColor: 'white' | 'black'
) {
  const [preMove, setPreMove] = useState<PreMove | null>(null);
  const [preMoveHighlight, setPreMoveHighlight] = useState<{ from: Square; to: Square } | null>(null);

  const isPlayersTurn = gameState.currentTurn === playerColor;

  // Set a pre-move (when it's not player's turn)
  const setPreMoveAction = useCallback((from: Square, to: Square, promotion?: PieceType) => {
    if (isPlayersTurn) {
      // If it's player's turn, don't set pre-move, just clear it
      return false;
    }
    
    const piece = gameState.board[from.row][from.col];
    if (!piece || piece.color !== playerColor) {
      // Can only pre-move own pieces
      return false;
    }
    
    setPreMove({ from, to, promotion });
    setPreMoveHighlight({ from, to });
    return true;
  }, [gameState.board, isPlayersTurn, playerColor]);

  // Clear pre-move
  const clearPreMove = useCallback(() => {
    setPreMove(null);
    setPreMoveHighlight(null);
  }, []);

  // Check if pre-move should execute (returns the pre-move if valid)
  const getExecutablePreMove = useCallback((): PreMove | null => {
    if (!preMove || !isPlayersTurn) return null;

    // Check if the pre-move is now legal
    const legalMoves = getLegalMoves(gameState, preMove.from);
    const isLegal = legalMoves.some(
      m => m.row === preMove.to.row && m.col === preMove.to.col
    );

    if (isLegal) {
      const result = { ...preMove };
      clearPreMove();
      return result;
    } else {
      // Pre-move is no longer legal, clear it
      clearPreMove();
      return null;
    }
  }, [preMove, isPlayersTurn, gameState, clearPreMove]);

  return {
    preMove,
    preMoveHighlight,
    setPreMove: setPreMoveAction,
    clearPreMove,
    getExecutablePreMove,
    hasPreMove: preMove !== null,
  };
}
