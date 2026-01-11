import React from 'react';
import { Clock } from 'lucide-react';

interface GameTimerProps {
  whiteTime: number;
  blackTime: number;
  currentTurn: 'white' | 'black';
}

export const GameTimer: React.FC<GameTimerProps> = ({ whiteTime, blackTime, currentTurn }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-between w-full max-w-md p-4 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
      {/* White Timer */}
      <div className={`flex flex-col items-center p-3 rounded-lg transition-all duration-300 ${currentTurn === 'white' ? 'bg-slate-700 ring-2 ring-yellow-400 scale-105' : 'bg-slate-700/50 opacity-70'}`}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">White</span>
        </div>
        <div className="flex items-center gap-2 text-2xl font-mono font-bold text-white">
          <Clock className="w-5 h-5 text-slate-400" />
          {formatTime(whiteTime)}
        </div>
      </div>

      {/* VS / Status */}
      <div className="text-slate-500 font-bold text-sm">VS</div>

      {/* Black Timer */}
      <div className={`flex flex-col items-center p-3 rounded-lg transition-all duration-300 ${currentTurn === 'black' ? 'bg-slate-700 ring-2 ring-yellow-400 scale-105' : 'bg-slate-700/50 opacity-70'}`}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-black border border-slate-600 shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Black</span>
        </div>
        <div className="flex items-center gap-2 text-2xl font-mono font-bold text-white">
          <Clock className="w-5 h-5 text-slate-400" />
          {formatTime(blackTime)}
        </div>
      </div>
    </div>
  );
};