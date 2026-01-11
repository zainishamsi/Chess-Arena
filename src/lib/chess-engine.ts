// Chess Engine - Complete chess logic implementation

export type PieceType = 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king';
export type PieceColor = 'white' | 'black';

export interface Piece {
  type: PieceType;
  color: PieceColor;
  hasMoved?: boolean;
}

export interface Square {
  row: number;
  col: number;
}

export interface Move {
  from: Square;
  to: Square;
  piece: Piece;
  captured?: Piece;
  isEnPassant?: boolean;
  isCastling?: 'kingside' | 'queenside';
  promotion?: PieceType;
}

export type Board = (Piece | null)[][];

export type GameStatus = 'playing' | 'check' | 'checkmate' | 'stalemate' | 'draw';

export interface GameState {
  board: Board;
  currentTurn: PieceColor;
  status: GameStatus;
  winner: PieceColor | null;
  moveHistory: Move[];
  enPassantTarget: Square | null;
  halfMoveClock: number;
  positionHistory: string[];
}

// Initialize the chess board with all pieces in starting positions
export function createInitialBoard(): Board {
  const board: Board = Array(8).fill(null).map(() => Array(8).fill(null));
  
  // Place pawns
  for (let col = 0; col < 8; col++) {
    board[1][col] = { type: 'pawn', color: 'black', hasMoved: false };
    board[6][col] = { type: 'pawn', color: 'white', hasMoved: false };
  }
  
  // Place rooks
  board[0][0] = { type: 'rook', color: 'black', hasMoved: false };
  board[0][7] = { type: 'rook', color: 'black', hasMoved: false };
  board[7][0] = { type: 'rook', color: 'white', hasMoved: false };
  board[7][7] = { type: 'rook', color: 'white', hasMoved: false };
  
  // Place knights
  board[0][1] = { type: 'knight', color: 'black' };
  board[0][6] = { type: 'knight', color: 'black' };
  board[7][1] = { type: 'knight', color: 'white' };
  board[7][6] = { type: 'knight', color: 'white' };
  
  // Place bishops
  board[0][2] = { type: 'bishop', color: 'black' };
  board[0][5] = { type: 'bishop', color: 'black' };
  board[7][2] = { type: 'bishop', color: 'white' };
  board[7][5] = { type: 'bishop', color: 'white' };
  
  // Place queens
  board[0][3] = { type: 'queen', color: 'black' };
  board[7][3] = { type: 'queen', color: 'white' };
  
  // Place kings
  board[0][4] = { type: 'king', color: 'black', hasMoved: false };
  board[7][4] = { type: 'king', color: 'white', hasMoved: false };
  
  return board;
}

export function createInitialGameState(): GameState {
  return {
    board: createInitialBoard(),
    currentTurn: 'white',
    status: 'playing',
    winner: null,
    moveHistory: [],
    enPassantTarget: null,
    halfMoveClock: 0,
    positionHistory: [],
  };
}

function isInBounds(row: number, col: number): boolean {
  return row >= 0 && row < 8 && col >= 0 && col < 8;
}

function findKing(board: Board, color: PieceColor): Square | null {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece?.type === 'king' && piece.color === color) {
        return { row, col };
      }
    }
  }
  return null;
}

