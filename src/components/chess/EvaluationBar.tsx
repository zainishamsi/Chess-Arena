import { useMemo } from 'react';
import { GameState, PieceType } from '@/lib/chess-engine';

interface EvaluationBarProps {
  gameState: GameState;
}

const PIECE_VALUES: Record<PieceType, number> = {
  pawn: 100,
  knight: 320,
  bishop: 330,
  rook: 500,
  queen: 900,
  king: 0,
};

export function EvaluationBar({ gameState }: EvaluationBarProps) {
  const evaluation = useMemo(() => {
    if (gameState.status === 'checkmate') {
      return gameState.winner === 'white' ? 1000 : -1000;
    }
    if (gameState.status === 'stalemate' || gameState.status === 'draw') {
      return 0;
    }

    let score = 0;
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = gameState.board[row][col];
        if (piece) {
          const value = PIECE_VALUES[piece.type];
          score += piece.color === 'white' ? value : -value;
        }
      }
    }
    return score / 100; // Convert to pawns
  }, [gameState]);

  // Convert evaluation to percentage (clamped between 5% and 95%)
  const whitePercentage = useMemo(() => {
    if (gameState.status === 'checkmate') {
      return gameState.winner === 'white' ? 100 : 0;
    }
    // Sigmoid-like function to map evaluation to percentage
    const normalized = Math.tanh(evaluation / 10) * 45 + 50;
    return Math.max(5, Math.min(95, normalized));
  }, [evaluation, gameState]);

  const displayEval = useMemo(() => {
    if (gameState.status === 'checkmate') {
      return gameState.winner === 'white' ? '+M' : '-M';
    }
    if (evaluation === 0) return '0.0';
    const sign = evaluation > 0 ? '+' : '';
    return `${sign}${evaluation.toFixed(1)}`;
  }, [evaluation, gameState]);

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-6 h-48 bg-piece-black rounded overflow-hidden border border-border">
        <div
          className="absolute bottom-0 left-0 right-0 bg-piece-white transition-all duration-300"
          style={{ height: `${whitePercentage}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`text-xs font-bold rotate-90 whitespace-nowrap ${
              whitePercentage > 50 ? 'text-piece-black' : 'text-piece-white'
            }`}
          >
            {displayEval}
          </span>
        </div>
      </div>
    </div>
  );
}
