import React from 'react';
import { Timer, Zap, Target, AlertCircle, BarChart2 } from 'lucide-react';
import { formatTime } from '../../utils/wpm';

interface LiveStatsBarProps {
  timeRemaining: number;
  durationSeconds: number;
  isCustomOrUntimed: boolean;
  elapsedSeconds: number;
  liveWpm: number;
  rawWpm: number;
  accuracy: number;
  errorsCount: number;
  progressPercent: number;
  zenMode?: boolean;
}

export const LiveStatsBar: React.FC<LiveStatsBarProps> = ({
  timeRemaining,
  durationSeconds,
  isCustomOrUntimed,
  elapsedSeconds,
  liveWpm,
  rawWpm,
  accuracy,
  errorsCount,
  progressPercent,
  zenMode = false,
}) => {
  if (zenMode) {
    return (
      <div className="w-full flex items-center justify-between px-4 py-2 text-slate-500 font-mono text-sm">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-emerald-500/70" />
          <span>{isCustomOrUntimed ? formatTime(elapsedSeconds) : formatTime(timeRemaining)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>{liveWpm} wpm</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800/90 rounded-2xl p-3 sm:p-4 shadow-sm backdrop-blur-sm">
      {/* Top metric row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4 items-center">
        {/* Time / Duration */}
        <div className="flex items-center gap-3 p-2 sm:p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Timer className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              {isCustomOrUntimed ? 'Elapsed' : 'Time Left'}
            </span>
            <span className="font-mono text-lg sm:text-xl font-bold text-white tracking-tight">
              {isCustomOrUntimed ? formatTime(elapsedSeconds) : formatTime(timeRemaining)}
            </span>
          </div>
        </div>

        {/* Live Net WPM */}
        <div className="flex items-center gap-3 p-2 sm:p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              Net WPM
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-lg sm:text-xl font-bold text-white tracking-tight">
                {liveWpm}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">({rawWpm} raw)</span>
            </div>
          </div>
        </div>

        {/* Accuracy */}
        <div className="flex items-center gap-3 p-2 sm:p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              Accuracy
            </span>
            <span className={`font-mono text-lg sm:text-xl font-bold tracking-tight ${
              accuracy >= 98 ? 'text-emerald-400' : accuracy >= 90 ? 'text-sky-400' : 'text-amber-400'
            }`}>
              {accuracy}%
            </span>
          </div>
        </div>

        {/* Errors */}
        <div className="flex items-center gap-3 p-2 sm:p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
          <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              Errors
            </span>
            <span className={`font-mono text-lg sm:text-xl font-bold tracking-tight ${
              errorsCount > 0 ? 'text-rose-400' : 'text-slate-300'
            }`}>
              {errorsCount}
            </span>
          </div>
        </div>

        {/* Progress Bar & Status (hidden on tiny screens, shown on md) */}
        <div className="col-span-2 sm:col-span-4 md:col-span-1 flex flex-col justify-center px-1">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-medium">
            <span>Progress</span>
            <span className="font-mono text-emerald-400">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800/80">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-150 rounded-full"
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