function isSquareAttacked(board: Board, square: Square, byColor: PieceColor): boolean {
  const { row, col } = square;
  
  // Check pawn attacks
  const pawnDir = byColor === 'white' ? 1 : -1;
  for (const dc of [-1, 1]) {
    const pr = row + pawnDir;
    const pc = col + dc;
    if (isInBounds(pr, pc)) {
      const piece = board[pr][pc];
      if (piece?.type === 'pawn' && piece.color === byColor) return true;
    }
  }
  
  // Check knight attacks
  const knightMoves = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1]
  ];
  for (const [dr, dc] of knightMoves) {
    const nr = row + dr;
    const nc = col + dc;
    if (isInBounds(nr, nc)) {
      const piece = board[nr][nc];
      if (piece?.type === 'knight' && piece.color === byColor) return true;
    }
  }
  
  // Check king attacks
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const kr = row + dr;
      const kc = col + dc;
      if (isInBounds(kr, kc)) {
        const piece = board[kr][kc];
        if (piece?.type === 'king' && piece.color === byColor) return true;
      }
    }
  }
  
  // Check sliding pieces (rook, bishop, queen)
  const directions = [
    [0, 1], [0, -1], [1, 0], [-1, 0],  // Rook directions
    [1, 1], [1, -1], [-1, 1], [-1, -1]  // Bishop directions
  ];

  for (const [dr, dc] of directions) {
    let r = row + dr;
    let c = col + dc;
    const isRookDirection = Math.abs(dr) + Math.abs(dc) === 1;

    while (isInBounds(r, c)) {
      const piece = board[r][c];
      if (piece) {
        if (piece.color === byColor) {
          if (piece.type === 'queen') return true;
          if (piece.type === 'rook' && isRookDirection) return true;
          if (piece.type === 'bishop' && !isRookDirection) return true;
        }
        break;
      }
      r += dr;
      c += dc;
    }
  }
  
  return false;
}

function isInCheck(board: Board, color: PieceColor): boolean {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  const opponent = color === 'white' ? 'black' : 'white';
  return isSquareAttacked(board, kingPos, opponent);
}

function getPseudoLegalMoves(board: Board, from: Square, enPassantTarget: Square | null): Square[] {
  const piece = board[from.row][from.col];
  if (!piece) return [];
  
  const moves: Square[] = [];
  const { row, col } = from;
  const color = piece.color;
  
  switch (piece.type) {
    case 'pawn': {
      const dir = color === 'white' ? -1 : 1;
      const startRow = color === 'white' ? 6 : 1;
      
      // Forward move
      if (isInBounds(row + dir, col) && !board[row + dir][col]) {
        moves.push({ row: row + dir, col });
        // Double move from start
        if (row === startRow && !board[row + 2 * dir][col]) {
          moves.push({ row: row + 2 * dir, col });
        }
      }
      
      // Captures
      for (const dc of [-1, 1]) {
        const nr = row + dir;
        const nc = col + dc;
        if (isInBounds(nr, nc)) {
          const target = board[nr][nc];
          if (target && target.color !== color) {
            moves.push({ row: nr, col: nc });
          }
          // En passant
          if (enPassantTarget && enPassantTarget.row === nr && enPassantTarget.col === nc) {
            moves.push({ row: nr, col: nc });
          }
        }
      }
      break;
    }
    
    case 'knight': {
      const knightMoves = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2], [1, 2], [2, -1], [2, 1]
      ];
      for (const [dr, dc] of knightMoves) {
        const nr = row + dr;
        const nc = col + dc;
        if (isInBounds(nr, nc)) {
          const target = board[nr][nc];
          if (!target || target.color !== color) {
            moves.push({ row: nr, col: nc });
          }
        }
      }
      break;
    }
    
    case 'bishop': {
      const directions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
      for (const [dr, dc] of directions) {
        let r = row + dr;
        let c = col + dc;
        while (isInBounds(r, c)) {
          const target = board[r][c];
          if (!target) {
            moves.push({ row: r, col: c });
          } else {
            if (target.color !== color) moves.push({ row: r, col: c });
            break;
          }
          r += dr;
          c += dc;
        }
      }
      break;
    }
    
    case 'rook': {
      const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
      for (const [dr, dc] of directions) {
        let r = row + dr;
        let c = col + dc;
        while (isInBounds(r, c)) {
          const target = board[r][c];
          if (!target) {
            moves.push({ row: r, col: c });
          } else {
            if (target.color !== color) moves.push({ row: r, col: c });
            break;
          }
          r += dr;
          c += dc;
        }
      }
      break;
    }
    
    case 'queen': {
      const directions = [
        [0, 1], [0, -1], [1, 0], [-1, 0],
        [1, 1], [1, -1], [-1, 1], [-1, -1]
      ];
      for (const [dr, dc] of directions) {
        let r = row + dr;
        let c = col + dc;
        while (isInBounds(r, c)) {
          const target = board[r][c];
          if (!target) {
            moves.push({ row: r, col: c });
          } else {
            if (target.color !== color) moves.push({ row: r, col: c });
            break;
          }
          r += dr;
          c += dc;
        }
      }
      break;
    }
    
    case 'king': {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (isInBounds(nr, nc)) {
            const target = board[nr][nc];
            if (!target || target.color !== color) {
              moves.push({ row: nr, col: nc });
            }
          }
        }
      }
      break;
    }
  }
  
  return moves;
}

