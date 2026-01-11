import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { PieceColor } from '@/lib/chess-engine';

interface ChessOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  color: PieceColor;
}

export function ChessOverlay({ isOpen, onClose, title, message, color }: ChessOverlayProps) {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowAnimation(true);
      const timer = setTimeout(() => setShowAnimation(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-4">
          <div className={`text-6xl ${showAnimation ? 'animate-bounce' : ''}`}>
            {color === 'white' ? '🧙‍♂️' : '⚔️'} {/* Gojo for white, Jinwoo for black */}
          </div>
          <p className="text-center">{message}</p>
          <Button onClick={onClose}>OK</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}