import { ReactNode } from 'react';

interface ChessSquareProps {
  row: number;
  col: number;
  children?: ReactNode;
  isSelected?: boolean;
  isLegalMove?: boolean;
  isLastMove?: boolean;
  isCheck?: boolean;
  theme?: 'classic' | 'blue' | 'brown';
  onClick?: () => void;
  onDrop?: () => void;
  onDragOver?: (e: React.DragEvent) => void;
}

export function ChessSquare({
  row,
  col,
  children,
  isSelected,
  isLegalMove,
  isLastMove,
  isCheck,
  theme = 'classic',
  onClick,
  onDrop,
  onDragOver,
}: ChessSquareProps) {
  const isLight = (row + col) % 2 === 0;

  const getThemeColors = () => {
    switch (theme) {
      case 'blue':
        return isLight ? 'bg-[#4DB6FF]' : 'bg-[#E3F2FD]';
      case 'brown':
        return isLight ? 'bg-[#B58863]' : 'bg-[#F0D9B5]';
      default: // classic
        return isLight ? 'bg-[#4CAF50]' : 'bg-[#EEEED2]';
    }
  };

  return (
    <div
      className={`
        chess-square relative flex items-center justify-center
        aspect-square w-full
        ${getThemeColors()}
        ${isSelected ? 'ring-4 ring-inset ring-yellow-400' : ''}
        ${isLastMove ? 'ring-2 ring-inset ring-orange-400' : ''}
        ${isCheck ? 'ring-4 ring-inset ring-red-500' : ''}
        transition-colors duration-150
      `}
      onClick={onClick}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      {children}
      
      {/* Legal move indicator */}
      {isLegalMove && !children && (
        <div className="absolute w-1/3 h-1/3 rounded-full bg-black/20" />
      )}
      {isLegalMove && children && (
        <div className="absolute inset-0 ring-4 ring-inset ring-black/20 rounded-sm" />
      )}
      
      {/* Coordinate labels */}
      {col === 0 && (
        <span className={`absolute top-0.5 left-1 text-xs font-semibold ${isLight ? 'text-square-dark' : 'text-square-light'}`}>
          {8 - row}
        </span>
      )}
      {row === 7 && (
        <span className={`absolute bottom-0.5 right-1 text-xs font-semibold ${isLight ? 'text-square-dark' : 'text-square-light'}`}>
          {String.fromCharCode(97 + col)}
        </span>
      )}
    </div>
  );
}
