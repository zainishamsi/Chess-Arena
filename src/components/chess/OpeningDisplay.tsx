import { useMemo } from 'react';
import { Move } from '@/lib/chess-engine';
import { getOpeningInfo } from '@/lib/chess-openings';
import { BookOpen } from 'lucide-react';

interface OpeningDisplayProps {
  moves: Move[];
}

export function OpeningDisplay({ moves }: OpeningDisplayProps) {
  const openingInfo = useMemo(() => {
    return getOpeningInfo(moves);
  }, [moves]);

  if (!openingInfo) return null;

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-secondary/50 rounded-lg text-sm">
      <BookOpen className="w-4 h-4 text-primary" />
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground">{openingInfo.name}</span>
          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            {openingInfo.eco}
          </span>
        </div>
        {openingInfo.description && (
          <span className="text-xs text-muted-foreground">{openingInfo.description}</span>
        )}
      </div>
    </div>
  );
}