function simulateMove(board: Board, from: Square, to: Square, enPassantTarget: Square | null): Board {
  const newBoard = board.map(row => [...row]);
  const piece = newBoard[from.row][from.col];
  
  // Handle en passant capture
  if (piece?.type === 'pawn' && enPassantTarget &&
      to.row === enPassantTarget.row && to.col === enPassantTarget.col) {
    const capturedRow = piece.color === 'white' ? to.row + 1 : to.row - 1;
    newBoard[capturedRow][to.col] = null;
  }
  
  newBoard[to.row][to.col] = piece ? { ...piece, hasMoved: true } : null;
  newBoard[from.row][from.col] = null;
  
  return newBoard;
}

export function getLegalMoves(state: GameState, from: Square): Square[] {
  const piece = state.board[from.row][from.col];
  if (!piece || piece.color !== state.currentTurn) return [];
  
  const pseudoLegal = getPseudoLegalMoves(state.board, from, state.enPassantTarget);
  const legal: Square[] = [];
  
  for (const to of pseudoLegal) {
    const newBoard = simulateMove(state.board, from, to, state.enPassantTarget);
    if (!isInCheck(newBoard, piece.color)) {
      legal.push(to);
    }
  }
  
  // Add castling moves for king
  if (piece.type === 'king' && !piece.hasMoved && !isInCheck(state.board, piece.color)) {
    const row = piece.color === 'white' ? 7 : 0;
    
    // Kingside castling
    const kingsideRook = state.board[row][7];
    if (kingsideRook?.type === 'rook' && !kingsideRook.hasMoved) {
      const opponent = piece.color === 'white' ? 'black' : 'white';
      if (!state.board[row][5] && !state.board[row][6] &&
          !isSquareAttacked(state.board, { row, col: 5 }, opponent) &&
          !isSquareAttacked(state.board, { row, col: 6 }, opponent)) {
        legal.push({ row, col: 6 });
      }
    }
    
    // Queenside castling
    const queensideRook = state.board[row][0];
    if (queensideRook?.type === 'rook' && !queensideRook.hasMoved) {
      const opponent = piece.color === 'white' ? 'black' : 'white';
      if (!state.board[row][1] && !state.board[row][2] && !state.board[row][3] &&
          !isSquareAttacked(state.board, { row, col: 2 }, opponent) &&
          !isSquareAttacked(state.board, { row, col: 3 }, opponent)) {
        legal.push({ row, col: 2 });
      }
    }
  }
  
  return legal;
}

function hasLegalMoves(state: GameState, color: PieceColor): boolean {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = state.board[row][col];
      if (piece?.color === color) {
        const tempState = { ...state, currentTurn: color };
        if (getLegalMoves(tempState, { row, col }).length > 0) {
          return true;
        }
      }
    }
  }
  return false;
}

function boardToString(board: Board): string {
  return board.map(row =>
    row.map(piece => piece ? `${piece.color[0]}${piece.type[0]}` : '--').join('')
  ).join('');
}

