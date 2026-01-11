import React, { useState, useCallback } from 'react';
import { ChessSquare } from './ChessSquare';
import { ChessPiece } from './ChessPiece';
import { PromotionDialog } from './PromotionDialog';
import {
  GameState,
  Square,
  PieceType,
  PieceColor,
  getLegalMoves,
  makeMove,
} from '../../lib/chess-engine';

interface ChessBoardProps {
  gameState: GameState;
  onMove: (newState: GameState) => void;
  disabled?: boolean;
  playerColor?: PieceColor;
  theme?: 'classic' | 'blue' | 'brown';
}

export function ChessBoard({ gameState, onMove, disabled, playerColor = 'white', theme = 'classic' }: ChessBoardProps) {
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<Square[]>([]);
  const [draggingFrom, setDraggingFrom] = useState<Square | null>(null);
  const [promotionMove, setPromotionMove] = useState<{ from: Square; to: Square } | null>(null);
  
  const lastMove = gameState.moveHistory[gameState.moveHistory.length - 1];
  
  const flipBoard = playerColor === 'black';

  const handleSquareClick = useCallback((row: number, col: number) => {
    if (disabled) return;
    
    const clickedSquare = { row, col };
    const piece = gameState.board[row][col];
    
    // If clicking on a legal move square, make the move
    if (selectedSquare && legalMoves.some(m => m.row === row && m.col === col)) {
      const movingPiece = gameState.board[selectedSquare.row][selectedSquare.col];
      
      // Check for pawn promotion
      if (movingPiece?.type === 'pawn' && (row === 0 || row === 7)) {
        setPromotionMove({ from: selectedSquare, to: clickedSquare });
        return;
      }
      
      const newState = makeMove(gameState, selectedSquare, clickedSquare);
      if (newState) {
        onMove(newState);
      }
      setSelectedSquare(null);
      setLegalMoves([]);
      return;
    }
    
    // If clicking on own piece, select it
    if (piece && piece.color === gameState.currentTurn) {
      setSelectedSquare(clickedSquare);
      setLegalMoves(getLegalMoves(gameState, clickedSquare));
    } else {
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  }, [gameState, selectedSquare, legalMoves, onMove, disabled]);

  const handleDragStart = useCallback((row: number, col: number, e: React.DragEvent) => {
    if (disabled) return;
    
    const piece = gameState.board[row][col];
    if (!piece || piece.color !== gameState.currentTurn) {
      e.preventDefault();
      return;
    }
    
    setDraggingFrom({ row, col });
    setSelectedSquare({ row, col });
    setLegalMoves(getLegalMoves(gameState, { row, col }));
    
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', '');
  }, [gameState, disabled]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((row: number, col: number) => {
    if (!draggingFrom || disabled) return;
    
    const to = { row, col };
    const isLegal = legalMoves.some(m => m.row === row && m.col === col);
    
    if (isLegal) {
      const movingPiece = gameState.board[draggingFrom.row][draggingFrom.col];
      
      // Check for pawn promotion
      if (movingPiece?.type === 'pawn' && (row === 0 || row === 7)) {
        setPromotionMove({ from: draggingFrom, to });
        setDraggingFrom(null);
        return;
      }
      
      const newState = makeMove(gameState, draggingFrom, to);
      if (newState) {
        onMove(newState);
      }
    }
    
    setDraggingFrom(null);
    setSelectedSquare(null);
    setLegalMoves([]);
  }, [draggingFrom, legalMoves, gameState, onMove, disabled]);

  const handleDragEnd = useCallback(() => {
    setDraggingFrom(null);
  }, []);

  const handlePromotion = useCallback((pieceType: PieceType) => {
    if (!promotionMove) return;
    
    const newState = makeMove(gameState, promotionMove.from, promotionMove.to, pieceType);
    if (newState) {
      onMove(newState);
    }
    
    setPromotionMove(null);
    setSelectedSquare(null);
    setLegalMoves([]);
  }, [promotionMove, gameState, onMove]);

  const isKingInCheck = (row: number, col: number): boolean => {
    if (gameState.status !== 'check' && gameState.status !== 'checkmate') return false;
    const piece = gameState.board[row][col];
    return piece?.type === 'king' && piece.color === gameState.currentTurn;
  };

  const renderBoard = () => {
    const squares = [];
    for (let i = 0; i < 8; i++) {
      const row = flipBoard ? 7 - i : i;
      
      for (let j = 0; j < 8; j++) {
        const col = flipBoard ? 7 - j : j;
        const piece = gameState.board[row][col];
        const isSelected = selectedSquare?.row === row && selectedSquare?.col === col;
        const isLegal = legalMoves.some(m => m.row === row && m.col === col);
        const isLastMoveSquare = lastMove && 
          ((lastMove.from.row === row && lastMove.from.col === col) ||
           (lastMove.to.row === row && lastMove.to.col === col));
        
        squares.push(
          <ChessSquare
            key={`${row}-${col}`}
            row={row}
            col={col}
            isSelected={isSelected}
            isLegalMove={isLegal}
            isLastMove={!!isLastMoveSquare}
            isCheck={isKingInCheck(row, col)}
            theme={theme}
            onClick={() => handleSquareClick(row, col)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(row, col)}
          >
            {piece && (
              <div
                draggable={!disabled && piece.color === gameState.currentTurn}
                onDragStart={(e) => handleDragStart(row, col, e)}
                onDragEnd={handleDragEnd}
                style={{ cursor: !disabled && piece.color === gameState.currentTurn ? 'grab' : 'default' }}
              >
                <ChessPiece
                  type={piece.type}
                  color={piece.color}
                  isDragging={draggingFrom?.row === row && draggingFrom?.col === col}
                />
              </div>
            )}
          </ChessSquare>
        );
      }
    }
    return squares;
  };

  return (
    <>
      <div className="chess-board rounded-lg overflow-hidden shadow-2xl border-4 border-board-border grid grid-cols-8">
        {renderBoard()}
      </div>
      
      <PromotionDialog
        isOpen={!!promotionMove}
        color={gameState.currentTurn}
        onSelect={handlePromotion}
        onClose={() => setPromotionMove(null)}
      />
    </>
  );
}
