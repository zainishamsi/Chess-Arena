// PGN (Portable Game Notation) Parser and Generator

import { GameState, Move, PieceType, createInitialGameState, makeMove, getMoveNotation } from './chess-engine';

interface PGNTags {
  Event?: string;
  Site?: string;
  Date?: string;
  Round?: string;
  White?: string;
  Black?: string;
  Result?: string;
  [key: string]: string | undefined;
}

export interface ParsedPGN {
  tags: PGNTags;
  moves: string[];
  result: string;
}

// Generate PGN from game state
export function generatePGN(state: GameState, tags?: Partial<PGNTags>): string {
  const defaultTags: PGNTags = {
    Event: 'Chess Arena Game',
    Site: 'Chess Arena',
    Date: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
    Round: '1',
    White: 'Player',
    Black: 'Opponent',
    Result: getResultString(state),
    ...tags,
  };

  // Build header
  let pgn = '';
  for (const [key, value] of Object.entries(defaultTags)) {
    if (value) {
      pgn += `[${key} "${value}"]\n`;
    }
  }
  pgn += '\n';

  // Build moves
  const moveStrings: string[] = [];
  for (let i = 0; i < state.moveHistory.length; i++) {
    const move = state.moveHistory[i];
    const notation = getMoveNotation(move);
    
    if (i % 2 === 0) {
      moveStrings.push(`${Math.floor(i / 2) + 1}. ${notation}`);
    } else {
      moveStrings[moveStrings.length - 1] += ` ${notation}`;
    }
  }

  pgn += moveStrings.join(' ');
  
  // Add result
  const result = getResultString(state);
  if (result !== '*') {
    pgn += ` ${result}`;
  }

  return pgn;
}

function getResultString(state: GameState): string {
  if (state.status === 'checkmate') {
    return state.winner === 'white' ? '1-0' : '0-1';
  }
  if (state.status === 'stalemate' || state.status === 'draw') {
    return '1/2-1/2';
  }
  return '*';
}

