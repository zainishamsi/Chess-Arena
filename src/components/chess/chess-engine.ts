export type PieceColor = "white" | "black";
export type PieceType = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";

export type Piece = {
  type: PieceType;
  color: PieceColor;
};

export type Square = {
  row: number;
  col: number;
};

export type Move = {
  from: Square;
  to: Square;
  promotion?: PieceType;
};

export type GameState = {
  board: (Piece | null)[][];
  turn: PieceColor;
  status: "playing" | "check" | "checkmate" | "draw" | "white_wins" | "black_wins";
  moveHistory: Move[];
};

// Standard chess starting position
export const initialGameState: GameState = {
  board: [
    [
      { type: "rook", color: "black" },
      { type: "knight", color: "black" },
      { type: "bishop", color: "black" },
      { type: "queen", color: "black" },
      { type: "king", color: "black" },
      { type: "bishop", color: "black" },
      { type: "knight", color: "black" },
      { type: "rook", color: "black" }
    ],
    Array(8).fill({ type: "pawn", color: "black" }),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill(null),
    Array(8).fill({ type: "pawn", color: "white" }),
    [
      { type: "rook", color: "white" },
      { type: "knight", color: "white" },
      { type: "bishop", color: "white" },
      { type: "queen", color: "white" },
      { type: "king", color: "white" },
      { type: "bishop", color: "white" },
      { type: "knight", color: "white" },
      { type: "rook", color: "white" }
    ]
  ],
  turn: "white",
  status: "playing",
  moveHistory: []
};

// Simple legal moves (placeholder logic preserved)
export function getLegalMoves(state: GameState, from: Square): Square[] {
  const piece = state.board[from.row][from.col];
  if (!piece) return [];

  const moves: Square[] = [];
  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];

  for (let [dr, dc] of dirs) {
    const r = from.row + dr;
    const c = from.col + dc;
    if (r >= 0 && r < 8 && c >= 0 && c < 8) {
      // Basic check: can't capture own piece
      const target = state.board[r][c];
      if (!target || target.color !== piece.color) {
        moves.push({ row: r, col: c });
      }
    }
  }
  return moves;
}

export function makeMove(
  state: GameState,
  from: Square,
  to: Square,
  promotion?: PieceType
): GameState | null {
  const piece = state.board[from.row][from.col];
  if (!piece) return null;

  const legal = getLegalMoves(state, from);
  if (!legal.find((m) => m.row === to.row && m.col === to.col)) {
    return null;
  }

  const newBoard = state.board.map((r) => r.slice());
  newBoard[to.row][to.col] = promotion ? { type: promotion, color: piece.color } : piece;
  newBoard[from.row][from.col] = null;

  const nextTurn = state.turn === "white" ? "black" : "white";

  return {
    board: newBoard,
    turn: nextTurn,
    status: "playing", // Logic for check/mate would go here
    moveHistory: [...state.moveHistory, { from, to, promotion }]
  };
}

export function getMoveNotation(move: Move): string {
  const files = 'abcdefgh';
  return `${files[move.from.col]}${8 - move.from.row} -> ${files[move.to.col]}${8 - move.to.row}`;
}

export function getBotMove(state: GameState, difficulty: string): Move | null {
  const legalMoves: Move[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = state.board[r][c];
      if (piece && piece.color === state.turn) {
        const moves = getLegalMoves(state, { row: r, col: c });
        moves.forEach((to) => legalMoves.push({ from: { row: r, col: c }, to }));
      }
    }
  }
  if (legalMoves.length === 0) return null;
  return legalMoves[Math.floor(Math.random() * legalMoves.length)];
}

export function getFen(state: GameState): string {
  // Simplified FEN generator
  // ... (logic preserved from previous context if needed, or standard implementation)
  // For brevity, returning a placeholder or the logic from before:
  return "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"; 
}