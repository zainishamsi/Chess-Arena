import { GameStatus as GameStatusType, PieceColor } from '@/lib/chess-engine';
import { Crown, AlertTriangle, Minus, Shield } from 'lucide-react';

interface GameStatusProps {
  status: GameStatusType;
  currentTurn: PieceColor;
  winner: PieceColor | null;
}

export function GameStatusDisplay({ status, currentTurn, winner }: GameStatusProps) {
  const getStatusContent = () => {
    switch (status) {
      case 'checkmate':
        return {
          icon: <Crown className="w-6 h-6 text-yellow-500" />,
          text: `Checkmate! ${winner === 'white' ? 'White' : 'Black'} wins!`,
          className: 'bg-green-500/20 border-green-500',
        };
      case 'stalemate':
        return {
          icon: <Minus className="w-6 h-6" />,
          text: 'Stalemate! Game is a draw.',
          className: 'bg-muted border-muted-foreground',
        };
      case 'draw':
        return {
          icon: <Minus className="w-6 h-6" />,
          text: 'Game drawn!',
          className: 'bg-muted border-muted-foreground',
        };
      case 'check':
        return {
          icon: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
          text: `${currentTurn === 'white' ? 'White' : 'Black'} is in check!`,
          className: 'bg-yellow-500/20 border-yellow-500',
        };
      default:
        return {
          icon: <Shield className="w-6 h-6" />,
          text: `${currentTurn === 'white' ? 'White' : 'Black'} to move`,
          className: 'bg-card border-border',
        };
    }
  };

  const { icon, text, className } = getStatusContent();

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 ${className} transition-all duration-300`}>
      {icon}
      <span className="font-semibold">{text}</span>
    </div>
  );
}
