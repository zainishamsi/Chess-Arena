import { PieceType, PieceColor } from '@/lib/chess-engine';

interface ChessPieceProps {
  type: PieceType;
  color: PieceColor;
  isDragging?: boolean;
}

const PIECE_SYMBOLS: Record<PieceColor, Record<PieceType, string>> = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙',
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟',
  },
};

export function ChessPiece({ type, color, isDragging }: ChessPieceProps) {
  return (
    <div
      className={`
        chess-piece select-none text-5xl sm:text-6xl leading-none
        transition-transform duration-100
        ${isDragging ? 'scale-110 opacity-80' : ''}
        ${color === 'white' ? 'text-piece-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]' : 'text-piece-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.2)]'}
      `}
      style={{ cursor: 'grab' }}
    >
      {PIECE_SYMBOLS[color][type]}
    </div>
  );
}
