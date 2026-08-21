import React, { useEffect, useState } from 'react';
import {
  Trophy,
  Zap,
  Target,
  Clock,
  RotateCcw,
  TrendingUp,
  AlertTriangle,
  Share2,
  Check,
  BarChart2,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TestResult, PersonalBests } from '../../types';
import { formatTime } from '../../utils/wpm';

interface ResultModalProps {
  result: TestResult;
  personalBests?: PersonalBests;
  onRetry: () => void;
  onNextTest: () => void;
  onPracticeWeakKeys: (keys: string[]) => void;
  onOpenAnalytics: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  personalBests,
  onRetry,
  onNextTest,
  onPracticeWeakKeys,
  onOpenAnalytics,
}) => {
  const [copied, setCopied] = useState(false);

  const prevBestWpm = personalBests?.overallWpm ?? 0;

  // Check if this result beat previous personal best
  const isPersonalBest = result.isPersonalBest || (result.netWpm > 0 && result.netWpm >= prevBestWpm);

  useEffect(() => {
    if (isPersonalBest) {
      // Subtle, tasteful celebration
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#10b981', '#38bdf8', '#fbbf24'],
          disableForReducedMotion: true,
        });
      } catch {
        // ignore
      }
    }
  }, [isPersonalBest]);

  // Extract weak keys from this test
  const weakKeysThisTest = Object.entries(result.mistypedKeys || {})
    .filter(([char]) => char.trim().length > 0)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .slice(0, 5)
    .map(([char]) => char);

  // Comparison with previous best
  const wpmDiff = prevBestWpm > 0 ? result.netWpm - prevBestWpm : 0;

  const handleCopySummary = () => {
    const text = `⚡ KeyFlow Typing Score\n` +
      `Speed: ${result.netWpm} WPM (Raw: ${result.rawWpm})\n` +
      `Accuracy: ${result.accuracy}%\n` +
      `Duration: ${formatTime(result.elapsedSeconds)}\n` +
      `Consistency: ${result.consistency}%\n` +
      `Mode: ${result.mode}\n` +
      `Practice at KeyFlow: Practice. Type. Improve.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        {/* Personal Best Banner */}
        {isPersonalBest && (
          <div className="mb-6 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/20 border border-amber-500/30 text-amber-300 text-sm font-bold tracking-wide animate-pulse">
            <Trophy className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>NEW PERSONAL BEST RECORD!</span>
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
        )}

        {/* Top Header */}
        <div className="text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1 block">
            Test Completed
          </span>
          <div className="flex items-baseline justify-center gap-2">
            <span className="font-mono text-6xl sm:text-7xl font-extrabold text-white tracking-tight">
              {result.netWpm}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">
              WPM
            </span>
          </div>

          {/* Comparison */}
          {prevBestWpm > 0 && (
            <p className="text-sm font-medium text-slate-400 mt-2 flex items-center justify-center gap-1.5">
              <span>Previous Best: {prevBestWpm} WPM</span>
              {wpmDiff > 0 ? (
                <span className="text-emerald-400 font-bold font-mono">
                  (+{wpmDiff} WPM improvement)
                </span>
              ) : wpmDiff < 0 ? (
                <span className="text-slate-500 font-mono">
                  ({wpmDiff} WPM)
                </span>
              ) : (
                <span className="text-emerald-400 font-mono">Matched Record!</span>
              )}
            </p>
          )}
        </div>

        {/* Primary Metric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <div className="bg-slate-950/60 border border-slate-800/80 p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1 font-medium">
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>Accuracy</span>
            </div>
            <span className="font-mono text-2xl font-bold text-white">
              {result.accuracy}%
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1 font-medium">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>Raw Speed</span>
            </div>
            <span className="font-mono text-2xl font-bold text-white">
              {result.rawWpm} <span className="text-xs text-slate-400 font-normal">wpm</span>
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>Time</span>
            </div>
            <span className="font-mono text-2xl font-bold text-white">
              {formatTime(result.elapsedSeconds)}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 p-3.5 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              <span>Consistency</span>
            </div>
            <span className="font-mono text-2xl font-bold text-white">
              {result.consistency}%
            </span>
          </div>
        </div>

        {/* Secondary Details Bar */}
        <div className="bg-slate-950/40 border border-slate-800/60 rounded-2xl p-4 mb-6 text-xs text-slate-400">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div>
              <span className="block text-slate-500 mb-0.5">Total Characters</span>
              <span className="font-mono font-semibold text-slate-200 text-sm">{result.charactersTotal}</span>
            </div>
            <div>
              <span className="block text-slate-500 mb-0.5">Correct Chars</span>
              <span className="font-mono font-semibold text-emerald-400 text-sm">{result.charactersCorrect}</span>
            </div>
            <div>
              <span className="block text-slate-500 mb-0.5">Errors / Backspaces</span>
              <span className="font-mono font-semibold text-rose-400 text-sm">{result.charactersIncorrect} / {result.backspaces}</span>
            </div>
            <div>
              <span className="block text-slate-500 mb-0.5">Speed (CPM)</span>
              <span className="font-mono font-semibold text-slate-200 text-sm">{result.cpm} cpm</span>
            </div>
          </div>
        </div>

        {/* Weak Keys Drill Recommendation if any mistakes occurred */}
        {weakKeysThisTest.length > 0 && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-semibold text-rose-300 block">
                  Keys to Strengthen
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  {weakKeysThisTest.map((k) => (
                    <span
                      key={k}
                      className="px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 text-rose-300 font-mono text-xs font-bold"
                    >
                      {k === ' ' ? 'Space' : k}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => onPracticeWeakKeys(weakKeysThisTest)}
              className="px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-slate-950 font-semibold text-xs transition-colors whitespace-nowrap"
            >
              Practice These Keys
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              id="result-share-btn"
              onClick={handleCopySummary}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Summary!' : 'Copy Summary'}</span>
            </button>

            <button
              id="result-analytics-btn"
              onClick={onOpenAnalytics}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              <BarChart2 className="w-3.5 h-3.5 text-sky-400" />
              <span>View Analytics</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="result-retry-btn"
              onClick={onRetry}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Try Again</span>
              <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">(Ctrl+Enter)</span>
            </button>

            <button
              id="result-next-btn"
              onClick={onNextTest}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20"
            >
              <span>Next Test</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
