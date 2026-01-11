// src/lib/chess-engine.ts

export type Piece = {
  type: string;
  color: "white" | "black";
};

export type Move = {
  from: { row: number; col: number };
  to: { row: number; col: number };
};

export type GameState = {
  board: (Piece | null)[][];
  turn: "white" | "black";
  status: "playing" | "white_wins" | "black_wins" | "draw";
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

// SUPER simple "legal moves" placeholder
export function getLegalMoves(state: GameState, from: { row: number; col: number }) {
  const piece = state.board[from.row][from.col];
  if (!piece) return [];

  const moves: { row: number; col: number }[] = [];

  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];

  for (let [dr, dc] of dirs) {
    const r = from.row + dr;
    const c = from.col + dc;
    if (r >= 0 && r < 8 && c >= 0 && c < 8) {
      moves.push({ row: r, col: c });
    }
  }

  return moves;
}

export function makeMove(
  state: GameState,
  from: { row: number; col: number },
  to: { row: number; col: number }
): GameState | null {
  const piece = state.board[from.row][from.col];
  if (!piece) return null;

  const legal = getLegalMoves(state, from);
  if (!legal.find((m) => m.row === to.row && m.col === to.col)) {
    return null;
  }

  const newBoard = state.board.map((r) => r.slice());
  newBoard[to.row][to.col] = piece;
  newBoard[from.row][from.col] = null;

  return {
    board: newBoard,
    turn: state.turn === "white" ? "black" : "white",
    status: "playing",
    moveHistory: [...state.moveHistory, { from, to }]
  };
}

// Optional: convert move to chess notation (ex: e2 → e4)
export function getMoveNotation(move: Move): string {
  const files = 'abcdefgh';
  return `${files[move.from.col]}${8 - move.from.row} -> ${files[move.to.col]}${8 - move.to.row}`;
}

// Bot Logic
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
  // Random move for now (placeholder for difficulty)
  return legalMoves[Math.floor(Math.random() * legalMoves.length)];
}

// FEN Generator
export function getFen(state: GameState): string {
  let fen = "";
  for (let r = 0; r < 8; r++) {
    let empty = 0;
    for (let c = 0; c < 8; c++) {
      const p = state.board[r][c];
      if (!p) { empty++; } else {
        if (empty > 0) { fen += empty; empty = 0; }
        const char = p.type === "knight" ? "n" : p.type[0];
        fen += p.color === "white" ? char.toUpperCase() : char.toLowerCase();
      }
    }
    if (empty > 0) fen += empty;
    if (r < 7) fen += "/";
  }
  fen += ` ${state.turn[0]} - - 0 1`;
  return fen;
}
