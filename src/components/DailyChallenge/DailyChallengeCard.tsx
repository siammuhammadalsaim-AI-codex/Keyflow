import React, { useState, useEffect } from 'react';
import { DailyChallenge, UserStreak } from '../../types';
import { storageService } from '../../services/storage';
import { Flame, Trophy, Calendar, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface DailyChallengeCardProps {
  streak: UserStreak;
  onStartDailyChallenge: (challenge: DailyChallenge) => void;
}

export const DailyChallengeCard: React.FC<DailyChallengeCardProps> = ({
  streak,
  onStartDailyChallenge,
}) => {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);

  useEffect(() => {
    const todayChallenge = storageService.getDailyChallenge();
    setChallenge(todayChallenge);
  }, [streak]);

  if (!challenge) return null;

  return (
    <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-amber-950/20 border border-slate-800 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
              Daily Typing Challenge
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              • {challenge.date}
            </span>
          </div>

          <h3 className="text-sm font-bold text-white">
            {challenge.title}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {challenge.description}
          </p>

          <div className="flex items-center gap-3 mt-2 text-xs font-mono">
            <span className="text-slate-400">
              Target: <strong className="text-emerald-400">{challenge.targetWpm} WPM</strong>
            </span>
            <span className="text-slate-400">
              Accuracy: <strong className="text-sky-400">{challenge.targetAccuracy}%</strong>
            </span>
            {challenge.completed && (
              <span className="flex items-center gap-1 text-emerald-400 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Completed</span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <button
          onClick={() => onStartDailyChallenge(challenge)}
          className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
            challenge.completed
              ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
          }`}
        >
          <span>{challenge.completed ? 'Play Again' : 'Accept Challenge'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