export function makeMove(state: GameState, from: Square, to: Square, promotionPiece?: PieceType): GameState | null {
  const legalMoves = getLegalMoves(state, from);
  const isLegal = legalMoves.some(m => m.row === to.row && m.col === to.col);
  
  if (!isLegal) return null;
  
  const piece = state.board[from.row][from.col]!;
  const newBoard = state.board.map(row => [...row]);
  let captured = newBoard[to.row][to.col];
  let enPassantTarget: Square | null = null;
  let halfMoveClock = state.halfMoveClock + 1;
  
  const move: Move = {
    from,
    to,
    piece: { ...piece },
    captured: captured || undefined,
  };
  
  // Handle special moves
  if (piece.type === 'pawn') {
    halfMoveClock = 0;
    
    // En passant capture
    if (state.enPassantTarget &&
        to.row === state.enPassantTarget.row && to.col === state.enPassantTarget.col) {
      const capturedRow = piece.color === 'white' ? to.row + 1 : to.row - 1;
      captured = newBoard[capturedRow][to.col];
      newBoard[capturedRow][to.col] = null;
      move.captured = captured || undefined;
      move.isEnPassant = true;
    }
    
    // Set en passant target for double move
    if (Math.abs(to.row - from.row) === 2) {
      enPassantTarget = { row: (from.row + to.row) / 2, col: from.col };
    }
    
    // Pawn promotion
    if (to.row === 0 || to.row === 7) {
      const promoteTo = promotionPiece || 'queen';
      newBoard[to.row][to.col] = { type: promoteTo, color: piece.color };
      move.promotion = promoteTo;
    } else {
      newBoard[to.row][to.col] = { ...piece, hasMoved: true };
    }
  } else if (piece.type === 'king' && Math.abs(to.col - from.col) === 2) {
    // Castling
    const isKingside = to.col > from.col;
    move.isCastling = isKingside ? 'kingside' : 'queenside';
    
    const rookFromCol = isKingside ? 7 : 0;
    const rookToCol = isKingside ? 5 : 3;
    const rook = newBoard[from.row][rookFromCol]!;
    
    newBoard[from.row][rookToCol] = { ...rook, hasMoved: true };
    newBoard[from.row][rookFromCol] = null;
    newBoard[to.row][to.col] = { ...piece, hasMoved: true };
  } else {
    newBoard[to.row][to.col] = { ...piece, hasMoved: true };
  }
  
  if (captured) halfMoveClock = 0;
  newBoard[from.row][from.col] = null;
  
  const nextTurn: PieceColor = state.currentTurn === 'white' ? 'black' : 'white';
  const positionString = boardToString(newBoard) + nextTurn;
  const newPositionHistory = [...state.positionHistory, positionString];
  
  const newState: GameState = {
    board: newBoard,
    currentTurn: nextTurn,
    status: 'playing',
    winner: null,
    moveHistory: [...state.moveHistory, move],
    enPassantTarget,
    halfMoveClock,
    positionHistory: newPositionHistory,
  };
  
  // Check game status
  const inCheck = isInCheck(newBoard, nextTurn);
  const hasMovesLeft = hasLegalMoves(newState, nextTurn);
  
  if (inCheck && !hasMovesLeft) {
    newState.status = 'checkmate';
    newState.winner = state.currentTurn;
  } else if (!inCheck && !hasMovesLeft) {
    newState.status = 'stalemate';
  } else if (inCheck) {
    newState.status = 'check';
  }
  
  // Check for draws
  if (halfMoveClock >= 100) {
    newState.status = 'draw';
  }
  
  // Threefold repetition
  const positionCount = newPositionHistory.filter(p => p === positionString).length;
  if (positionCount >= 3) {
    newState.status = 'draw';
  }
  
  return newState;
}

export function getSquareNotation(square: Square): string {
  const file = String.fromCharCode(97 + square.col);
  const rank = 8 - square.row;
  return `${file}${rank}`;
}

export function getMoveNotation(move: Move): string {
  const from = getSquareNotation(move.from);
  const to = getSquareNotation(move.to);
  const pieceSymbol = move.piece.type === 'pawn' ? '' :
    move.piece.type === 'knight' ? 'N' :
    move.piece.type[0].toUpperCase();
  const capture = move.captured ? 'x' : '';
  const promotion = move.promotion ? `=${move.promotion[0].toUpperCase()}` : '';
  
  if (move.isCastling === 'kingside') return 'O-O';
  if (move.isCastling === 'queenside') return 'O-O-O';
  
  return `${pieceSymbol}${from}${capture}${to}${promotion}`;
}
