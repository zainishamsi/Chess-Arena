import { useEffect, useState, useRef, useCallback } from 'react';
import { PieceColor } from '@/lib/chess-engine';
import { Clock } from 'lucide-react';

export type TimeControl = 'bullet' | 'blitz' | 'rapid' | 'classical';

const TIME_CONTROLS: Record<TimeControl, { initial: number; increment: number; label: string }> = {
  bullet: { initial: 60, increment: 0, label: '1 min' },
  blitz: { initial: 180, increment: 2, label: '3+2' },
  rapid: { initial: 600, increment: 0, label: '10 min' },
  classical: { initial: 1800, increment: 0, label: '30 min' },
};

interface ChessTimerProps {
  currentTurn: PieceColor;
  isGameActive: boolean;
  timeControl: TimeControl;
  onTimeOut: (color: PieceColor) => void;
  onReset?: number; // Increment to trigger reset
}

export function ChessTimer({ currentTurn, isGameActive, timeControl, onTimeOut, onReset }: ChessTimerProps) {
  const timeSettings = TIME_CONTROLS[timeControl];
  
  const [whiteTime, setWhiteTime] = useState(timeSettings.initial);
  const [blackTime, setBlackTime] = useState(timeSettings.initial);
  const intervalRef = useRef<number | null>(null);
  const lastTurnRef = useRef<PieceColor>('white');

  // Reset timers when time control or reset trigger changes
  useEffect(() => {
    setWhiteTime(TIME_CONTROLS[timeControl].initial);
    setBlackTime(TIME_CONTROLS[timeControl].initial);
  }, [timeControl, onReset]);

  // Handle increment when turn changes
  useEffect(() => {
    if (lastTurnRef.current !== currentTurn && isGameActive) {
      const increment = timeSettings.increment;
      if (lastTurnRef.current === 'white') {
        setWhiteTime(t => t + increment);
      } else {
        setBlackTime(t => t + increment);
      }
    }
    lastTurnRef.current = currentTurn;
  }, [currentTurn, isGameActive, timeSettings.increment]);

  // Timer countdown
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (!isGameActive) return;

    intervalRef.current = window.setInterval(() => {
      if (currentTurn === 'white') {
        setWhiteTime(t => {
          if (t <= 1) {
            onTimeOut('white');
            return 0;
          }
          return t - 1;
        });
      } else {
        setBlackTime(t => {
          if (t <= 1) {
            onTimeOut('black');
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [currentTurn, isGameActive, onTimeOut]);

  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const TimerDisplay = ({ color, time }: { color: PieceColor; time: number }) => {
    const isActive = currentTurn === color && isGameActive;
    const isLow = time < 30;
    
    return (
      <div
        className={`
          flex items-center gap-3 px-4 py-3 rounded-lg font-mono text-2xl font-bold
          transition-all duration-200
          ${isActive ? 'bg-timer-active text-timer-active-foreground scale-105' : 'bg-timer text-timer-foreground'}
          ${isLow && isActive ? 'animate-pulse text-destructive' : ''}
        `}
      >
        <Clock className="w-5 h-5" />
        <span>{formatTime(time)}</span>
        <span className={`text-sm font-normal ${color === 'white' ? 'text-piece-white' : 'text-piece-black'}`}>
          {color === 'white' ? '○' : '●'}
        </span>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <TimerDisplay color="black" time={blackTime} />
      <TimerDisplay color="white" time={whiteTime} />
    </div>
  );
}

export { TIME_CONTROLS };
