import { Move, getMoveNotation } from '@/lib/chess-engine';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useEffect, useRef } from 'react';

interface MoveHistoryProps {
  moves: Move[];
  currentMoveIndex?: number;
  onMoveClick?: (index: number) => void;
}

export function MoveHistory({ moves, currentMoveIndex, onMoveClick }: MoveHistoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const movePairs: { number: number; white?: { notation: string; index: number }; black?: { notation: string; index: number } }[] = [];
  
  for (let i = 0; i < moves.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: moves[i] ? { notation: getMoveNotation(moves[i]), index: i } : undefined,
      black: moves[i + 1] ? { notation: getMoveNotation(moves[i + 1]), index: i + 1 } : undefined,
    });
  }

  // Auto-scroll to latest move
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moves.length]);

  const isCurrentMove = (index: number) => {
    if (currentMoveIndex === undefined) return index === moves.length - 1;
    return index === currentMoveIndex;
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="px-4 py-2 bg-muted border-b border-border">
        <h3 className="font-semibold text-sm">Move History</h3>
      </div>
      <ScrollArea className="h-48" ref={scrollRef}>
        <div className="p-2">
          {movePairs.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-4">
              No moves yet
            </p>
          ) : (
            <div className="grid grid-cols-[auto_1fr_1fr] gap-x-2 gap-y-1 text-sm">
              {movePairs.map((pair) => (
                <div key={pair.number} className="contents">
                  <span className="text-muted-foreground">{pair.number}.</span>
                  {pair.white ? (
                    <button
                      className={`font-mono text-left px-1 rounded hover:bg-accent transition-colors ${
                        isCurrentMove(pair.white.index) ? 'bg-primary/20 text-primary' : ''
                      }`}
                      onClick={() => onMoveClick?.(pair.white!.index)}
                    >
                      {pair.white.notation}
                    </button>
                  ) : (
                    <span />
                  )}
                  {pair.black ? (
                    <button
                      className={`font-mono text-left px-1 rounded hover:bg-accent transition-colors ${
                        isCurrentMove(pair.black.index) ? 'bg-primary/20 text-primary' : ''
                      }`}
                      onClick={() => onMoveClick?.(pair.black!.index)}
                    >
                      {pair.black.notation}
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
