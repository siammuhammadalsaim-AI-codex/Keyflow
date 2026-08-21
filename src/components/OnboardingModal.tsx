import React from 'react';
import { Sparkles, Zap, Keyboard, Target, X, Check } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-3">
            <Keyboard className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Welcome to KeyFlow</h2>
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mt-0.5">
            Practice. Type. Improve.
          </p>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto">
            Your dedicated browser-based typing mastery studio with real-time analytics, curriculum lessons, and tactile acoustics.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="flex flex-col gap-3 text-xs">
          <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Speed & Accuracy Engine</span>
              <span className="text-slate-400">
                Calculates true Net WPM, Raw WPM, and key-by-key precision in real-time with zero input latency.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
            <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Weak-Key Target Drills</span>
              <span className="text-slate-400">
                Automatically detects mistyped characters and constructs personalized exercises to correct muscle memory.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Essential Shortcuts</span>
              <div className="flex items-center gap-2 mt-1 font-mono text-[11px] text-slate-300">
                <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">Tab</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">Ctrl+Enter</kbd> Restart</span>
                <span>•</span>
                <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Esc</kbd> Pause/Reset</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-emerald-500/20"
        >
          Start Typing Test
        </button>
      </div>
    </div>
  );
};
