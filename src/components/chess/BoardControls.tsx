import { Button } from '@/components/ui/button';
import { 
  FlipVertical, 
  Undo2, 
  SkipBack, 
  SkipForward, 
  ChevronLeft, 
  ChevronRight,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface BoardControlsProps {
  canUndo: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  isAtStart: boolean;
  isAtEnd: boolean;
  soundEnabled: boolean;
  onFlipBoard: () => void;
  onUndo: () => void;
  onGoToStart: () => void;
  onGoBack: () => void;
  onGoForward: () => void;
  onGoToEnd: () => void;
  onToggleSound: () => void;
}

export function BoardControls({
  canUndo,
  canGoBack,
  canGoForward,
  isAtStart,
  isAtEnd,
  soundEnabled,
  onFlipBoard,
  onUndo,
  onGoToStart,
  onGoBack,
  onGoForward,
  onGoToEnd,
  onToggleSound,
}: BoardControlsProps) {
  return (
    <div className="flex items-center justify-center gap-1 flex-wrap">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onFlipBoard}>
            <FlipVertical className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Flip Board</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onUndo} disabled={!canUndo}>
            <Undo2 className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Undo Move</TooltipContent>
      </Tooltip>

      <div className="h-6 w-px bg-border mx-1" />

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onGoToStart} disabled={isAtStart}>
            <SkipBack className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Go to Start</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onGoBack} disabled={!canGoBack}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Previous Move</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onGoForward} disabled={!canGoForward}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Next Move</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onGoToEnd} disabled={isAtEnd}>
            <SkipForward className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Go to End</TooltipContent>
      </Tooltip>

      <div className="h-6 w-px bg-border mx-1" />

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onToggleSound}>
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}</TooltipContent>
      </Tooltip>
    </div>
  );
}
