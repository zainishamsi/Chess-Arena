import { Move, PieceType, PieceColor } from '@/lib/chess-engine';

interface CapturedPiecesProps {
  moves: Move[];
}

const PIECE_VALUES: Record<PieceType, number> = {
  pawn: 1,
  knight: 3,
  bishop: 3,
  rook: 5,
  queen: 9,
  king: 0,
};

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

const PIECE_ORDER: PieceType[] = ['queen', 'rook', 'bishop', 'knight', 'pawn'];

export function CapturedPieces({ moves }: CapturedPiecesProps) {
  // Calculate captured pieces
  const capturedByWhite: PieceType[] = [];
  const capturedByBlack: PieceType[] = [];

  for (const move of moves) {
    if (move.captured) {
      if (move.piece.color === 'white') {
        capturedByWhite.push(move.captured.type);
      } else {
        capturedByBlack.push(move.captured.type);
      }
    }
  }

  // Sort by value
  const sortPieces = (pieces: PieceType[]) => {
    return [...pieces].sort((a, b) => PIECE_ORDER.indexOf(a) - PIECE_ORDER.indexOf(b));
  };

  // Calculate material advantage
  const whiteValue = capturedByWhite.reduce((sum, p) => sum + PIECE_VALUES[p], 0);
  const blackValue = capturedByBlack.reduce((sum, p) => sum + PIECE_VALUES[p], 0);
  const advantage = whiteValue - blackValue;

  const PieceRow = ({ pieces, color }: { pieces: PieceType[]; color: PieceColor }) => {
    const sorted = sortPieces(pieces);
    const displayColor = color === 'white' ? 'black' : 'white'; // Show captured enemy pieces
    
    return (
      <div className="flex items-center gap-1 min-h-[24px]">
        <span className={`text-xs font-medium w-6 ${color === 'white' ? 'text-piece-white' : 'text-piece-black'}`}>
          {color === 'white' ? '○' : '●'}
        </span>
        <div className="flex flex-wrap gap-0.5">
          {sorted.map((piece, i) => (
            <span
              key={i}
              className={`text-lg leading-none ${displayColor === 'white' ? 'text-piece-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]' : 'text-piece-black'}`}
            >
              {PIECE_SYMBOLS[displayColor][piece]}
            </span>
          ))}
        </div>
        {/* Show advantage next to the player who has it */}
        {((color === 'white' && advantage > 0) || (color === 'black' && advantage < 0)) && (
          <span className="text-xs font-bold text-primary ml-auto">
            +{Math.abs(advantage)}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border p-3">
      <h3 className="text-sm font-semibold text-muted-foreground mb-2">Captured Pieces</h3>
      <div className="space-y-1">
        <PieceRow pieces={capturedByWhite} color="white" />
        <PieceRow pieces={capturedByBlack} color="black" />
      </div>
    </div>
  );
}
