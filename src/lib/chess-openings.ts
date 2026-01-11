// Chess Opening Book - Common chess openings database

export interface ChessOpening {
  name: string;
  eco: string; // Encyclopedia of Chess Openings code
  moves: string; // PGN-style moves
  description?: string;
}

// Common chess openings organized by first moves
export const chessOpenings: ChessOpening[] = [
  // King's Pawn Openings (1. e4)
  { name: "King's Pawn Opening", eco: "B00", moves: "1.e4", description: "The most popular first move" },
  { name: "Sicilian Defense", eco: "B20", moves: "1.e4 c5", description: "Black's most popular reply to 1.e4" },
  { name: "Sicilian Defense: Open", eco: "B32", moves: "1.e4 c5 2.Nf3 Nc6 3.d4", description: "The main line Sicilian" },
  { name: "Sicilian Defense: Najdorf Variation", eco: "B90", moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6", description: "Bobby Fischer's favorite" },
  { name: "Sicilian Defense: Dragon Variation", eco: "B70", moves: "1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6", description: "Sharp and aggressive" },
  { name: "French Defense", eco: "C00", moves: "1.e4 e6", description: "Solid but somewhat passive" },
  { name: "French Defense: Advance Variation", eco: "C02", moves: "1.e4 e6 2.d4 d5 3.e5", description: "White gains space" },
  { name: "French Defense: Winawer Variation", eco: "C15", moves: "1.e4 e6 2.d4 d5 3.Nc3 Bb4", description: "Complex and sharp" },
  { name: "Caro-Kann Defense", eco: "B10", moves: "1.e4 c6", description: "Solid and reliable" },
  { name: "Caro-Kann Defense: Advance Variation", eco: "B12", moves: "1.e4 c6 2.d4 d5 3.e5", description: "Space advantage for White" },
  { name: "Caro-Kann Defense: Classical Variation", eco: "B18", moves: "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5", description: "The main line" },
  { name: "Pirc Defense", eco: "B07", moves: "1.e4 d6 2.d4 Nf6 3.Nc3 g6", description: "Hypermodern approach" },
  { name: "Scandinavian Defense", eco: "B01", moves: "1.e4 d5", description: "Aggressive queen development" },
  { name: "Alekhine's Defense", eco: "B02", moves: "1.e4 Nf6", description: "Provocative knight development" },
  { name: "Italian Game", eco: "C50", moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4", description: "Classical development" },
  { name: "Italian Game: Giuoco Piano", eco: "C53", moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5", description: "The quiet game" },
  { name: "Italian Game: Evans Gambit", eco: "C51", moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4", description: "Aggressive pawn sacrifice" },
  { name: "Italian Game: Fried Liver Attack", eco: "C57", moves: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7", description: "Spectacular attack" },
  { name: "Ruy Lopez", eco: "C60", moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5", description: "The Spanish Game - highly strategic" },
  { name: "Ruy Lopez: Berlin Defense", eco: "C65", moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6", description: "The Berlin Wall" },
  { name: "Ruy Lopez: Morphy Defense", eco: "C78", moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5 a6", description: "The main line" },
  { name: "Ruy Lopez: Closed", eco: "C84", moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7", description: "Typical closed position" },
  { name: "Ruy Lopez: Marshall Attack", eco: "C89", moves: "1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.c3 d5", description: "Famous gambit" },
  { name: "Scotch Game", eco: "C44", moves: "1.e4 e5 2.Nf3 Nc6 3.d4", description: "Open and tactical" },
  { name: "Petrov's Defense", eco: "C42", moves: "1.e4 e5 2.Nf3 Nf6", description: "Solid and symmetrical" },
  { name: "Four Knights Game", eco: "C46", moves: "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6", description: "Symmetrical and equal" },
  { name: "Vienna Game", eco: "C25", moves: "1.e4 e5 2.Nc3", description: "Prepares f4" },
  { name: "King's Gambit", eco: "C30", moves: "1.e4 e5 2.f4", description: "Romantic era favorite" },
  { name: "King's Gambit Accepted", eco: "C33", moves: "1.e4 e5 2.f4 exf4", description: "Black takes the pawn" },
  { name: "Bishop's Opening", eco: "C23", moves: "1.e4 e5 2.Bc4", description: "Flexible development" },
  { name: "Center Game", eco: "C21", moves: "1.e4 e5 2.d4 exd4 3.Qxd4", description: "Early queen development" },
  { name: "Danish Gambit", eco: "C21", moves: "1.e4 e5 2.d4 exd4 3.c3", description: "Aggressive pawn sacrifice" },

  // Queen's Pawn Openings (1. d4)
  { name: "Queen's Pawn Opening", eco: "A40", moves: "1.d4", description: "Second most popular first move" },
  { name: "Queen's Gambit", eco: "D06", moves: "1.d4 d5 2.c4", description: "Classic strategic opening" },
  { name: "Queen's Gambit Declined", eco: "D30", moves: "1.d4 d5 2.c4 e6", description: "Black maintains center pawn" },
  { name: "Queen's Gambit Declined: Orthodox Defense", eco: "D60", moves: "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7", description: "Classical approach" },
  { name: "Queen's Gambit Accepted", eco: "D20", moves: "1.d4 d5 2.c4 dxc4", description: "Black takes the gambit pawn" },
  { name: "Slav Defense", eco: "D10", moves: "1.d4 d5 2.c4 c6", description: "Solid and popular" },
  { name: "Semi-Slav Defense", eco: "D43", moves: "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6", description: "Flexible defense" },
  { name: "Catalan Opening", eco: "E00", moves: "1.d4 Nf6 2.c4 e6 3.g3", description: "Fianchetto approach" },
  { name: "King's Indian Defense", eco: "E60", moves: "1.d4 Nf6 2.c4 g6", description: "Hypermodern classic" },
  { name: "King's Indian Defense: Classical Variation", eco: "E90", moves: "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2", description: "Main line" },
  { name: "King's Indian Defense: Four Pawns Attack", eco: "E76", moves: "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4", description: "Aggressive space grab" },
  { name: "Grünfeld Defense", eco: "D80", moves: "1.d4 Nf6 2.c4 g6 3.Nc3 d5", description: "Counterattacking center" },
  { name: "Nimzo-Indian Defense", eco: "E20", moves: "1.d4 Nf6 2.c4 e6 3.Nc3 Bb4", description: "Capablanca's favorite" },
  { name: "Queen's Indian Defense", eco: "E12", moves: "1.d4 Nf6 2.c4 e6 3.Nf3 b6", description: "Flexible fianchetto" },
  { name: "Bogo-Indian Defense", eco: "E11", moves: "1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+", description: "Check and develop" },
  { name: "Dutch Defense", eco: "A80", moves: "1.d4 f5", description: "Aggressive counter" },
  { name: "Dutch Defense: Leningrad Variation", eco: "A87", moves: "1.d4 f5 2.c4 Nf6 3.g3 g6", description: "Fianchetto Dutch" },
  { name: "Benoni Defense", eco: "A60", moves: "1.d4 Nf6 2.c4 c5 3.d5", description: "Asymmetrical pawn structure" },
  { name: "Modern Benoni", eco: "A60", moves: "1.d4 Nf6 2.c4 c5 3.d5 e6", description: "Main line Benoni" },
  { name: "Budapest Gambit", eco: "A51", moves: "1.d4 Nf6 2.c4 e5", description: "Tricky gambit" },
  { name: "Trompowsky Attack", eco: "A45", moves: "1.d4 Nf6 2.Bg5", description: "Bishop pins knight early" },
  { name: "London System", eco: "A46", moves: "1.d4 Nf6 2.Nf3 d5 3.Bf4", description: "Solid system opening" },
  { name: "Torre Attack", eco: "A46", moves: "1.d4 Nf6 2.Nf3 e6 3.Bg5", description: "Pin-based system" },
  { name: "Colle System", eco: "D05", moves: "1.d4 d5 2.Nf3 Nf6 3.e3", description: "Quiet positional system" },
  
  // Flank Openings
  { name: "English Opening", eco: "A10", moves: "1.c4", description: "Flexible flank opening" },
  { name: "English Opening: Symmetrical Variation", eco: "A30", moves: "1.c4 c5", description: "Black mirrors" },
  { name: "English Opening: Reversed Sicilian", eco: "A20", moves: "1.c4 e5", description: "Sicilian with extra tempo" },
  { name: "Réti Opening", eco: "A04", moves: "1.Nf3", description: "Hypermodern classic" },
  { name: "King's Indian Attack", eco: "A07", moves: "1.Nf3 d5 2.g3", description: "Flexible attacking system" },
  { name: "Bird's Opening", eco: "A02", moves: "1.f4", description: "Flank pawn push" },
  { name: "Larsen's Opening", eco: "A01", moves: "1.b3", description: "Fianchetto from move one" },
  { name: "Nimzo-Larsen Attack", eco: "A01", moves: "1.b3", description: "Flexible development" },
  { name: "Polish Opening", eco: "A00", moves: "1.b4", description: "The Orangutan" },
  { name: "Grob's Attack", eco: "A00", moves: "1.g4", description: "Unorthodox choice" },
  { name: "Fianchetto Opening", eco: "A00", moves: "1.g3", description: "Quiet start" },
];

// Convert move notation to simple format for comparison
function simplifyMove(move: string): string {
  // Remove check symbols, capture symbols, and annotations
  return move.replace(/[+#x!?]/g, '').trim();
}

// Parse PGN moves into array of simple moves
function parsePgnMoves(pgn: string): string[] {
  // Remove move numbers and split
  const moves = pgn
    .replace(/\d+\./g, '')
    .split(/\s+/)
    .filter(m => m.length > 0)
    .map(simplifyMove);
  return moves;
}

// Convert our move format to algebraic notation
export function moveToAlgebraic(
  from: { row: number; col: number },
  to: { row: number; col: number },
  piece: { type: string; color: string },
  captured?: { type: string } | null,
  promotion?: string,
  isCastling?: 'kingside' | 'queenside',
  isCheck?: boolean,
  isCheckmate?: boolean
): string {
  if (isCastling === 'kingside') return 'O-O';
  if (isCastling === 'queenside') return 'O-O-O';

  const files = 'abcdefgh';
  const ranks = '87654321';
  
  const fromFile = files[from.col];
  const toFile = files[to.col];
  const toRank = ranks[to.row];
  
  let notation = '';
  
  if (piece.type === 'pawn') {
    if (captured) {
      notation = `${fromFile}x${toFile}${toRank}`;
    } else {
      notation = `${toFile}${toRank}`;
    }
    if (promotion) {
      notation += `=${promotion.toUpperCase().charAt(0)}`;
    }
  } else {
    const pieceSymbol = piece.type.charAt(0).toUpperCase() === 'K' && piece.type === 'knight' 
      ? 'N' 
      : piece.type.charAt(0).toUpperCase();
    notation = `${pieceSymbol}${captured ? 'x' : ''}${toFile}${toRank}`;
  }
  
  if (isCheckmate) notation += '#';
  else if (isCheck) notation += '+';
  
  return notation;
}

// Build a list of algebraic moves from game state
export function buildMoveList(moves: Array<{
  from: { row: number; col: number };
  to: { row: number; col: number };
  piece: { type: string; color: string };
  captured?: { type: string } | null;
  promotion?: string;
  isCastling?: 'kingside' | 'queenside';
}>): string[] {
  return moves.map(move => 
    moveToAlgebraic(
      move.from,
      move.to,
      move.piece,
      move.captured,
      move.promotion,
      move.isCastling
    )
  );
}

// Find matching opening based on moves played
export function detectOpening(moves: Array<{
  from: { row: number; col: number };
  to: { row: number; col: number };
  piece: { type: string; color: string };
  captured?: { type: string } | null;
  promotion?: string;
  isCastling?: 'kingside' | 'queenside';
}>): ChessOpening | null {
  if (moves.length === 0) return null;
  
  const algebraicMoves = buildMoveList(moves);
  
  // Find the longest matching opening
  let bestMatch: ChessOpening | null = null;
  let bestMatchLength = 0;
  
  for (const opening of chessOpenings) {
    const openingMoves = parsePgnMoves(opening.moves);
    
    // Check if all opening moves match
    let matches = true;
    const checkLength = Math.min(openingMoves.length, algebraicMoves.length);
    
    if (checkLength < openingMoves.length) {
      // We haven't played enough moves to match this opening yet
      // But check if current moves are a prefix
      for (let i = 0; i < algebraicMoves.length && i < openingMoves.length; i++) {
        if (simplifyMove(openingMoves[i]) !== simplifyMove(algebraicMoves[i])) {
          matches = false;
          break;
        }
      }
      if (matches && algebraicMoves.length > bestMatchLength) {
        // Partial match - use this as best match so far
        if (algebraicMoves.length >= openingMoves.length) {
          bestMatch = opening;
          bestMatchLength = openingMoves.length;
        } else if (openingMoves.length <= algebraicMoves.length + 2) {
          // Show opening if we're close to completing it
          bestMatch = opening;
          bestMatchLength = algebraicMoves.length;
        }
      }
    } else {
      // We've played at least as many moves as the opening requires
      for (let i = 0; i < openingMoves.length; i++) {
        if (simplifyMove(openingMoves[i]) !== simplifyMove(algebraicMoves[i])) {
          matches = false;
          break;
        }
      }
      if (matches && openingMoves.length > bestMatchLength) {
        bestMatch = opening;
        bestMatchLength = openingMoves.length;
      }
    }
  }
  
  return bestMatch;
}

// Get opening name for display
export function getOpeningName(moves: Array<{
  from: { row: number; col: number };
  to: { row: number; col: number };
  piece: { type: string; color: string };
  captured?: { type: string } | null;
  promotion?: string;
  isCastling?: 'kingside' | 'queenside';
}>): string | null {
  const opening = detectOpening(moves);
  return opening?.name ?? null;
}

// Get opening with ECO code
export function getOpeningInfo(moves: Array<{
  from: { row: number; col: number };
  to: { row: number; col: number };
  piece: { type: string; color: string };
  captured?: { type: string } | null;
  promotion?: string;
  isCastling?: 'kingside' | 'queenside';
}>): { name: string; eco: string; description?: string } | null {
  const opening = detectOpening(moves);
  if (!opening) return null;
  return {
    name: opening.name,
    eco: opening.eco,
    description: opening.description
  };
}
