import { PieceType, PieceColor } from '@/lib/chess-engine';
import { ChessPiece } from './ChessPiece';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface PromotionDialogProps {
  isOpen: boolean;
  color: PieceColor;
  onSelect: (pieceType: PieceType) => void;
  onClose: () => void;
}

const PROMOTION_PIECES: PieceType[] = ['queen', 'rook', 'bishop', 'knight'];

export function PromotionDialog({ isOpen, color, onSelect, onClose }: PromotionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Choose Promotion</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center gap-4 py-4">
          {PROMOTION_PIECES.map((type) => (
            <button
              key={type}
              onClick={() => onSelect(type)}
              className="p-3 rounded-lg bg-secondary hover:bg-accent transition-colors"
            >
              <ChessPiece type={type} color={color} />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