// Parse PGN string
export function parsePGN(pgn: string): ParsedPGN | null {
  try {
    const tags: PGNTags = {};
    const lines = pgn.split('\n');
    let moveText = '';
    
    for (const line of lines) {
      const trimmed = line.trim();
      
      // Parse tags
      const tagMatch = trimmed.match(/^\[(\w+)\s+"(.*)"\]$/);
      if (tagMatch) {
        tags[tagMatch[1]] = tagMatch[2];
        continue;
      }
      
      // Collect move text
      if (trimmed && !trimmed.startsWith('[')) {
        moveText += ' ' + trimmed;
      }
    }

    // Parse moves
    moveText = moveText
      .replace(/\{[^}]*\}/g, '') // Remove comments
      .replace(/\([^)]*\)/g, '') // Remove variations
      .replace(/\$\d+/g, '') // Remove NAGs
      .trim();

    // Extract result
    let result = '*';
    const resultMatch = moveText.match(/(1-0|0-1|1\/2-1\/2|\*)$/);
    if (resultMatch) {
      result = resultMatch[1];
      moveText = moveText.replace(resultMatch[0], '').trim();
    }

    // Parse individual moves
    const moves: string[] = [];
    const movePattern = /(\d+\.+)?\s*([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?|O-O-O|O-O)([+#])?/g;
    let match;
    
    while ((match = movePattern.exec(moveText)) !== null) {
      moves.push(match[2] + (match[3] || ''));
    }

    return { tags, moves, result };
  } catch (e) {
    console.error('Failed to parse PGN:', e);
    return null;
  }
}

// Replay PGN moves to get game state at specific move
export function replayPGNMoves(moves: string[], upToMove?: number): GameState | null {
  let state = createInitialGameState();
  const movesToReplay = upToMove !== undefined ? moves.slice(0, upToMove) : moves;
  
  for (const moveNotation of movesToReplay) {
    const possibleMove = findMoveFromNotation(state, moveNotation);
    if (!possibleMove) {
      console.error('Invalid move in PGN:', moveNotation);
      return null;
    }
    
    const newState = makeMove(state, possibleMove.from, possibleMove.to, possibleMove.promotion);
    if (!newState) {
      console.error('Move failed:', moveNotation);
      return null;
    }
    state = newState;
  }
  
  return state;
}

function findMoveFromNotation(state: GameState, notation: string): { from: { row: number; col: number }; to: { row: number; col: number }; promotion?: PieceType } | null {
  // Handle castling
  if (notation === 'O-O' || notation === 'O-O-O') {
    const row = state.currentTurn === 'white' ? 7 : 0;
    const toCol = notation === 'O-O' ? 6 : 2;
    return { from: { row, col: 4 }, to: { row, col: toCol } };
  }

  // Remove check/checkmate indicators
  notation = notation.replace(/[+#]$/, '');

  // Parse promotion
  let promotion: PieceType | undefined;
  const promotionMatch = notation.match(/=([QRBN])$/);
  if (promotionMatch) {
    promotion = pieceFromLetter(promotionMatch[1]);
    notation = notation.replace(/=[QRBN]$/, '');
  }

  // Parse target square
  const targetMatch = notation.match(/([a-h])([1-8])$/);
  if (!targetMatch) return null;
  
  const toCol = targetMatch[1].charCodeAt(0) - 97;
  const toRow = 8 - parseInt(targetMatch[2]);
  const to = { row: toRow, col: toCol };

  // Parse piece type
  const pieceMatch = notation.match(/^([KQRBN])/);
  const pieceType: PieceType = pieceMatch ? pieceFromLetter(pieceMatch[1])! : 'pawn';

  // Parse disambiguation
  const disambig = notation.replace(/^[KQRBN]?/, '').replace(/x?[a-h][1-8]$/, '');
  let fileHint: number | null = null;
  let rankHint: number | null = null;
  
  if (disambig) {
    if (/[a-h]/.test(disambig)) {
      fileHint = disambig.match(/[a-h]/)![0].charCodeAt(0) - 97;
    }
    if (/[1-8]/.test(disambig)) {
      rankHint = 8 - parseInt(disambig.match(/[1-8]/)![0]);
    }
  }

  // Find the piece that can make this move
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = state.board[row][col];
      if (!piece || piece.color !== state.currentTurn || piece.type !== pieceType) continue;
      
      if (fileHint !== null && col !== fileHint) continue;
      if (rankHint !== null && row !== rankHint) continue;
      
      // Check if this piece can move to the target
      const testMove = makeMove(state, { row, col }, to, promotion);
      if (testMove) {
        return { from: { row, col }, to, promotion };
      }
    }
  }

  return null;
}

function pieceFromLetter(letter: string): PieceType | undefined {
  const map: Record<string, PieceType> = {
    K: 'king',
    Q: 'queen',
    R: 'rook',
    B: 'bishop',
    N: 'knight',
  };
  return map[letter.toUpperCase()];
}

// Save game to localStorage
export function saveGameToStorage(state: GameState, name: string): void {
  const savedGames = getSavedGames();
  savedGames[name] = {
    pgn: generatePGN(state),
    timestamp: Date.now(),
  };
  localStorage.setItem('chess-saved-games', JSON.stringify(savedGames));
}

// Get all saved games
export function getSavedGames(): Record<string, { pgn: string; timestamp: number }> {
  try {
    const saved = localStorage.getItem('chess-saved-games');
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

// Load game from storage
export function loadGameFromStorage(name: string): GameState | null {
  const savedGames = getSavedGames();
  const saved = savedGames[name];
  if (!saved) return null;
  
  const parsed = parsePGN(saved.pgn);
  if (!parsed) return null;
  
  return replayPGNMoves(parsed.moves);
}

// Delete saved game
export function deleteGameFromStorage(name: string): void {
  const savedGames = getSavedGames();
  delete savedGames[name];
  localStorage.setItem('chess-saved-games', JSON.stringify(savedGames));
}

// Auto-save current game
export function autoSaveGame(state: GameState): void {
  if (state.moveHistory.length > 0) {
    localStorage.setItem('chess-autosave', generatePGN(state));
  }
}

// Load auto-saved game
export function loadAutoSave(): GameState | null {
  try {
    const pgn = localStorage.getItem('chess-autosave');
    if (!pgn) return null;
    
    const parsed = parsePGN(pgn);
    if (!parsed) return null;
    
    return replayPGNMoves(parsed.moves);
  } catch {
    return null;
  }
}

// Clear auto-save
export function clearAutoSave(): void {
  localStorage.removeItem('chess-autosave');
}
