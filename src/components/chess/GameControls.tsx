import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TimeControl, TIME_CONTROLS } from './ChessTimer';
import { AIDifficulty } from '@/lib/chess-ai';
import { RotateCcw, Flag, Handshake, Bot, Users } from 'lucide-react';

export type GameMode = 'ai' | 'local' | 'online';

interface GameControlsProps {
  gameMode: GameMode;
  timeControl: TimeControl;
  aiDifficulty: AIDifficulty;
  onGameModeChange: (mode: GameMode) => void;
  onTimeControlChange: (control: TimeControl) => void;
  onAIDifficultyChange: (difficulty: AIDifficulty) => void;
  onNewGame: () => void;
  onResign: () => void;
  onOfferDraw: () => void;
  onHint: () => void;
  isGameActive: boolean;
}

export function GameControls({
  gameMode,
  timeControl,
  aiDifficulty,
  onGameModeChange,
  onTimeControlChange,
  onAIDifficultyChange,
  onNewGame,
  onResign,
  onOfferDraw,
  onHint,
  isGameActive,
}: GameControlsProps) {
  return (
    <div className="space-y-4">
      {/* Game Mode Selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Game Mode</label>
        <Select
          value={gameMode}
          onValueChange={(value) => onGameModeChange(value as GameMode)}
          disabled={isGameActive}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ai">vs Computer</SelectItem>
            <SelectItem value="local">Local 2 Player</SelectItem>
            <SelectItem value="online">Online Multiplayer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* AI Difficulty (only when playing vs AI) */}
      {gameMode === 'ai' && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Difficulty</label>
          <Select
            value={aiDifficulty}
            onValueChange={(value) => onAIDifficultyChange(value as AIDifficulty)}
            disabled={isGameActive}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Time Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Time Control</label>
        <Select
          value={timeControl}
          onValueChange={(value) => onTimeControlChange(value as TimeControl)}
          disabled={isGameActive}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.entries(TIME_CONTROLS) as [TimeControl, { label: string }][]).map(([key, { label }]) => (
              <SelectItem key={key} value={key}>
                {label} ({key.charAt(0).toUpperCase() + key.slice(1)})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Game Actions */}
      <div className="space-y-2 pt-2">
        <Button onClick={onNewGame} variant="success" className="w-full">
          <RotateCcw className="w-4 h-4 mr-2" />
          New Game
        </Button>

        {gameMode === 'ai' && isGameActive && (
          <Button onClick={onHint} variant="outline" className="w-full">
            Hint
          </Button>
        )}

        {isGameActive && (
          <>
            <Button onClick={onResign} variant="destructive" className="w-full">
              <Flag className="w-4 h-4 mr-2" />
              Resign
            </Button>
            <Button onClick={onOfferDraw} variant="outline" className="w-full">
              <Handshake className="w-4 h-4 mr-2" />
              Offer Draw
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
